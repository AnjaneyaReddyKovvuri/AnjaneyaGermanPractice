const fs = require('fs'), path = require('path'), { JSDOM, VirtualConsole } = require('jsdom');
const R = require('path').join(__dirname, '..'), errs = [], vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) errs.push(String(e.detail && e.detail.stack || e.message)); });
const html = fs.readFileSync(R + '/index.html', 'utf8');
const dom = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window; w.scrollTo = () => {}; w.speechSynthesis = { getVoices: () => [], speak() {}, cancel() {}, pause() {}, resume() {} }; w.SpeechSynthesisUtterance = function (t) { this.text = t; };
for (const m of html.matchAll(/<script src="([^"]+)"/g)) {
  let c = fs.readFileSync(path.join(R, m[1]), 'utf8');
  if (m[1].endsWith('js/app.js')) { const k = c.lastIndexOf('})();'); c = c.slice(0, k) + ';window.T={wordDiff,CO,CO_KEYS,coll,coQ,qBuilders,dictSearch,dictEntryHtml,go,coverageRows,P,DUE_RX,norm,home,SES:()=>SES,G,MODULES};' + c.slice(k); }
  w.eval(c);
}
const T = w.T, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
let bad = 0; const seen = new Set(), ck = (c, m) => { if (!c) { bad++; if (!seen.has(m)) { seen.add(m); console.log('FAIL', m); } } };
const RAW = { nvv: ['NVV_RAW'], rede: ['REDE_RAW'], verw: ['VERW_RAW', 'FALSE_RAW'], part: ['PART_RAW'], wb: ['WB_RAW', 'KOMP_RAW'], aus: ['AUS_RAW', 'AKZ_RAW', 'LAUT_RAW'] };
const b = T.qBuilders();
for (const k of T.CO_KEYS) {
  const A = T.coll(k), C = T.CO[k], n = RAW[k].flatMap(r => w[r].join('\n').split('\n')).filter(l => l.trim() && !l.startsWith('#')).length;
  ck(n === A.items.length, k + ' parsed ' + A.items.length + '/' + n);
  const ids = new Set(), lv = {};
  for (const p of A.items) {
    ck(!ids.has(p.id), 'dup ' + p.id); ids.add(p.id); lv[p.level] = (lv[p.level] || 0) + 1;
    ck(T.G.LEVELS.includes(p.level), 'level ' + p.id + p.level); ck(p.en && p.de, 'empty ' + p.id);
    if (k !== 'aus') ck(p.ans, 'no answer ' + p.id);
    p.wrong = p.wrong || []; if (p.wrong.length) ck(new Set([p.ans, ...p.wrong].map(T.norm)).size === p.wrong.length + 1 || k === 'wb', 'opts ' + p.id);
    ck(!p.wrong.some(x => (p.accept || []).map(T.norm).includes(T.norm(x))), 'alt wrong ' + p.id);
    ck(b[p.id] && b[p.id]() && T.DUE_RX.test(p.id), 'review ' + p.id);
    const info = C.info(p); ck(!/undefined|null|NaN/.test(info), 'info ' + p.id);
    for (const m of Object.keys(C.modes)) {
      if (C.modes[m].can && !C.modes[m].can(p)) continue;
      for (let i = 0; i < 60; i++) {
        const q = T.coQ(k, p, m), o = q.options;
        if (q.kind === 'mc') ck(o.includes(q.answer) && new Set(o).size === o.length && o.length >= Math.min(4, 2 + (['verb', 'simple', 'meaning', 'say', 'sit', 'ff', 'trap', 'eff'].includes(m) ? 2 : 0)) && !o.some(x => !x || /undefined/.test(x)), k + '.' + m + ' ' + p.id + ' ' + o);
        if (q.kind === 'type') ck(q.accept.length && q.accept[0], 'accept ' + p.id);
        if (q.kind === 'dict' || q.kind === 'speak') ck(q.target, 'target ' + p.id);
        ck(!/undefined|null/.test((q.prompt || '') + q.head + q.sum), 'undef ' + k + m + p.id);
        if (m === 'gap' || (m === 'type' && k !== 'aus')) ck(q.prompt.includes('class="gap"'), 'gap ' + p.id);
      }
    }
    T.coQ(k, p, 'mixed');
  }
  console.log(k, A.items.length, A.groups.length, JSON.stringify(lv));
  T.go(k); $('#coLv [data-l="all"]').click();
  const opts = $$('.opt').length;
  for (let x = 5 - 2; x < opts - 1; x++) {
    T.go(k); const o = $$('.opt')[x], t = o.textContent; o.click(); ck($('.quiz'), 'start ' + k + t); if (!$('.quiz')) continue;
    for (let i = 0, N = T.SES().qs.length; i < N; i++) {
      const q = T.SES().qs[T.SES().i];
      if (q.kind === 'mc') $$('.mco')[q.options.indexOf(q.answer)].click(); else if (q.kind === 'speak') { q.heard = q.target; $('#go').click(); } else { $('#inp').value = q.target || q.accept[q.accept.length - 1]; $('#go').click(); }
      ck(q.ok === true, k + ' not ok ' + q.kind + q.key); $('#go').click();
    }
    ck(/100%/.test($('h2').textContent), 'sum ' + k + t);
  }
  T.go(k); $$('.opt')[0].click(); ck(!/undefined/.test($('#app').innerHTML) && $('#lrn'), 'rules ' + k); $('#lrn').click(); ck($('#lc'), 'learn ' + k);
  for (let i = 0; $('#ln') && i < 40; i++) $('#ln').click(); ck($('#lt'), 'learn end ' + k); $('#lt').click(); ck($('.quiz'), 'ltest ' + k);
  T.go(k); $$('.opt')[2].click(); ck($$('.card.inner').length === A.items.length, 'list ' + k);
  T.go(k); const g = $('#coG'); g.value = A.groups[1].name; g.dispatchEvent(new w.Event('change')); $$('.opt')[2].click(); ck($$('.card.inner').length === A.groups[1].items.length, 'filter ' + k);
}
for (const q of ['entscheidung', 'bekommen', 'doch', 'kennen', 'zur Verfügung stehen', 'apologise']) { const r = T.dictSearch(q); console.log(q, '->', r.slice(0, 4).map(x => x.e.t + ':' + x.e.de).join(' | ')); r.forEach(x => ck(!/undefined/.test(T.dictEntryHtml(x.e)), 'dict ' + x.e.de)); }
console.log(T.coll('aus').items.filter(p => p.t === 'akz').map(p => p.syl.map((x, i) => i === p.st ? x.toUpperCase() : x).join('·')).join(' '));
console.log('nvv sample:', [0, 40, 60, 90].map(i => { const q = T.coQ('nvv', T.coll('nvv').items[i], 'verb'); return q.answer + '?' + q.options; }).join(' ; '));
ck(T.coverageRows().length >= 18, 'cov');
for (const [t, i, want] of [['Das gleiche Kleid – jede ihr eigenes.', 'das gleiche Kleid - jede ihr eigenes', true], ['Das gleiche Kleid – jede ihr eigenes.', 'Das gleiche Kleid jede ihr eigenes', true], ['Ich komme morgen.', 'Ich komme', false], ['Ich komme.', 'Ich komme heute', false]]) ck(T.wordDiff(t, i).perfect === want, 'diff ' + i);
for (const m of T.MODULES) if (!['ai'].includes(m.id)) T.go(m.id); T.home();
console.log(errs.length ? errs.slice(0, 3) : 'no runtime errors', '| failures:', bad); process.exit(bad || errs.length ? 1 : 0);
