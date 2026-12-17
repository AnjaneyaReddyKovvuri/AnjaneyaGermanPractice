const fs = require('fs'), path = require('path'), { JSDOM, VirtualConsole } = require('jsdom');
const R = require('path').join(__dirname, '..'), errs = [], vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) errs.push(String(e.detail && e.detail.stack || e.message)); });
const html = fs.readFileSync(R + '/index.html', 'utf8');
const w = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc }).window;
w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {};
w.speechSynthesis = { getVoices: () => [], cancel() {}, speak() {}, pause() {}, resume() {} }; w.SpeechSynthesisUtterance = function (t) { this.text = t; };
for (const m of html.matchAll(/<script src="([^"]+)"/g)) { let c = fs.readFileSync(path.join(R, m[1]), 'utf8');
  if (m[1].endsWith('js/app.js')) { const k = c.lastIndexOf('})();'); c = c.slice(0, k) + ';window.T={VLIST,go,home,G,SES:()=>SES,VF,MODULES};' + c.slice(k); } w.eval(c); }
const T = w.T, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)]; let bad = 0; const ck = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const set = (s, v, e = 'change') => { $(s).value = v; $(s).dispatchEvent(new w.Event(e)); }, wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const L = T.VLIST(); let t = Date.now(); T.go('table'); console.log('render ms', Date.now() - t, 'rows', L.rows.length, 'phrases', L.rows.filter(x => x.t.phr).length);
  const all = () => { while (!$('#vmore').hidden) $('#vmore').click(); }, n = () => { all(); return $$('#vb tr').length; };
  ck($$('#vb tr').length === 120, 'first part'); ck(n() === L.rows.length, 'all rows');
  ck(L.rows.every(x => x.praet && x.pl && x.perf && x.en && x.cats.length && x.cats.every(c => L.cats.some(y => y.k === c)) && !/undefined|\bnull\b/.test([x.er, x.praet, x.pl, x.perf].join())), 'fields');
  ck(new Set(L.rows.map(x => x.inf)).size === L.rows.length, 'dups'); ck(L.rows.every(x => !x.part || x.perf.includes(x.part)), 'part');
  for (const i of ['machen', 'gehen', 'anrufen', 'sich freuen', 'sein', 'können', 'wehtun', 'regnen', 'krankschreiben', 'in Kraft treten']) { const x = L.rows.find(y => y.inf === i); console.log([x.inf, x.er, x.praet, x.pl, x.perf, x.en, x.cats, Object.keys(x.t).filter(k => x.t[k])].join(' | ')); }
  for (const [k, inf, no] of [['reg', 'machen', 'gehen'], ['irr', 'bringen', 'arbeiten'], ['sep', 'anrufen', 'verstehen'], ['refl', 'sich freuen', 'lesen'], ['sein', 'gehen', 'machen'], ['modal', 'müssen', 'machen'], ['phr', 'in Kraft treten', 'machen']]) { set('#vy', k); all(); const h = $$('#vb tr td:first-child b').map(x => x.textContent); ck(h.includes(inf) && !h.includes(no), 'type ' + k); console.log(k, h.length); }
  set('#vy', ''); for (const c of L.cats) { set('#vc', c.k); ck(n() === L.rows.filter(x => x.cats.includes(c.k)).length && n() > 40, 'cat ' + c.k); }
  set('#vc', 'essen'); set('#vv', 'A1'); console.log('A1 essen:', $$('#vb tr td:first-child b').map(x => x.textContent).join(', '));
  $('#vp').click(); ck($('.quiz'), 'practice'); const q = T.SES().qs; ck(q.length > 0, 'qs');
  T.go('table'); ck($('#vc').value === 'essen', 'filter kept'); $('#vr').click(); ck(n() === L.rows.length, 'reset');
  set('#vq', 'gegangen', 'input'); await wait(250); ck(n() > 3 && n() < 60, 'search ' + n()); set('#vq', 'to do', 'input'); await wait(250); ck(/tun/.test($('#vb').textContent), 'search en');
  $('#vh').click(); ck($$('.vf.hid').length > 0, 'hide'); const h = $('.vf.hid'); h.click(); ck(!h.classList.contains('hid'), 'reveal');
  $('#vr').click(); all(); $$('.vlk').find(x => x.dataset.v === 'gehen').click(); ck(/ging/.test($('#vt').textContent) && $$('#vt table').length > 5, 'tables'); $('#vtL').click(); ck($('#vb'), 'tab back'); $('#vtT').click(); ck($('#vchips .chip'), 'tab tables');
  console.log("irr -t:", L.rows.filter(x=>x.t.irr&&/t$/.test(x.part)).map(x=>x.inf).join(" ")); console.log("reg odd:", L.rows.filter(x=>x.t.reg&&!/te( |$)/.test(x.praet)).map(x=>x.inf).join(" "));
  // every verb still conjugates in every tense
  for (const v of T.G.ALLVERBS) for (const t of T.G.tensesFor(v)) { const f = T.G.conjugate(v, t).forms.filter(Boolean); if (!f.length || /undefined|\bnull\b/.test(f.join())) ck(0, 'conj ' + v.inf + t); }
  T.go('stats'); console.log(errs.length ? errs.slice(0, 5) : 'no runtime errors', '| failures:', bad); process.exit(bad || errs.length ? 1 : 0);
})();
