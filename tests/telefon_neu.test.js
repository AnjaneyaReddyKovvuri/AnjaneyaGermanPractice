// Phone practice under real conditions, number drills, mailbox, own sentences, own texts
const fs = require('fs'), path = require('path'), { JSDOM, VirtualConsole } = require('jsdom');
const R = path.join(__dirname, '..'), errs = [], vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) errs.push(String(e.detail && e.detail.stack || e.message)); });
const html = fs.readFileSync(R + '/index.html', 'utf8');
const w = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc }).window;
w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {};
const st = w.setTimeout.bind(w); w.setTimeout = (f, ms) => st(f, ms > 3000 ? ms : 0);
const said = []; w.speechSynthesis = { getVoices: () => [], cancel() {}, pause() {}, resume() {}, speak(u) { said.push(u.text); setImmediate(() => u.onend && u.onend({ type: 'end' })); } };
w.SpeechSynthesisUtterance = function (t) { this.text = t; };
for (const m of html.matchAll(/<script src="([^"]+)"/g)) { let c = fs.readFileSync(path.join(R, m[1]), 'utf8');
  if (m[1].endsWith('js/app.js')) { const k = c.lastIndexOf('})();'); c = c.slice(0, k) + ';window.T={telDrillQ,T_KINDS,MAILBOX,mbResult,mbHasPhone,mailboxView,ownFind,ownMenu,ownList,ownTextView,lookupWord,dictSearch,DICT,telCall,TEL,telMenu,liveCall,LIVE,TS,ALLV,P,G,S,store,go,home,telNum,learnSession,SES:()=>SES};' + c.slice(k); } w.eval(c); }
const T = w.T, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0; const ck = (c, m) => { if (!c) { bad++; if (bad < 40) console.log('FAIL', m); } };
const solve = () => { for (let i = 0, N = T.SES().qs.length; i < N; i++) { const q = T.SES().qs[T.SES().i]; if (q.kind === 'mc') $$('.mco')[q.options.indexOf(q.answer)].click(); else { $('#inp').value = q.accept[0]; $('#go').click(); } ck(q.ok === true, 'solve ' + q.key + ' ' + q.accept); $('#go').click(); } };
w.confirm = () => true;
const digits = s => T.telNum(s).join('').replace(/\D/g, '');
(async () => {
  T.S.autoplay = false; T.S.levels = ['A2', 'B1', 'B2'];
  // number drills: every task can be solved with its own answer, and the spoken numbers are the answer
  const samples = {};
  for (const k of T.T_KINDS) for (let i = 0; i < 300; i++) {
    const q = T.telDrillQ(k); samples[k] = samples[k] || q.play;
    ck(q.play && !/undefined|NaN|null\b/.test(q.play), 'play ' + k + ' ' + q.play);
    if (q.kind === 'mc') { ck(q.options.includes(q.answer) && new Set(q.options).size === q.options.length && q.options.length >= 3, 'mc ' + k + ' ' + q.options); continue; }
    ck(!q.checkFn || q.checkFn(q.accept[0]), 'own answer ' + k + ' ' + q.accept[0] + ' / ' + q.play);
    if (['iban', 'plz', 'phone', 'kunde'].includes(k)) ck(digits(q.play) === q.accept[0].replace(/\D/g, ''), 'spoken = answer ' + k + ': ' + q.play + ' → ' + q.accept[0]);
    if (k === 'korr') ck(digits(q.play).endsWith(q.accept[0]), 'second number counts ' + q.play);
    if (k === 'datum') ck(q.checkFn(q.accept[0].replace(/^0/, '').replace('.0', '.')) && !q.checkFn('01.01.1900'), 'date forms ' + q.accept[0]);
    if (k === 'email') ck(q.checkFn(q.accept[0].toUpperCase()) && !q.checkFn('x' + q.accept[0]), 'email ' + q.accept[0]);
  }
  console.log(Object.entries(samples).map(([k, v]) => k + ': ' + v).join('\n'));
  // each drill of the menu runs as a quiz, typed answers are accepted
  T.go('tel'); const drills = $$('.opt').filter(o => /IBAN|E-Mail|Geburtsdatum|Zahlendreher|Städten|Selbstkorrekturen|Kundennummern|Alles gemischt/.test(o.textContent)).map(o => o.querySelector('b').textContent);
  ck(drills.length === 8, 'drill entries ' + drills.length);
  for (const t of drills) { T.go('tel'); $$('.opt').find(o => o.querySelector('b').textContent === t).click();
    for (let i = 0, n = T.SES().qs.length; i < n; i++) { const q = T.SES().qs[T.SES().i]; if (q.kind === 'mc') $$('.mco')[q.options.indexOf(q.answer)].click(); else { $('#inp').value = q.accept[0]; $('#go').click(); } ck(/Richtig/.test($('#fb').textContent), 'quiz ' + t + ' ' + q.accept); $('#go').click(); } }
  // real conditions: chip switches it on, questions then play fast with background
  T.go('tel'); $('#tReal').click(); ck(T.TS.real && /an$/.test($('#tReal').textContent), 'real on'); ck(T.telDrillQ('phone').rate > 1 && T.telDrillQ('iban').fx, 'real q'); $('#tReal').click(); ck(!T.TS.real, 'real off');
  // mailbox
  const M = T.MAILBOX(); ck(M.length >= 12, 'mailbox tasks ' + M.length);
  for (const t of M) {
    ck(t.ann && t.ann.de && t.ann.en && t.model && t.checks.length >= 3 && T.G.LEVELS.includes(t.level), 'mailbox data ' + t.title);
    const r = T.mbResult(t, t.model); ck(r.every(x => x.ok), 'model passes ' + t.title + ': ' + r.filter(x => !x.ok).map(x => x.c.label));
    ck(T.mbResult(t, 'Hallo, ich bin es.').filter(x => x.ok).length <= 3, 'short message fails ' + t.title);
  }
  ck(T.mbHasPhone('unter null eins sieben sechs dreiundvierzig fünfundachtzig') && T.mbHasPhone('0176 43852219') && !T.mbHasPhone('Kundennummer 7 30 59 12'), 'phone number');
  let t0 = M[0]; T.mailboxView(t0); $('#mbText').value = t0.model; $('#mbChk').click(); ck(/Alles drin/.test($('#mbRes').textContent) && T.P[t0.id], 'mailbox check');
  $('#mbMod').click(); ck($('#mbModel').textContent.includes('Alex Berger'), 'model shown');
  $('#mbCall').click(); for (let n = 0; n < 100 && !$('#mbStop'); n++) await wait(20); ck($('#mbStop') && !$('#mbAnn').hidden, 'recording after the beep');
  if ($('#mbStop')) { $('#mbText').value = 'Guten Tag, hier spricht Alex. Ich muss den Termin morgen leider absagen. Auf Wiederhören.'; $('#mbStop').click(); await wait(800); ck(/Punkten/.test($('#mbRes').textContent) && $('#mbCall'), 'hung up and checked'); }
  // calls with background and dropouts play to the end
  Object.assign(T.TS, { drop: 1, env: 'zufall', pause: 400, rep: 1 }); let lost = 0, amb = 0;
  for (const d of T.TEL().calls) { T.telCall(d); $('#tpl').click(); let n = 0; while (n++ < 300) { await wait(5); lost += $$('#dlg .tw.lost').length ? 1 : 0; if ($('#tpl').textContent === '▶ Abspielen' && n > 3) break; } amb += $$('.amb').length; ck(n < 300, 'call ends ' + d.title); }
  ck(lost > 5 && amb > 2, `dropouts ${lost}, background ${amb}`);
  T.telCall(T.TEL().calls[0]); $('#treal').click(); ck(T.TS.rate > 1 && T.TS.text === 'live' && T.TS.env === 'zufall' && $('#tEnv').value === 'zufall', 'preset');
  // live calls with dropouts still reach the end
  for (const c of T.LIVE()) { T.liveCall(c); $('#lgo').click(); let n = 0; while (!$('#lag') && n++ < 400) { await wait(5); if ($('#lin')) { const t = $('#turn p').textContent.replace(/^Du bist dran: /, ''), s = c.steps.find(x => x.task === t); $('#lin').value = n % 7 ? s.ex : 'Wie bitte?'; $('#lsend').click(); } } ck($('#lag'), 'live with dropouts ' + c.title); }
  Object.assign(T.TS, { drop: 0, env: 'none' });
  // own sentences
  const V = T.ALLV(), it = x => V.find(v => v.word === x && v.pos !== 'n') || V.find(v => v.word === x);
  const cases = [['Termin', 'Ich habe morgen einen Arzttermin.', true], ['Termin', 'Wir hatten viele Termine.', true], ['gehen', 'Gestern ging ich nach Hause.', true], ['schnell', 'Er läuft schneller als ich.', true], ['Termin', 'Ich gehe heute ins Kino.', false]];
  for (const [w0, s, ok] of cases) { const x = it(w0); ck(x && !!T.ownFind(s, x) === ok, 'ownFind ' + w0 + ' / ' + s); }
  const weak = V.filter(x => x.level === 'B1').slice(0, 3); weak.forEach(x => { T.P[x.id] = { b: 0, c: 0, w: 2, d: 0 }; });
  T.go('own'); $$('.opt')[0].click(); ck($('#osT'), 'own session');
  for (let i = 0; i < 3; i++) { const x = weak.find(v => $('.lword b').textContent.includes(v.de.replace(/^(der|die|das) /, '')) || $('.lword').textContent.includes(v.de)) || weak[i];
    $('#osT').value = x.exPlain; $('#osChk').click(); ck(/Gut/.test($('#osRes').textContent), 'example sentence uses the word: ' + x.de + ' / ' + x.exPlain); $('#osNext').click(); }
  ck(/3 Sätze/.test($('#app').textContent) && T.store.get('ownSent', []).length === 3, 'sentences saved');
  $('#ol').click(); ck($$('.oldel').length === 3, 'list'); $('#olGap').click(); ck($('.quiz'), 'gap quiz');
  const miss = T.ALLV().filter(x => x.exPlain && x.pos !== 'v' && !T.ownFind(x.exPlain, x)).map(x => x.word); console.log('example sentences without the word found (not verbs):', miss.length, miss.slice(0, 15).join(', '));
  // own text
  const text = 'Sehr geehrte Damen und Herren, ich habe Ihre Rechnung erhalten. Leider wurde der Betrag zweimal abgebucht. Bitte überweisen Sie mir das Geld zurück. Mit freundlichen Grüßen, Müllerowski';
  T.go('text'); $('#otT').value = text; $('#otGo').click();
  ck($$('#otText .rw').length > 20 && $$('.otc').length > 3 && /Müllerowski/.test($('#otRes').textContent), 'analysis ' + $$('.otc').length);
  ck(T.store.get('ownText') === text, 'text kept'); $('#otText .ot-new, #otText .ot-weak').click(); ck($('.ovl'), 'word popup'); d.querySelector('.ovx').click();
  $('#otLearn').click(); ck($('#lc'), 'learn cards'); T.go('text'); ck($('#otT').value === text, 'text there again'); $('#otGo').click(); $('#otQuiz').click(); ck($('.quiz'), 'test');
  // the fast lookup finds the same as the old search for every word of the reading texts
  const old = w => { const tries = [w]; for (const e of ['en', 'em', 'er', 'es', 'e', 'n', 's', 'st', 't', 'te', 'ten', 'test', 'tet']) if (w.length - e.length >= 3 && w.toLowerCase().endsWith(e)) tries.push(w.slice(0, -e.length)); const m = w.match(/^ge(.{3,}?)(t|en)$/i); if (m) tries.push(m[1]); for (const x of tries) for (const c of [x, x + 'en', x + 'n']) { const r = T.dictSearch(c); if (r.length && r[0].s >= 90) return r[0]; } return null; };
  const words = [...new Set(w.READ_TEXTS.flatMap(t => t.text.match(/[A-Za-zÄÖÜäöüß]+/g)))]; let diff = 0, lost2 = 0; const ex = [];
  for (const x of words) { const a = old(x), b = T.lookupWord(x); if (!!a !== !!b) { lost2++; ex.push(x + ':' + (a && a.e.head) + '/' + (b && b.e.head)); } else if (a && a.e.head.toLowerCase() !== b.e.head.toLowerCase()) { diff++; ex.push(x + ':' + a.e.head + '/' + b.e.head); } }
  console.log(`lookup: ${words.length} words, ${lost2} found by only one, ${diff} different headword`, ex.slice(0, 12).join(' | ')); ck(lost2 === 0, 'lookup finds the same words');
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no runtime errors', '| failures:', bad); process.exit(bad || errs.length ? 1 : 0);
})().catch(e => { console.log('FAIL', e.stack); process.exit(1); });
