const fs = require('fs'), path = require('path'), { JSDOM, VirtualConsole } = require('jsdom');
const R = require('path').join(__dirname, '..');
const errs = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) errs.push(String(e.detail && e.detail.stack || e.message)); });
const html = fs.readFileSync(R + '/index.html', 'utf8');
const srcs = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const dom = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window; w.speechSynthesis = { getVoices: () => [], speak() {}, cancel() {}, pause() {}, resume() {} }; w.SpeechSynthesisUtterance = function (t) { this.text = t; }; w.scrollTo = () => {};
for (const f of srcs) {
  let c = fs.readFileSync(path.join(R, f), 'utf8');
  if (f.endsWith('js/app.js')) {
    const k = c.lastIndexOf('})();');
    c = c.slice(0, k) + ';window.T={PRAEP,praepQ,PRAEP_CAN,qBuilders,dictSearch,dictEntryHtml,go,coverageRows,P,DUE_RX,norm,SES:()=>SES,G};' + c.slice(k);
  }
  w.eval(c);
}
const T = w.T, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
let bad = 0; const ck = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const raw = w.PRAEP_RAW.join('\n').split('\n').filter(l => l && !l.startsWith('#')), A = T.PRAEP();
ck(raw.length === A.items.length, 'parsed ' + A.items.length + '/' + raw.length);
const ids = {};
for (const p of A.items) {
  ck(!ids[p.id], 'dup ' + p.id); ids[p.id] = 1;
  ck('ZORHGKMPEQBSF'.includes(p.fn) && T.G.LEVELS.includes(p.level) && /^(Akk|Dat|Gen)(\/(Dat|Gen))?$/.test(p.kase), 'field ' + p.id);
  ck(p.ans && p.wrong.length === 3 && new Set([p.ans, ...p.wrong].map(T.norm)).size === 4, 'opts ' + p.id);
  ck(!p.accept.some(a => p.wrong.map(T.norm).includes(T.norm(a))), 'alt among wrong ' + p.id);
  ck(!/[\[\]{}\/|]/.test(p.exPlain), 'plain ' + p.exPlain);
  for (const m of ['prep', 'type', 'listen', 'dict', 'form', 'kase', 'wo', 'fn', 'mixed']) {
    if (T.PRAEP_CAN[m] && !T.PRAEP_CAN[m](p)) continue;
    for (let i = 0; i < 4; i++) {
      const q = T.praepQ(p, m), o = q.options;
      if (q.kind === 'mc') ck(o.includes(q.answer) && new Set(o).size === o.length && o.length >= 2 && !o.some(x => !x || /undefined/.test(x)), m + ' ' + p.id + ' ' + o);
      ck(!/undefined|null/.test((q.prompt || '') + q.reveal + q.sum + q.head), 'undef ' + m + p.id);
      if (['prep', 'type', 'listen'].includes(m)) ck(q.prompt.includes('gap'), 'gap ' + p.id);
    }
  }
}
const E = { Akk: /(n|e|s|ein|ich)$/, Dat: /(m|r|n)$/, Gen: /(s|r)$/ };
for (const p of A.items) if (p.form && !p.kase.includes('/')) ck(E[p.kase].test(p.form), 'case/form ' + p.kase + ' ' + p.exPlain);
console.log([...new Set(A.items.filter(p => p.form).map(p => p.form + ' x ' + T.praepQ(p, 'form').options.filter(o => o !== p.form).join('/')))].slice(0, 18).join(' | '));
const b = T.qBuilders();
A.items.forEach(p => { ck(b[p.id] && b[p.id](), 'builder'); ck(T.DUE_RX.test(p.id), 'due'); });
const types = {}, fns = {};
A.items.forEach(p => { types[p.type] = (types[p.type] || 0) + 1; fns[p.fn] = (fns[p.fn] || 0) + 1; });
console.log(A.items.length, Object.keys(A.byPrep).length, types, fns);
for (const q of ['wegen', 'an', 'seit', 'stolz auf', 'despite']) console.log(q, '->', T.dictSearch(q).slice(0, 3).map(x => x.e.t + ':' + x.e.de).join(', '));
ck(T.dictSearch('wegen').some(x => x.e.t === 'praep' && /because of/.test(T.dictEntryHtml(x.e))), 'dict');
ck(T.coverageRows().find(r => r.id === 'prep').items.length === A.items.length + T.G.PREPS.length, 'stats');
const clickOpt = t => { const o = $$('.opt').find(x => x.textContent.includes(t)); ck(o, 'opt ' + t); if (o) o.click(); };
const chip = (g, k) => $('#' + g + ' .chip[data-k="' + k + '"]').click();
T.go('prep'); chip('prLv', 'all');
for (const t of ['Gemischt', 'Welche Präposition passt', 'Welche Form', 'Welcher Kasus', 'Wo? oder', 'Welche Bedeutung', 'Präposition schreiben', 'Hören']) {
  T.go('prep'); clickOpt(t); ck($('.quiz'), 'run ' + t);
  const n = T.SES().qs.length;
  for (let i = 0; i < n; i++) {
    const q = T.SES().qs[T.SES().i];
    if (q.kind === 'mc') $$('.mco')[q.options.indexOf(q.answer)].click();
    else { $('#inp').value = q.target || q.accept[q.accept.length - 1]; $('#go').click(); }
    ck(q.ok === true, t + ' not ok ' + q.key); $('#go').click();
  }
  ck(/100%/.test($('h2').textContent), t + ' summary ' + $('h2').textContent);
}
ck(Object.keys(T.P).some(k => k.startsWith('pr:')), 'progress');
T.go('prep'); clickOpt('Die Regeln'); ck($$('table.gt').length >= 5, 'rules'); ck(!/undefined/.test($('#app').innerHTML), 'rules undef');
console.log($$('table.gt')[0].textContent.slice(0, 700)); $('#b').click();
clickOpt('Präpositionen lernen'); ck($('#lc'), 'learn');
for (let i = 0; $('#ln') && i < 40; i++) $('#ln').click();
ck($('#lt'), 'learn done'); $('#lt').click(); ck($('.quiz'), 'learn test');
T.go('prep'); clickOpt('Alle nach'); ck($$('.card.inner').length === A.items.length, 'list');
$('#q').value = 'because'; $('#q').oninput(); console.log('search because:', $$('.card.inner').length);
T.go('prep'); chip('prType', 'F'); chip('prFn', 'Z'); ck($('#prType .on').dataset.k === 'all', 'reset');
clickOpt('Alle nach'); console.log('Zeit:', $$('.card.inner').length);
T.go('prep'); chip('prFn', 'all'); chip('prType', 'Gen'); chip('prLv', 'A1'); clickOpt('Welcher Kasus'); ck($('#toast').textContent.includes('Keine'), 'empty toast');
for (const m of ['stats', 'review', 'rek', 'words', 'dict']) T.go(m);
console.log(errs.length ? errs.slice(0, 3) : 'no runtime errors', '| failures:', bad);
process.exit(bad || errs.length ? 1 : 0);
