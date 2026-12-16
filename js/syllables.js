// German syllable splitting (Sprechsilben) for the "Silbenbögen" display (arcs under each syllable).
// Rules: compounds are first split at word boundaries using the app's own vocabulary as a lexicon
// (Kühl|schrank, Arbeits|platz); inside each part a single consonant goes to the next syllable
// (Ta-sche, Zu-cker, ma-chen), and in a consonant cluster only the last consonant moves (Fens-ter, Kat-ze).
// sch, ch, ck, ph, th, qu count as one consonant; ei, ai, au, eu, äu, ie, aa, ee, oo as one vowel.
// Rule-based, so a few loanwords may be split slightly differently from a dictionary.
(function () {
const VOW = 'aeiouyäöü';
const NUC = ['äu', 'ei', 'ai', 'au', 'eu', 'ey', 'ay', 'ie', 'aa', 'ee', 'oo', 'ou'];
const CONS = ['sch', 'ch', 'ck', 'ph', 'th', 'qu'];
const FUGE = ['', 's', 'es', 'n', 'en', 'e', 'er'];
const isV = c => VOW.includes(c);

let LEX = null, STEM = null; // STEM: verb/noun stems that are not words themselves (lern, schul)
function lex() {
  if (LEX) return LEX;
  LEX = new Set(); STEM = new Set();
  const add = w => { if (w.length >= 3 && /^[a-zäöüß]+$/.test(w)) LEX.add(w); };
  const stem = w => { if (w.length >= 3 && /^[a-zäöüß]+$/.test(w)) STEM.add(w); };
  const items = ((window.G && window.G.VOCAB) || []).concat((window.IT && window.IT.vocab) || []);
  for (const it of items) for (const raw of it.word.replace(/^sich /, '').toLowerCase().split(/[\s\-\/,]+/)) {
    add(raw);
    if (it.pos === 'v') { if (raw.endsWith('en')) stem(raw.slice(0, -2)); else if (/[elr]n$/.test(raw)) stem(raw.slice(0, -1)); }
    if (it.pos === 'n' && raw.endsWith('e') && raw.length >= 5) stem(raw.slice(0, -1)); // Schule → Schul(buch)
  }
  // particles that start many compounds (Bei|spiel, Durch|schnitt, Gegen|teil, Haupt|stadt)
  'bei durch gegen hin weg los fort voll selbst haupt ober nieder wieder zurück'.split(' ').forEach(add);
  PREF.forEach(p => add(p[0]));
  for (const w of LEX) STEM.delete(w);
  return LEX;
}

// Split a lowercase compound into lexicon words (+ linking letters). Returns cut positions or [].
function compoundCuts(w) {
  const L = lex(), n = w.length, best = new Array(n + 1).fill(null);
  best[0] = { k: 0, cuts: [] };
  for (let i = 0; i < n; i++) {
    if (!best[i]) continue;
    for (let j = i + 3; j <= n; j++) {
      const seg = w.slice(i, j), isStem = !L.has(seg) && STEM.has(seg);
      if (!L.has(seg) && !isStem) continue;
      for (const f of FUGE) {
        const e = j + f.length;
        if (e > n || w.slice(j, e) !== f || (f && e === n) || (i === 0 && e === n)) continue;
        if (isStem && (e === n || (!f && isV(w[e]) && n - e < 6))) continue; // a bare stem never ends a word or precedes a vowel: Ler-nen-de
        const cand = { k: best[i].k + 1, cuts: e < n ? best[i].cuts.concat(e) : best[i].cuts };
        if (!best[e] || cand.k < best[e].k) best[e] = cand;
      }
    }
  }
  const r = best[n];
  return r && r.k >= 2 ? r.cuts : [];
}

// Word-initial consonant groups a syllable may start with (used for prefixes and 3+ consonant clusters).
const ONSET = new Set(['bl', 'br', 'dr', 'fl', 'fr', 'gl', 'gr', 'kl', 'kr', 'kn', 'pl', 'pr', 'tr', 'zw', 'pf', 'pfl', 'pfr',
  'schl', 'schm', 'schn', 'schr', 'schw', 'st', 'sp', 'str', 'spr', 'spl']);
const MID_ONSET = new Set([...ONSET].filter(o => !/^s[tp]|^pf$/.test(o))); // inside a word s-t, s-p split: Fens-ter, Kas-par
const startsOK = r => { // can r begin a syllable? (one consonant, a known group, or a vowel)
  if (isV(r[0])) return true;
  const c = CONS.find(x => r.startsWith(x)) || r[0];
  if (c === 'ck' || c === 'ß') return false;
  if (isV(r[c.length] || '')) return true;
  for (let l = 4; l >= 2; l--) if (ONSET.has(r.slice(0, l)) && isV(r[l] || '')) return true;
  return false;
};
// Prefixes: [prefix, rule] – 's' = also cut before a vowel (Ver-ein, er-in-nern), 'l' = before a vowel only if the
// rest is a known word (un-ordentlich, but A-bend), 'e' = before a vowel only before e (be-enden, ge-eignet).
const PREF = [['unter', 's'], ['über', 's'], ['miss', 's'], ['nach', 's'], ['wieder', 's'], ['ver', 's'], ['zer', 's'], ['ent', 's'],
  ['emp', 's'], ['her', 'h'], ['vor', 's'], ['auf', 's'], ['aus', 's'], ['ein', 's'], ['mit', 'l'], ['ab', 'l'], ['an', 'l'],
  ['um', 'l'], ['zu', 'l'], ['un', 'l'], ['be', 'e'], ['ge', 'e'], ['er', 's']];
function prefixLen(w) {
  for (const [p, rule] of PREF) {
    if (!w.startsWith(p)) continue;
    const r = w.slice(p.length);
    if (r.length < (rule === 's' || rule === 'h' ? 3 : 4) || ![...r].some(isV) || !startsOK(r)) continue;
    if (isV(r[0])) {
      if (rule === 'l' && ![...Array(r.length - 3)].some((_, k) => lex().has(r.slice(0, r.length - k)))) continue;
      if (rule === 'e' && r[0] !== 'e') continue;
      if (rule === 'h' && !/^(a|ei|u|ü)/.test(r)) continue;
    }
    return p.length;
  }
  return 0;
}

// Syllables of one compound-free part (lowercase in, positions out).
function partCuts(w) {
  const pl = prefixLen(w);
  return pl ? ruleCuts(w.slice(0, pl)).concat(pl, partCuts(w.slice(pl)).map(c => c + pl)) : ruleCuts(w);
}
function ruleCuts(w) {
  const u = []; // units: { s: start, l: length, v: isVowelUnit }
  for (let i = 0; i < w.length;) {
    let m = isV(w[i]) ? NUC.find(x => w.startsWith(x, i)) : CONS.find(x => w.startsWith(x, i));
    if (m === 'ie' && i + 2 < w.length && isV(w[i + 2])) m = null; // Fami-li-e … keep "ie" only before consonants
    const l = m ? m.length : 1;
    u.push({ s: i, l, v: isV(w[i]) }); i += l;
  }
  const cuts = [], vi = u.map((x, k) => x.v ? k : -1).filter(k => k >= 0);
  for (let a = 0; a + 1 < vi.length; a++) {
    const p = vi[a], q = vi[a + 1], nc = q - p - 1;
    if (nc === 0) cuts.push(u[q].s);           // hiatus: The-a-ter
    else {
      let k = 1;                                  // last consonant moves: Ta-sche, Fens-ter …
      if (nc === 2 && w[u[q - 1].s] === 'r' && /^[tbdfgkp]$/.test(w.substr(u[q - 2].s, u[q - 2].l))) k = 2; // neu-tral, Be-trieb
      if (nc >= 3) for (let t = Math.min(nc - 1, 3); t >= 2; t--) // … unless 3+ end in a group: Schnei-de-brett
        if (MID_ONSET.has(u.slice(q - t, q).map(x => w.substr(x.s, x.l)).join(''))) { k = t; break; }
      cuts.push(u[q - k].s);
    }
  }
  return cuts;
}

const cache = new Map();
function split(word) {
  if (cache.has(word)) return cache.get(word);
  const w = word.toLowerCase();
  let res = [word];
  if (w.length >= 3 && /^[a-zäöüß]+$/.test(w)) {
    const parts = [0, ...compoundCuts(w), w.length], cuts = [];
    for (let k = 0; k + 1 < parts.length; k++) {
      const a = parts[k];
      if (k) cuts.push(a);
      for (const c of partCuts(w.slice(a, parts[k + 1]))) cuts.push(a + c);
    }
    res = [];
    let last = 0;
    for (const c of cuts) if (c > last && c < w.length) { res.push(word.slice(last, c)); last = c; }
    res.push(word.slice(last));
    // a piece without a vowel (e.g. a stray linking letter) joins its neighbour
    for (let k = res.length - 1; k >= 0 && res.length > 1; k--) if (![...res[k].toLowerCase()].some(isV)) {
      if (k) { res[k - 1] += res[k]; } else { res[1] = res[0] + res[1]; }
      res.splice(k, 1);
    }
  }
  cache.set(word, res);
  return res;
}

const ESC = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// HTML for a text: every word gets one arc per syllable.
function html(text) {
  return String(text).split(/([A-Za-zÄÖÜäöüß]+)/).map((t, i) => i % 2
    ? `<span class="sylw">${split(t).map((s, k) => `<span class="syl s${k % 2}">${ESC(s)}</span>`).join('')}</span>`
    : ESC(t)).join('');
}

window.SYL = { split, html };
})();
