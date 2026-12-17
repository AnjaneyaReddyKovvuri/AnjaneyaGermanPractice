// Home screen groups, trainer for irregular verbs, example sentences, live phone calls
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
  if (m[1].endsWith('js/app.js')) { const k = c.lastIndexOf('})();'); c = c.slice(0, k) + ';window.T={IRR,irrQ,irrNext,irrStart,irrMenu,irrDue,LIVE,liveMatch,liveCall,VLIST,MODULES,MODULE_GROUPS,go,home,G,S,P,store,qBuilders,DUE_RX,SES:()=>SES};' + c.slice(k); } w.eval(c); }
const T = w.T, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0; const ck = (c, m) => { if (!c) { bad++; if (bad < 40) console.log('FAIL', m); } };
const solve = () => { for (let i = 0, N = T.SES().qs.length; i < N; i++) { const q = T.SES().qs[T.SES().i]; if (q.kind === 'mc') $$('.mco')[q.options.indexOf(q.answer)].click(); else { $('#inp').value = q.accept[0]; $('#go').click(); } ck(q.ok === true, 'solve ' + q.key + ' ' + q.accept); $('#go').click(); } };
(async () => {
  T.S.autoplay = false; T.S.levels = ['A1', 'A2', 'B1'];
  // home: every module once, then the most used ones on top
  T.home(); ck($$('.tile').length === T.MODULES.length && new Set(T.MODULES.map(m => m.id)).size === T.MODULES.length, 'tiles');
  for (const m of T.MODULES) { T.home(); $(`.tile[data-m="${m.id}"]`).click(); ck($('#app').textContent.length > 40, 'open ' + m.id); }
  T.home(); ck($$('.tile').length === T.MODULES.length + 4 && /Oft benutzt/.test($('#app').textContent), 'top tiles');
  // trainer
  const I = T.IRR(), B = T.qBuilders(), cats = new Set(w.VERB_CATS_RAW.split('\n').filter(l => l[0] !== '#').join(' ').split(/\s+/));
  const raw = w.IRR_RAW.split('\n').filter(l => l && l[0] !== '#').length; ck(I.items.length === raw && new Set(I.items.map(x => x.id)).size === raw, 'irr parsed ' + I.items.length + '/' + raw);
  for (const x of I.items) {
    const a = x.pr.match(/\[(.+?)\]/)[1], b = x.pe.match(/\[(.+?)\]/)[1], fm = T.G.conjugate(x.v, 'praet').forms.map(f => f && f.split(' ')[0]).concat(x.praet);
    ck(fm.includes(a), 'Präteritum ' + x.w + ' ' + a); ck(x.part === b, 'Partizip ' + x.w + ' ' + b); ck(/\b(ist|bin|bist|sind)\b/i.test(x.pe) === (x.aux === 'sein') || /wurde/.test(x.pe), 'aux ' + x.w); ck(B[x.id] && T.DUE_RX.test(x.id) && cats.has(x.w), 'integration ' + x.w);
    for (const k of ['mcP', 'mcF', 'hear', 'aux', 'gapP', 'gapF', 'forms']) for (let i = 0; i < 4; i++) { const q = T.irrQ(x, k);
      if (q.kind === 'mc') ck(q.options.includes(q.answer) && new Set(q.options).size === q.options.length && q.options.length >= (k === 'aux' ? 2 : 4), k + ' ' + x.w + ' ' + q.options);
      else if (q.checkFn) { ck(q.checkFn(q.accept[0]) && q.checkFn(`${x.praet} ${x.part}`) && q.checkFn(`${x.praet}, ${x.perf}`) && !q.checkFn(x.praet), 'forms ' + x.w); } }
  }
  console.log(I.items.length, 'verbs in', I.groups.length, 'groups; e.g.', ['trinken', 'anrufen', 'denken', 'essen'].map(v => T.irrQ(I.items.find(x => x.w === v), 'mcP').options.join('/') + ' ; ' + T.irrQ(I.items.find(x => x.w === v), 'mcF').options.join('/')).join(' | '));
  // a day: 6 new verbs, test, wrong one comes back, then done
  Object.keys(T.P).forEach(k => delete T.P[k]); T.irrMenu(); ck(/6 neue/.test($('#app').textContent), 'menu count'); T.irrStart(); ck(/1 \/ 6/.test($('#app').textContent), 'learn');
  for (let i = 0; i < 6; i++) $('#ln').click(); $('#lt').click(); ck(T.SES().qs.length === 6, 'test 6');
  const q0 = T.SES().qs[0], bw = q0.options.findIndex(o => o !== q0.answer); $$('.mco')[bw].click(); $('#go').click(); for (let i = 1; i < 6; i++) { const q = T.SES().qs[T.SES().i]; $$('.mco')[q.options.indexOf(q.answer)].click(); $('#go').click(); }
  ck(T.irrNext().length === 0 && T.irrDue().length === 1 && T.irrDue()[0].id === q0.key, 'wrong one is due'); T.irrStart(); ck(T.SES().qs.length === 1, 'repeat'); solve(); ck(T.irrDue().length === 0, 'done for today');
  T.irrMenu(); for (const t of ['Alle drei', 'Sätze erg', 'haben oder']) { T.irrMenu(); $$('.opt').find(x => x.textContent.includes(t)).click(); solve(); }
  for (const g of I.groups) { T.irrMenu(); $$('.opt').find(x => x.querySelector('b').textContent === g.name).click(); ck($$('tbody tr').length === g.items.length, 'group ' + g.key); $('#iq').click(); ck($('.quiz'), 'group quiz'); }
  // example sentences
  const L = T.VLIST(), no = L.rows.filter(x => !x.ex); ck(!no.length, 'no example: ' + no.map(x => x.inf).slice(0, 20)); T.go('table'); ck($$('.vex').length === 120, 'examples shown'); $('#ve').click(); ck(!$('.vex'), 'examples off');
  // live calls: the example answers lead through every call
  for (const c of T.LIVE()) {
    ck(/^[mw]$/.test(c.sp[0].g) && T.G.LEVELS.includes(c.level) && c.role, 'live head ' + c.title);
    c.steps.forEach(s => { if (s.t === 'U') { ck(s.opts.length && s.opts.every(o => o.de && o.en), 'live opts ' + s.task); ck(s.opts.some(o => T.liveMatch(s.ex, o)), 'live example ' + s.ex); ck(s.miss || s.opts.some(o => o.any), 'live miss ' + s.task); s.opts.forEach(o => ck(!o.go || o.go in c.label, 'label ' + o.go)); } else ck(s.de && s.en, 'live line'); });
    T.liveCall(c); $('#lgo').click(); let n = 0; while (!$('#lag') && n++ < 400) { await wait(5); if ($('#lin')) { const t = $('#turn p').textContent.replace(/^Du bist dran: /, ''), s = c.steps.find(x => x.task === t); $('#lin').value = s.ex; $('#lsend').click(); } }
    ck($('#lag') && !/🔶/.test($('#turn').textContent), 'live run ' + c.title);
  }
  const M = (t, k) => T.liveMatch(t, { alts: k.split('/').map(a => a.split('&').map(x => x.trim())) });
  for (const [t, k, e] of [['Ja gern', 'ja', 1], ['eine Jacke', 'ja', 0], ['4729', '4729', 1], ['4 7 2 9', '4729', 1], ['vier sieben zwei neun', '4729', 1], ['siebenundvierzig neunundzwanzig', '4729', 1], ['Ich habe Zahnschmerzen', 'schmerz', 1], ['um 10:20 Uhr', '10', 1], ['um zehn Uhr', '10', 1], ['Montag um neun', 'montag & 9', 1], ['am Montag', 'montag & 9', 0]]) ck(M(t, k) === !!e, 'match ' + t);
  // a misunderstanding: the other side asks again, after the second time an example appears
  const c = T.LIVE()[0]; T.liveCall(c); $('#lgo').click(); await wait(60); const say = async t => { $('#lin').value = t; $('#lsend').click(); await wait(60); };
  await say('blabla'); ck(said.includes(c.steps[1].miss.de), 'asks again'); await say('blabla'); ck(/Zum Beispiel/.test($('#lex').textContent), 'tip'); await say('Wie bitte?'); ck($('#lin'), 'repeat keeps the turn'); await say(c.steps[1].ex); ck($('#turn p').textContent.includes(c.steps[2].task), 'goes on');
  $('#lskip').click(); await wait(60); ck($('#lin'), 'skip'); $('#b').click(); ck(/Telefonate/.test($('#app').textContent), 'back');
  console.log(errs.length ? errs.slice(0, 5) : 'no runtime errors', '| failures:', bad); process.exit(bad || errs.length ? 1 : 0);
})();
