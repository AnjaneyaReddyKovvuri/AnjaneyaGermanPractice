// Language engine: data parsing, conjugation, adjective declension, numbers.
(function () {
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const POS_NAMES = { n: 'Nomen', v: 'Verb', adj: 'Adjektiv', adv: 'Adverb' };
const ART = { m: 'der', f: 'die', n: 'das' };
const lines = s => s.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//'));

// ---------- Vocabulary ----------
const VOCAB = [];
// Sources: core lists (data_vocab.js) first, then the large lists in js/vocab/*.js (window.VOCAB_MORE).
const SRC = [];
for (const lv of LEVELS) for (const pos of Object.keys(window.VOCAB_RAW[lv] || {})) SRC.push([lv, pos, window.VOCAB_RAW[lv][pos]]);
for (const b of (window.VOCAB_MORE || [])) for (const pos of Object.keys(b.d)) SRC.push([b.lv, pos, b.d[pos]]);
const SEEN = new Set();
for (const [lv, pos, txt] of SRC) {
  {
    for (const l of lines(txt)) {
      const f = l.split('|');
      if (f.length < (pos === 'n' ? 6 : 4)) continue;
      const key = pos + ':' + f[0].toLowerCase();
      if (SEEN.has(key)) continue; SEEN.add(key);
      let it;
      if (pos === 'n') {
        const [word, g, pl, en, ex, exEn] = f;
        it = { word, gender: g, plural: pl === '-' ? null : pl, en, ex, exEn,
               de: ART[g] + ' ' + word };
      } else {
        const [word, en, ex, exEn] = f;
        it = { word, en, ex, exEn, de: word };
      }
      it.pos = pos; it.level = lv;
      it.id = 'v:' + lv + ':' + pos + ':' + it.word;
      const m = it.ex.match(/\[([^\]]+)\]/);
      it.blank = m ? m[1] : it.word;
      it.exPlain = it.ex.replace(/[\[\]]/g, '');
      VOCAB.push(it);
    }
  }
}

// Themen (js/vocab/themen.js): tag every word listed in a theme with it.themes = [key, …].
const THEMES = (window.VOCAB_THEMES || []).map(t => ({ key: t.key, name: t.name }));
{
  const byWord = {};
  for (const it of VOCAB) { const k = it.word.replace(/^sich /, '').toLowerCase(); (byWord[k] = byWord[k] || []).push(it); }
  for (const t of (window.VOCAB_THEMES || [])) for (const w of lines(t.words))
    for (const it of (byWord[w.replace(/^sich /, '').toLowerCase()] || [])) { it.themes = it.themes || []; if (!it.themes.includes(t.key)) it.themes.push(t.key); }
}

// ---------- Verbs / conjugation ----------
const PERSONS = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
const SPEAK_PRON = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const REFL = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
const REFL_D = ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'];
const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
const WAR = ['war', 'warst', 'war', 'waren', 'wart', 'waren'];
const HATTE = ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'];
const WURDE = ['wurde', 'wurdest', 'wurde', 'wurden', 'wurdet', 'wurden'];
const WAERE = ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'];
const HAETTE = ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'];
const WUERDE = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'];

const TENSES = {
  praes: 'Präsens', praet: 'Präteritum', perf: 'Perfekt', plusq: 'Plusquamperfekt',
  fut1: 'Futur I', fut2: 'Futur II', k2: 'Konjunktiv II', k2v: 'Konjunktiv II Vergangenheit', k1: 'Konjunktiv I',
  imp: 'Imperativ', pass_praes: 'Passiv Präsens', pass_praet: 'Passiv Präteritum', pass_perf: 'Passiv Perfekt'
};

function stemOf(base) {
  if (/(el|er)n$/.test(base)) return base.slice(0, -1);
  if (base.endsWith('en')) return base.slice(0, -2);
  return base.slice(0, -1);
}
const needsE = st => /[td]$/.test(st) || /(chn|[^aeiouäöülrhmn][mn])$/.test(st);
const sibilant = st => /[sßzx]$/.test(st);
function umlaut(s) {
  if (s.includes('au')) return s.replace('au', 'äu');
  return s.replace(/[aou]/, c => ({ a: 'ä', o: 'ö', u: 'ü' })[c]);
}

const VERBS = [];
for (const l of lines(window.VERBS_RAW)) {
  const [level, infRaw, du, er, prat, part, aux, en, flags = ''] = l.split('|');
  let base = infRaw, refl = false, prefix = '';
  if (base.startsWith('sich ')) { refl = true; base = base.slice(5); }
  if (base.includes('·')) [prefix, base] = base.split('·');
  const im = flags.match(/I:(\S+)/);
  VERBS.push({ level, inf: infRaw.replace('·', ''), base, prefix, refl, du, er, prat, part,
    aux: aux === 's' ? 'sein' : 'haben', en, trans: flags.includes('T'), k2syn: flags.includes('K'),
    impOverride: im ? im[1] : null, id: 'k:' + infRaw.replace('·', '') });
}
for (const s of window.VERBS_SPECIAL) VERBS.push(Object.assign({ base: s.inf, prefix: '', refl: false, id: 'k:' + s.inf, special: true }, s));

// ---------- Automatic conjugation for every vocabulary verb ----------
// The trainer verbs above are checked by hand. All other vocabulary verbs get their forms from rules:
// separable/inseparable prefixes, -ieren, strong cores (trainer verbs + STRONG_RAW), haben/sein lists.
const VERBS_AUTO = [];
let addVerbs;
(function buildAutoVerbs() {
  const STRONG = {};
  for (const v of VERBS) if (!v.prefix && !v.refl) STRONG[v.base] = v;
  for (const l of lines(window.STRONG_RAW || '')) {
    const [inf, du, er, prat, part, aux, flags = ''] = l.split('|');
    if (!STRONG[inf]) STRONG[inf] = { base: inf, prefix: '', du, er, prat, part, aux: aux === 's' ? 'sein' : 'haben', k2syn: flags.includes('K') };
  }
  const have = new Set(VERBS.map(v => v.inf));
  const SEP = ('auseinander überein entgegen gegenüber hinterher dahinter aufrecht zuwider zugute zurück zusammen voraus vorbei voran vorüber bevor herab heran herauf heraus herbei ' +
    'herein herüber herum herunter hervor hinab hinauf hinaus hinein hinüber hinunter hinzu empor einher anheim dahin vorweg weiter fest fort frei heim her hin los mit ' +
    'nach statt teil vor weg zu ab an auf aus bei ein dar dabei dazu dagegen davon daran kennen kaputt fern bekannt bereit fertig hoch nieder ' +
    'offen preis stand schwer klar kurz krank wahr sicher still übrig gut lahm nahe weis kund wett wach bloß klein gegen zurecht zuvor entlang abhanden inne irre weh wieder durch um über unter wider hinter voll').split(' ')
    .sort((a, b) => b.length - a.length);
  const INSEP = ['miss', 'emp', 'ent', 'zer', 'ver', 'be', 'ge', 'er'];
  // prefixes that can be either: default inseparable, unless listed as separable (and vice versa)
  const AMBIG_INSEP = new Set(['über', 'unter', 'wider', 'hinter', 'voll']);
  const AMBIG_SEP = new Set(['um', 'durch', 'wieder']);
  const words = s => new Set(s.split(/\s+/).filter(Boolean));
  const FORCE_SEP = words('übereinstimmen übereinkommen untergehen unterbringen unterkommen untertauchen unterordnen widerspiegeln überkochen überlaufen vollmachen volltanken übersiedeln');
  const FORCE_INSEP = words('umgarnen umschmeicheln umhüllen umsorgen umklammern umringen umreißen umwerben umgeben umarmen umfassen umkreisen umzingeln umranden umschreiben umrunden durchsuchen durchschauen durchdringen durchqueren durchkreuzen durchleuchten wiederholen');
  const NOT_PREFIXED = words('wetteifern bevorzugen bevormunden offenbaren beten betteln bessern bellen beben beugen erben ernten entern geizen gerben antworten danken dauern hindern herrschen angeln ankern einigen festigen zucken zuckern ahnen beuten geifern geißeln weissagen');
  const isIer = w => /ieren$/.test(w) && !/^(st|z|schm|g)ieren$/.test(w); // stieren, zieren: gestiert, geziert
  const REGULAR = words('verhängen bereiten begleiten beschaffen verschaffen anschaffen abschaffen aufhängen anhängen umhängen aushängen verwenden anwenden versenden bewegen erschrecken');
  const NOGE = words('zweckentfremden obsiegen frohlocken offenbaren bevorzugen bevormunden');
  const SEIN = words(`reisen wandern landen folgen begegnen passieren scheitern klettern stolpern explodieren emigrieren immigrieren auswandern einwandern aufwachen erwachen
    verreisen abreisen anreisen einreisen ausreisen zurückkehren umkehren heimkehren eilen joggen rasen segeln rudern radeln gelangen erfolgen erscheinen verunglücken
    erkranken ertrinken ersticken erröten erblinden ergrauen verarmen verblühen verwelken verhungern verdursten abstürzen stürzen einstürzen umkippen ausrutschen rutschen
    zusammenbrechen ausbrechen aufbrechen einbrechen auftauchen untertauchen abtauchen eintreffen zusammentreffen zusammenstoßen aufprallen entstehen einschlafen umziehen
    einziehen ausziehen wegziehen entkommen entgehen entfliehen entgleisen entspringen entweichen entlaufen vergehen verfallen verkommen versinken verlaufen verbleiben
    versterben verstreichen verfliegen zergehen zerfallen zerspringen ergehen widerfahren zustoßen unterbleiben erwachsen gedeihen geschehen gelingen misslingen genesen
    geraten verschwinden schwinden altern verrotten verdampfen verdunsten auftauen schrumpfen ansteigen entfallen entgleiten unterlaufen
    versiegen verebben verrohen versanden verpuffen verkümmern verwahrlosen veralten verjähren erstarren erschlaffen erlahmen abebben abflauen absacken
    aufblühen anschwellen ausufern kollabieren eskalieren abdriften versumpfen aufkeimen abstumpfen umschwenken straucheln flüchten abblitzen einkehren
    bummeln tingeln ermatten dahinsiechen dahinschwinden anheimfallen entrinnen gerinnen einhergehen abschweifen erblassen durchsickern abklingen ausarten verstauben abbiegen`);
  const SEIN_ONLY = words('stoßen pendeln reifen'); // sein, but not for anstoßen, einpendeln …
  const HABEN = words('antreten befolgen verfolgen abtreten');
  const INTRANS = words(`arbeiten warten schlafen lachen weinen leben wohnen helfen danken gehören gefallen gratulieren antworten zweifeln verzichten teilnehmen zuhören
    zustimmen widersprechen vertrauen schaden nützen dienen drohen fehlen passen schmecken gehorchen klingen scheinen regnen schneien lügen lauten dauern gelten bestehen
    existieren funktionieren reagieren stimmen zögern protestieren telefonieren träumen lächeln staunen schwitzen frieren husten niesen bellen blühen leuchten glänzen
    strahlen liegen sitzen stehen hängen stinken duften klagen handeln abhängen aufpassen nachdenken mitmachen aufhören übereinstimmen verfügen beitragen beruhen
    abstimmen zusammenarbeiten zusammenhängen angehören zuschauen zusehen nachgeben zurechtkommen ausreichen genügen beharren schweigen kooperieren profitieren
    resultieren basieren tendieren rebellieren kapitulieren kandidieren appellieren plädieren zuneigen mangeln harmonieren`);
  const DAT_REFL = words('merken leisten vornehmen aneignen einbilden ausdenken überlegen wünschen abgewöhnen angewöhnen erlauben gönnen zutrauen anschauen ansehen anhören verschaffen ausmalen zuziehen vorbehalten verbitten anmaßen ausbedingen einprägen zuschreiben');
  const onsetOk = r => /^([aeiouäöü]|(sch[lmnrw]?|(pf|sp|st|[bcdfgkptvw])[lr]?|qu|kn|gn|zw|ph|th|[hjlmnrsz])[aeiouäöüy])/.test(r);
  const verbish = r => /(en|ern|eln|n)$/.test(r) && /[aeiouäöüy]/.test(r.replace(/e?n$/, ''));
  const known = new Set([...Object.keys(STRONG), ...VERBS.map(v => v.base),
    ...VOCAB.filter(x => x.pos === 'v').map(x => x.word.replace(/^sich /, '').split(' ')[0])]);
  ['üben', 'tun', 'sein', 'haben', 'werden', 'probieren', 'stellen', 'legen', 'setzen', 'führen', 'zeichnen', 'streben', 'muten', 'teilen', 'bereiten', 'checken', 'kristallisieren', 'oktroyieren', 'polieren', 'staffieren', 'tarieren'].forEach(x => known.add(x));
  const okRest = r => r.length >= 3 && verbish(r) && (known.has(r) || (r.length >= 5 && onsetOk(r) && !/ieren$/.test(r)) ||
    INSEP.some(p => r.startsWith(p) && known.has(r.slice(p.length))));
  function insepSplit(w) {
    if (NOT_PREFIXED.has(w)) return null;
    for (const p of INSEP) if (w.startsWith(p) && w.length - p.length >= 4 && verbish(w.slice(p.length))) return [p, w.slice(p.length)];
    for (const p of AMBIG_INSEP) if (w.startsWith(p) && !FORCE_SEP.has(w) && okRest(w.slice(p.length))) return [p, w.slice(p.length)];
    for (const p of AMBIG_SEP) if (w.startsWith(p) && FORCE_INSEP.has(w)) return [p, w.slice(p.length)];
    return null;
  }
  function sepSplit(w) {
    if (NOT_PREFIXED.has(w) || FORCE_INSEP.has(w)) return null;
    for (const p of AMBIG_INSEP) if (w.startsWith(p) && !FORCE_SEP.has(w) && okRest(w.slice(p.length))) return null;
    for (const p of SEP) {
      if (!w.startsWith(p)) continue;
      if (AMBIG_INSEP.has(p) && !FORCE_SEP.has(w)) continue;
      const r = w.slice(p.length);
      if (okRest(r)) return [p, r];
    }
    return null;
  }
  const weakPart = (st, ge) => (ge ? 'ge' : '') + st + (needsE(st) ? 'et' : 't');
  // conjugation data for a word without separable prefix
  function core(w, reg) {
    if (reg) { const ins = insepSplit(w); return { base: w, du: '', er: '', prat: '', part: weakPart(stemOf(w), !ins && !isIer(w)), aux: 'haben', insep: !!ins }; }
    if (STRONG[w] && !REGULAR.has(w)) { const s = STRONG[w]; return { base: w, du: s.du, er: s.er, prat: s.prat, part: s.part, aux: s.aux, k2syn: s.k2syn, pres: s.pres, k2: s.k2, k1: s.k1, imp: s.imp, special: s.special, impOverride: s.impOverride, strong: true }; }
    const ins = insepSplit(w);
    if (ins && !REGULAR.has(w)) {
      const [p, c] = ins, s = STRONG[c];
      if (s && !s.special && !REGULAR.has(c)) return { base: w, du: s.du ? p + s.du : '', er: s.er ? p + s.er : '', prat: Array.isArray(s.prat) ? null : s.prat ? p + s.prat : '',
        part: p + s.part.replace(/^ge/, ''), aux: 'haben', k2syn: s.k2syn, impOverride: s.impOverride ? p + s.impOverride : null, strong: true, insep: true };
    }
    const st = stemOf(w), noGe = !!ins || isIer(w) || NOGE.has(w);
    return { base: w, du: '', er: '', prat: '', part: weakPart(st, !noGe), aux: 'haben', insep: !!ins };
  }
  function auxOf(w, rest, c) {
    if (HABEN.has(w)) return 'haben';
    if (SEIN.has(w) || SEIN_ONLY.has(w) || (rest !== w && SEIN.has(rest))) return 'sein';
    if (c.insep) return 'haben';
    return c.aux || 'haben';
  }
  // verbs that only occur in the verb + preposition list or in the trainer for irregular verbs
  const MORE = [['gereichen', 'to redound to, to bring (honour)'], ['fußen', 'to be based on'], ['trachten', 'to strive, to seek']].map(([word, en]) => ({ pos: 'v', word, en, level: 'C2' }))
    .concat(lines(window.IRR_RAW || '').filter(l => l[0] !== '#').map(l => l.split('|')).map(([word, level, en]) => ({ pos: 'v', word, en, level })));
  addVerbs = (list, out) => { for (const it of list) {
    if (it.pos !== 'v') continue;
    let w = it.word.trim(), refl = false;
    const toks = w.split(/\s+/);
    if (toks[0] === 'sich') { refl = true; toks.shift(); }
    const prepTail = toks.length === 2 && /^(an|auf|aus|für|mit|nach|über|um|von|vor|zu|als|in|gegen|bei|unter)$/.test(toks[1]);
    if (toks.length > 1 && !prepTail) continue;           // idioms like "in Kraft treten" stay vocabulary only
    w = toks[0];
    if (!/^[a-zäöüß]+$/.test(w) || !verbish(w)) continue;
    const inf = (refl ? 'sich ' : '') + w;
    if (have.has(inf) || have.has(w)) continue;
    have.add(inf);
    let prefix = '', rest = w;
    const sp = sepSplit(w);
    if (sp) [prefix, rest] = sp;
    let c;
    if (prefix && STRONG[rest] && STRONG[rest].special) {          // vorhaben, loswerden, dasein …
      const s = STRONG[rest];
      c = { base: rest, pres: s.pres, prat: s.prat, k2: s.k2, k1: s.k1, imp: s.imp && s.imp.map(x => x + ' ' + prefix), special: true, part: s.part, aux: s.aux };
    } else c = core(rest, REGULAR.has(w));
    const part = prefix + c.part;
    const aux = refl ? 'haben' : auxOf(w, rest, c);
    const v = Object.assign({}, c, {
      level: it.level, inf, base: c.base, prefix, refl, part, aux, en: it.en,
      trans: aux === 'haben' && !refl && !prepTail && !INTRANS.has(w) && !INTRANS.has(rest) && !/^to be /.test(it.en),
      reflD: refl && (DAT_REFL.has(rest) || DAT_REFL.has(w)),
      id: 'k:' + inf, auto: true, word: it.word,
    });
    delete v.strong; delete v.insep;
    if (!v.prat) delete v.prat;
    out.forEach(o => o.push(v));
  } };
  addVerbs(VOCAB, [VERBS_AUTO]);
  addVerbs(MORE.filter(x => !have.has('sich ' + x.word)), [VERBS_AUTO]);
})();
const ALLVERBS = VERBS.concat(VERBS_AUTO);
// verbs of the job sectors (loaded after this file) get tables too; they have no CEFR level, B2 fits best
const addSectorVerbs = words => addVerbs(words.filter(x => x.pos === 'v' && !ALLVERBS.some(v => v.inf === 'sich ' + x.word)).map(x => ({ pos: 'v', word: x.word, en: x.en, level: 'B2' })), [VERBS_AUTO, ALLVERBS]);

function presentForms(v) {
  if (v.pres) return v.pres.slice();
  const st = stemOf(v.base), e = needsE(st);
  const reg = [
    /eln$/.test(v.base) ? st.slice(0, -2) + 'le' : st + 'e',
    st + (e ? 'est' : sibilant(st) ? 't' : 'st'),
    st + (e ? 'et' : 't'),
    v.base,
    st + (e ? 'et' : 't'),
    v.base
  ];
  if (v.du) reg[1] = v.du;
  if (v.er) reg[2] = v.er;
  return reg;
}
function pastForms(v) {
  if (v.prat && Array.isArray(v.prat)) return v.prat.slice();
  let p = v.prat;
  if (!p) { const st = stemOf(v.base); p = st + (needsE(st) ? 'ete' : 'te'); }
  if (/te$/.test(p)) return [p, p + 'st', p, p + 'n', p + 't', p + 'n'];
  const wir = p + (p.endsWith('e') ? 'n' : 'en');
  return [p, p + (/[tdsßz]$/.test(p) ? 'est' : 'st'), p, wir, p + (/[td]$/.test(p) ? 'et' : 't'), wir];
}
function k2Synthetic(v) {
  if (v.k2) return v.k2.slice();
  if (!v.k2syn) return null;
  const p = pastForms(v)[0];
  let s = umlaut(p);
  if (!s.endsWith('e')) s += 'e';
  return [s, s + 'st', s, s + 'n', s + 't', s + 'n'];
}
function k1Forms(v) {
  if (v.k1) return v.k1.slice();
  let st = stemOf(v.base);
  if (/eln$/.test(v.base)) st = st.slice(0, -2) + 'l';
  return [st + 'e', st + 'est', st + 'e', v.base, st + 'et', v.base];
}
// assemble: finite verb + reflexive + (rest) + separable prefix/infinitive/participle
function assemble(v, i, finite, tail) {
  const parts = [finite];
  if (v.refl) parts.push((v.reflD ? REFL_D : REFL)[i]);
  if (tail) parts.push(tail);
  return parts.join(' ');
}
const fullInf = v => v.prefix + v.base;

// returns {forms:[6 strings or null], alts:[[...]]}
function conjugate(v, tense) {
  const forms = [], alts = [[], [], [], [], [], []];
  const P = v.prefix;
  const auxP = v.aux === 'sein' ? SEIN : HABEN, auxPr = v.aux === 'sein' ? WAR : HATTE, auxK = v.aux === 'sein' ? WAERE : HAETTE;
  for (let i = 0; i < 6; i++) {
    let f = null;
    switch (tense) {
      case 'praes': f = assemble(v, i, presentForms(v)[i], P); break;
      case 'praet': f = assemble(v, i, pastForms(v)[i], P); break;
      case 'perf': f = assemble(v, i, auxP[i], v.part); break;
      case 'plusq': f = assemble(v, i, auxPr[i], v.part); break;
      case 'fut1': f = assemble(v, i, WERDEN[i], fullInf(v)); break;
      case 'fut2': f = assemble(v, i, WERDEN[i], v.part + ' ' + v.aux); break;
      case 'k1': f = assemble(v, i, k1Forms(v)[i], P); break;
      case 'k2v': f = assemble(v, i, auxK[i], v.part); break;
      case 'k2': {
        const syn = k2Synthetic(v);
        const wu = assemble(v, i, WUERDE[i], fullInf(v));
        if (syn) { f = assemble(v, i, syn[i], P); if (!v.special) alts[i].push(wu); }
        else f = wu;
        break;
      }
      case 'imp': {
        if (![1, 4, 5].includes(i) || v.modal || (v.special && !v.imp)) break;
        if (v.imp) { f = v.imp[[1, 4, 5].indexOf(i)]; break; }
        const pr = presentForms(v), st = stemOf(v.base);
        if (i === 1) {
          let d;
          if (v.impOverride) d = v.impOverride;
          else if (v.er && !/[äö]/.test(v.er) && /t$/.test(v.er) && v.er !== st + 't') d = v.er.slice(0, -1);
          else d = /eln$/.test(v.base) ? st.slice(0, -2) + 'le' : st + (needsE(st) ? 'e' : '');
          f = [d, v.refl ? (v.reflD ? 'dir' : 'dich') : '', P].filter(Boolean).join(' ');
          if (!d.endsWith('e') && !(v.er && v.er !== st + 't' && !/[äö]/.test(v.er))) alts[i].push([d + 'e', v.refl ? (v.reflD ? 'dir' : 'dich') : '', P].filter(Boolean).join(' '));
        } else if (i === 4) f = [pr[4], v.refl ? 'euch' : '', P].filter(Boolean).join(' ');
        else f = [v.base, 'Sie', v.refl ? 'sich' : '', P].filter(Boolean).join(' ');
        break;
      }
      case 'pass_praes': if ([2, 5].includes(i) && v.trans) f = WERDEN[i] + ' ' + v.part; break;
      case 'pass_praet': if ([2, 5].includes(i) && v.trans) f = WURDE[i] + ' ' + v.part; break;
      case 'pass_perf': if ([2, 5].includes(i) && v.trans) f = SEIN[i] + ' ' + v.part + ' worden'; break;
    }
    forms.push(f);
  }
  return { forms, alts };
}
function tensesFor(v) {
  return Object.keys(TENSES).filter(t => conjugate(v, t).forms.some(Boolean));
}
function personLabel(tense, i) {
  if (tense === 'imp') return ['', 'du', '', '', 'ihr', 'Sie'][i];
  return PERSONS[i];
}
function speakForm(tense, i, form) {
  if (tense === 'imp') return form + '!';
  const pr = (tense.startsWith('pass') && i === 2) ? 'es' : SPEAK_PRON[i];
  return pr + ' ' + form;
}

// ---------- Simple line parsers ----------
const PREPS = lines(window.PREP_RAW).map((l, k) => {
  const [level, s, wrong, kase, en] = l.split('|');
  return { level, s, answer: s.match(/\[([^\]]+)\]/)[1], wrong: wrong.split(','), kase, en, plain: s.replace(/[\[\]]/g, ''), id: 'p:' + k + ':' + s.slice(0, 20) };
});
const REKTION = lines(window.REKTION_RAW).map(l => {
  const [level, verb, prep, kase, en, s] = l.split('|');
  return { level, verb, prep, kase, en, s, plain: s.replace(/[\[\]]/g, ''), id: 'r:' + verb + ':' + prep };
});
const CONJ = lines(window.CONJ_RAW).map((l, k) => {
  const [level, s, wrong, type, en] = l.split('|');
  return { level, s, answer: s.match(/\[([^\]]+)\]/)[1], wrong: wrong.split(','), type, en, plain: s.replace(/[\[\]]/g, ''), id: 'c:' + k + ':' + s.slice(0, 20) };
});

// ---------- Adjective declension ----------
const DNOUNS = lines(window.DECL_NOUNS).map(l => { const [w, g, gen, pl, en] = l.split('|'); return { w, g, gen, pl, en }; });
const DADJ = window.DECL_ADJ.split(',').map(x => { const [w, en] = x.split('|'); return { w, en }; });
const CASES = ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'];
const DEF = { m: ['der', 'den', 'dem', 'des'], f: ['die', 'die', 'der', 'der'], n: ['das', 'das', 'dem', 'des'], pl: ['die', 'die', 'den', 'der'] };
const INDEF = { m: ['ein', 'einen', 'einem', 'eines'], f: ['eine', 'eine', 'einer', 'einer'], n: ['ein', 'ein', 'einem', 'eines'], pl: ['meine', 'meine', 'meinen', 'meiner'] };
const END = {
  weak: { m: ['e', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['e', 'e', 'en', 'en'], pl: ['en', 'en', 'en', 'en'] },
  mixed: { m: ['er', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['es', 'es', 'en', 'en'], pl: ['en', 'en', 'en', 'en'] },
  strong: { m: ['er', 'en', 'em', 'en'], f: ['e', 'e', 'er', 'er'], n: ['es', 'es', 'em', 'en'], pl: ['e', 'e', 'en', 'er'] }
};
const FRAME = ['Das ist ___.', 'Ich sehe ___.', 'Ich spreche mit ___.', 'Das ist die Idee ___.'];
const FRAME_PL = ['Das sind ___.', 'Ich sehe ___.', 'Ich spreche mit ___.', 'Das ist die Idee ___.'];
function adjStem(a) { if (a === 'teuer') return 'teur'; if (a === 'hoch') return 'hoh'; return a; }
function makeDecl() {
  const noun = DNOUNS[Math.floor(Math.random() * DNOUNS.length)];
  const adj = DADJ[Math.floor(Math.random() * DADJ.length)];
  const type = ['weak', 'mixed', 'strong'][Math.floor(Math.random() * 3)];
  // strong declension sounds natural mostly in the plural with count nouns ("alte Freunde")
  const plural = type === 'strong' || Math.random() < 0.25;
  const c = Math.floor(Math.random() * 4);
  const g = plural ? 'pl' : noun.g;
  let art = type === 'weak' ? DEF[g][c] : type === 'mixed' ? INDEF[g][c] : '';
  let nf = plural ? noun.pl : (c === 3 ? noun.gen : noun.w);
  if (plural && c === 2 && !/[ns]$/.test(nf)) nf += 'n';
  const ending = END[type][g][c];
  const form = adjStem(adj.w) + ending;
  const frame = (plural ? FRAME_PL : FRAME)[c];
  const np = [art, form, nf].filter(Boolean).join(' ');
  const npGap = [art, '<b class="gap">' + adjStem(adj.w) + '___</b>', nf].filter(Boolean).join(' ');
  return {
    noun, adj, type, plural, c, g, art, form, ending,
    caseName: CASES[c], sentence: frame.replace('___', np), gapHtml: frame.replace('___', npGap),
    typeName: { weak: 'nach bestimmtem Artikel (schwach)', mixed: 'nach ein-/kein-/Possessivartikel (gemischt)', strong: 'ohne Artikel (stark)' }[type]
  };
}

// ---------- Numbers ----------
const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function numWords(n) {
  if (n < 20) return ONES[n];
  if (n < 100) { const u = n % 10, t = TENS[Math.floor(n / 10)]; return u ? (u === 1 ? 'ein' : ONES[u]) + 'und' + t : t; }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? 'ein' : ONES[h]) + 'hundert' + (r ? numWords(r) : ''); }
  if (n < 1e6) { const t = Math.floor(n / 1000), r = n % 1000; return (t === 1 ? 'ein' : numWords(t)) + 'tausend' + (r ? numWords(r) : ''); }
  return String(n);
}
function yearWords(y) { return (y >= 1100 && y < 2000) ? numWords(Math.floor(y / 100)) + 'hundert' + (y % 100 ? numWords(y % 100) : '') : numWords(y); }
function ordinal(n) {
  const sp = { 1: 'ersten', 3: 'dritten', 7: 'siebten', 8: 'achten' };
  if (sp[n]) return sp[n];
  return numWords(n) + (n < 20 ? 'ten' : 'sten');
}
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const HOURW = h => (h === 1 ? 'eins' : ONES[h]);
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function makeNumberTask(kind) {
  const kinds = ['num2', 'num3', 'num4', 'price', 'time24', 'timeColl', 'year', 'date', 'phone'];
  kind = kind || kinds[ri(0, kinds.length - 1)];
  switch (kind) {
    case 'num2': { const n = ri(21, 99); return { kind, say: numWords(n), answer: String(n), label: 'Zahl', words: numWords(n) }; }
    case 'num3': { const n = ri(101, 999); return { kind, say: numWords(n), answer: String(n), label: 'Zahl', words: numWords(n) }; }
    case 'num4': { const n = ri(1001, 99999); return { kind, say: numWords(n), answer: String(n), label: 'Zahl', words: numWords(n) }; }
    case 'price': {
      const e = ri(1, 499), c = ri(1, 99);
      const s = `${numWords(e)} Euro ${numWords(c)}`;
      return { kind, say: s, answer: `${e},${String(c).padStart(2, '0')}`, label: 'Preis (z.B. 12,49)', words: s };
    }
    case 'time24': {
      const h = ri(0, 23), m = ri(1, 59);
      const s = `${numWords(h)} Uhr ${numWords(m)}`;
      return { kind, say: 'Es ist ' + s + '.', answer: `${h}:${String(m).padStart(2, '0')}`, label: 'Uhrzeit (z.B. 14:35)', words: s };
    }
    case 'timeColl': {
      const h = ri(1, 12), m = ri(0, 11) * 5, nx = h % 12 + 1;
      const W = { 5: 'fünf', 10: 'zehn', 20: 'zwanzig' };
      let s;
      if (m === 0) s = `${HOURW(h)} Uhr`.replace('eins Uhr', 'ein Uhr');
      else if (m === 15) s = `Viertel nach ${HOURW(h)}`;
      else if (m === 30) s = `halb ${HOURW(nx)}`;
      else if (m === 45) s = `Viertel vor ${HOURW(nx)}`;
      else if (m < 25) s = `${W[m]} nach ${HOURW(h)}`;
      else if (m === 25) s = `fünf vor halb ${HOURW(nx)}`;
      else if (m === 35) s = `fünf nach halb ${HOURW(nx)}`;
      else s = `${W[60 - m]} vor ${HOURW(nx)}`;
      return { kind, say: 'Es ist ' + s + '.', answer: `${h}:${String(m).padStart(2, '0')}`, alt12: true, label: 'Uhrzeit, umgangssprachlich (z.B. 7:45)', words: s };
    }
    case 'year': { const y = ri(1900, 2030); return { kind, say: 'im Jahr ' + yearWords(y), answer: String(y), label: 'Jahreszahl', words: yearWords(y) }; }
    case 'date': {
      const d = ri(1, 28), mo = ri(1, 12);
      const s = `am ${ordinal(d)} ${MONTHS[mo - 1]}`;
      return { kind, say: s, answer: `${d}.${mo}.`, label: 'Datum (Tag.Monat., z.B. 3.10.)', words: s, isDate: true };
    }
    case 'phone': {
      const digits = '0' + ri(150, 179) + ' ' + ri(1000000, 9999999);
      const s = digits.replace(/\s/g, '').split('').map(c => ONES[+c]).join(', ').replace(/zwei/g, 'zwo');
      return { kind, say: 'Meine Nummer ist ' + s, answer: digits.replace(/\s/g, ''), label: 'Telefonnummer (nur Ziffern)', words: s, digitsOnly: true };
    }
  }
}

window.G = { LEVELS, POS_NAMES, ART, VOCAB, THEMES, VERBS, VERBS_AUTO, ALLVERBS, addSectorVerbs, PERSONS, TENSES, PREPS, REKTION, CONJ,
  conjugate, tensesFor, personLabel, speakForm, makeDecl, numWords, ordinal, makeNumberTask, CASES, END };
})();
