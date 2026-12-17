// Back button: every page must lead back, level by level, to the page it was opened from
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
  if (m[1].endsWith('js/app.js')) { const k = c.lastIndexOf('})();'); c = c.slice(0, k) + ';window.T={MODULES,NAV,go,home,goBack,S,SES:()=>SES};' + c.slice(k); } w.eval(c); }
const T = w.T, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0; const ck = (c, m) => { if (!c) { bad++; if (bad < 40) console.log('FAIL', m); } };
const solve = () => { for (let i = 0, N = T.SES().qs.length; i < N; i++) { const q = T.SES().qs[T.SES().i]; if (q.kind === 'mc') $$('.mco')[q.options.indexOf(q.answer)].click(); else { $('#inp').value = q.accept[0]; $('#go').click(); } ck(q.ok === true, 'solve ' + q.key + ' ' + q.accept); $('#go').click(); } };
w.confirm = () => true;
const txt = () => $('#app').textContent.replace(/\d+/g, '').replace(/\s+/g, ' ').slice(0, 60), back = () => $('#backBtn').click();
const tile = t => { const b = $$('.opt, .tile').find(x => x.querySelector('b').textContent.includes(t)); if (!b) throw Error('no tile ' + t); b.click(); };
(async () => {
  T.S.autoplay = false; T.S.levels = ['A1', 'A2', 'B1', 'B2'];
  T.home(); ck($('#backBtn').hidden && !T.NAV.stack.length, 'home has no back button');
  // every module and every tile inside it: back to the menu, then home
  let pages = 0;
  for (const m of T.MODULES) {
    T.home(); T.go(m.id); ck(!$('#backBtn').hidden && T.NAV.stack.length === 1, 'back button in ' + m.id + ' ' + T.NAV.stack.length);
    const a = txt(), n = $$('.opt').length;
    for (let i = 0; i < n; i++) {
      const o = $$('.opt')[i]; if (!o) { ck(false, `tile ${i} of ${n} gone in ${m.id}: ${txt()}`); break; } const name = m.id + ' > ' + o.textContent.slice(0, 30); o.click(); pages++;
      if (T.NAV.stack.length === 1) { if (txt() !== a) ck(false, 'page not told apart: ' + name); continue; }
      ck(T.NAV.stack.length === 2, 'depth ' + name + ' ' + T.NAV.stack.length);
      const a2 = txt(), n2 = $('#tm') ? 0 : $$('.opt').length; // menus inside menus
      for (let j = 0; j < n2; j++) { const o2 = $$('.opt')[j]; if (!o2) break; const nm = name + ' > ' + o2.textContent.slice(0, 30); o2.click(); pages++; if (T.NAV.stack.length === 2) { if (txt() !== a2) ck(false, 'page not told apart: ' + nm); continue; } ck(T.NAV.stack.length === 3, 'depth ' + nm + ' ' + T.NAV.stack.length); back(); ck(txt() === a2, 'back from ' + nm); }
      back(); ck(txt() === a && T.NAV.stack.length === 1, 'back from ' + name);
    }
    back(); ck($('#lvChips') && $('#backBtn').hidden, 'home from ' + m.id);
  }
  // four levels: home > trainer > group > learning cards, and the pages still work after coming back
  tile('Unregelmäßige'); tile('i – a – u'); const g = txt(); $('#il').click(); ck($('#lc') && T.NAV.stack.length === 3, 'cards');
  back(); ck(txt() === g, 'group again'); $('#iq').click(); ck($('.quiz') && T.NAV.stack.length === 3, 'quiz after back');
  back(); back(); ck(/Unregelmäßige Verben/.test(txt()), 'trainer menu'); tile('Heute'); ck(T.NAV.stack.length === 2, 'menu works again'); T.home(); ck(!T.NAV.stack.length, 'home empties the way back');
  // verb list keeps its filter and rows
  T.go('table'); $('#vy').value = 'irr'; $('#vy').onchange({ target: $('#vy') }); const rows = $$('#vb tr').length; $('.vlk').click(); ck(T.NAV.stack.length === 2, 'verb table'); back(); ck($('#vy').value === 'irr' && $$('#vb tr').length === rows, 'filter kept');
  // the page's own back button and the one in the top bar agree
  T.home(); T.go('irr'); tile('e – a – o'); $$('#app button').find(b => b.textContent === '← Zurück').click(); ck(T.NAV.stack.length === 1, 'own back button');
  // a finished quiz is not shown again
  tile('haben oder sein'); for (let i = 0, n = T.SES().qs.length; i < n; i++) { const q = T.SES().qs[T.SES().i]; $$('.mco')[q.options.indexOf(q.answer)].click(); $('#go').click(); }
  ck(/Ergebnis/.test(txt()), 'result'); back(); ck(/Unregelmäßige Verben/.test(txt()), 'result > menu');
  // back button of the browser or phone
  await wait(400); T.home(); await wait(400); T.go('irr'); tile('e – a – o'); w.history.back(); await wait(100); ck(T.NAV.stack.length === 1 && /Unregelmäßige Verben/.test(txt()), 'browser back 1 ' + T.NAV.stack.length);
  w.history.back(); await wait(100); ck($('#lvChips') && !T.NAV.stack.length, 'browser back 2 ' + T.NAV.stack.length + JSON.stringify(w.history.state) + txt());
  T.go('irr'); tile('e – a – o'); back(); await wait(400); w.history.back(); await wait(100); ck($('#lvChips') && !T.NAV.stack.length, 'app back, then browser back');
  // a running exam asks first
  T.go('exam'); const st1 = $$('#app button').find(b => /start|A1|A2/i.test(b.textContent)); st1.click(); ck($('#tm'), 'exam runs');
  if ($('#tm')) { let asked = 0; w.confirm = () => { asked++; return false; }; back(); ck(asked === 1 && $('#tm'), 'exam stays'); w.history.back(); await wait(100); ck(asked === 2 && $('#tm'), 'exam stays (browser)'); w.confirm = () => true; back(); ck(!$('#tm') && T.NAV.stack.length === 1, 'exam left'); }
  console.log('pages opened from menus:', pages); console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no runtime errors', '| failures:', bad); process.exit(bad || errs.length ? 1 : 0);
})().catch(e => { console.log('FAIL', e.stack); process.exit(1); });
