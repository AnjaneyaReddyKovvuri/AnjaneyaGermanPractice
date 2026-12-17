const fs = require('fs'), path = require('path'), { JSDOM, VirtualConsole } = require('jsdom');
const R = require('path').join(__dirname, '..'), errs = [], vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) errs.push(String(e.detail && e.detail.stack || e.message)); });
const html = fs.readFileSync(R + '/index.html', 'utf8');
const dom = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ''), { url: 'http://localhost/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window; w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {};
const st = w.setTimeout.bind(w); w.setTimeout = (f, ms) => st(f, Math.min(ms || 0, 1));
const log = []; let cur = null, hold = false, onWord = 0;
const voice = (n, u) => ({ name: 'Microsoft ' + n + ' Online (Natural)', lang: 'de-DE', voiceURI: u });
const VOICES = [voice('Katja', 'k'), voice('Conrad', 'c'), voice('Amala', 'a')];
w.speechSynthesis = {
  getVoices: () => VOICES, pause() {}, resume() {},
  cancel() { const u = cur; cur = null; if (u && u.onend) setImmediate(() => u.onend({ type: 'end' })); },
  speak(u) {
    cur = u; log.push({ t: u.text, v: u.voice && u.voice.name }); if (hold) return;
    setImmediate(() => {
      if (cur !== u) return;
      if (u.onboundary) for (const m of u.text.matchAll(/\S+/g)) {
        u.onboundary({ name: 'word', charIndex: m.index });
        const x = w.document.querySelector('.tw.on');
        if (x && x.textContent === m[0]) onWord++; else errs.push('highlight ' + m[0] + ' vs ' + (x && x.textContent));
      }
      cur = null; if (u.onend) u.onend({ type: 'end' });
    });
  }
};
w.SpeechSynthesisUtterance = function (t) { this.text = t; };
for (const m of html.matchAll(/<script src="([^"]+)"/g)) {
  let c = fs.readFileSync(path.join(R, m[1]), 'utf8');
  if (m[1].endsWith('js/app.js')) { const k = c.lastIndexOf('})();'); c = c.slice(0, k) + ';window.T={TEL,LIVE,TS,telCall,telVoices,telNoteOk,telGapQ,telReplyQ,telReplyOk,telPhraseQ,telDrillQ,T_KINDS,telMenu,qBuilders,go,home,SES:()=>SES,S,G,DUE_RX};' + c.slice(k); }
  w.eval(c);
}
const T = w.T, d = w.document, $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
let bad = 0; const ck = (c, m) => { if (!c) { bad++; if (bad < 30) console.log('FAIL', m); } }, wait = ms => new Promise(r => setTimeout(r, ms));
const change = (s, v) => { $(s).value = v; $(s).dispatchEvent(new w.Event('change')); };
(async () => {
  const X = T.TEL(), b = T.qBuilders(), lv = {}; T.S.autoplay = false;
  for (const c of X.calls) {
    lv[c.level] = (lv[c.level] || 0) + 1;
    ck(c.sp.length === 2 && c.sp.every(s => /^[mw]$/.test(s.g)) && T.G.LEVELS.includes(c.level), 'head ' + c.title);
    ck(c.lines.length >= 8 && c.lines.every(l => l.en && l.text && !/[\[\]|]/.test(l.text)), 'lines ' + c.title);
    ck(c.qs.length >= 2 && c.qs.every(q => q.length === 4 && new Set(q).size === 4), 'qs ' + c.title);
    ck(c.notes.length && c.notes.every(n => n.ok.every(a => a && T.telNoteOk(a, [a]))), 'notes ' + c.title);
    const v = T.telVoices(c); ck(v[0].voice !== v[1].voice, 'voices ' + c.title);
    const allM = c.sp.every(x => x.g === 'm');
    c.sp.forEach((s, i) => { if (!allM || i === 0) ck((s.g === 'm') === /Conrad/.test(v[i].voice.name), 'gender ' + c.title + s.n); });
    for (const l of c.lines) {
      const k = `tl:${c.title}:${l.i}`; ck(b[k] && b[k]() && T.DUE_RX.test(k), 'builder ' + k);
      if (l.keys.length) for (let i = 0; i < 3; i++) { const q = T.telGapQ(l); ck(q.checkFn(q.accept[0]) === true && q.prompt.includes('gap') && !q.checkFn('blabla'), 'gap ' + l.text); }
      if (T.telReplyOk(l)) { const q = T.telReplyQ(l); ck(q.options.length === 4 && q.options.includes(q.answer), 'reply ' + l.text); }
    }
  }
  ck(X.phrases.every(p => p.en && p.level && T.telPhraseQ(p).options.length === 4), 'phrases');
  console.log(X.calls.length, 'calls', X.calls.reduce((a, c) => a + c.lines.length, 0), 'lines', X.phrases.length, 'phrases', JSON.stringify(lv));
  for (const [v, a, e] of [['elf', ['11 Uhr'], 1], ['11:00', ['11', '11:00'], 1], ['16.05 Uhr', ['16:05'], 1], ['0160 98 76 54', ['0160987654'], 1], ['2026/118', ['2026-118'], 1], ['2026', ['2026-118'], 0], ['halb elf', ['10:30', 'halb elf'], 1], ['12', ['11'], 0], ['', ['x'], 0]]) ck(T.telNoteOk(v, a) === !!e, 'note ' + v);
  for (const k of T.T_KINDS) {
    for (let i = 0; i < 400; i++) {
      const q = T.telDrillQ(k);
      if (q.kind === 'mc') ck(q.options.includes(q.answer) && q.options.length >= 3, 'drill ' + q.options);
      else ck(q.checkFn ? q.checkFn(q.accept[0]) === true : true, 'drill ' + k + ' ' + q.accept + ' ' + q.play);
      ck(!/undefined|NaN/.test(q.play + (q.accept || q.options)), 'undef ' + q.play);
    }
    const s = T.telDrillQ(k); console.log(k, '|', s.play, '=>', (s.accept || [s.answer])[0], '|', T.telDrillQ(k).play);
  }
  // the player: whole call, live text, word highlight
  T.go('tel'); $('#tLv [data-l="all"]').click(); ck($$('.opt').length === X.calls.length + T.LIVE().length + w.MAILBOX_RAW.split('\n').filter(l => l[0] === '#').length + 16, 'menu ' + $$('.opt').length);
  const c = X.calls[0]; T.telCall(c); log.length = 0;
  ck($$('#dlg .dl').length === c.lines.length && $$('#dlg .tde').every((x, i) => x.textContent === c.lines[i].text), 'text shown');
  $('#tpl').click(); await wait(600);
  ck(log.length === c.lines.length && log.every((x, i) => x.t === c.lines[i].text), 'played ' + log.length); ck(onWord > 50, 'words marked ' + onWord); ck(/Abspielen/.test($('#tpl').textContent), 'reset');
  console.log('words highlighted:', onWord);
  // repeats, jump, pause, resume, leaving
  log.length = 0; change('#tRep', '2'); $$('#dlg .dl')[c.lines.length - 2].click(); await wait(300); ck(log.length === 4 && log[0].t === log[1].t, 'repeat ' + log.length);
  hold = true; log.length = 0; $('#tpl').click(); await wait(50); ck(/Pause/.test($('#tpl').textContent) && log.length === 1, 'running');
  $('#tnext').click(); await wait(50); ck(log.length === 2 && log[1].t === c.lines[1].text, 'next');
  $('#tpl').click(); await wait(80); ck(log.length === 2 && /Weiter/.test($('#tpl').textContent), 'paused ' + log.length);
  d.body.dispatchEvent(new w.KeyboardEvent('keydown', { key: ' ', bubbles: true })); await wait(50); ck(log.length === 3 && log[2].t === c.lines[1].text, 'space resumes');
  T.home(); await wait(80); hold = false; ck(log.length === 3, 'leaving stops');
  for (const m of ['deen', 'live', 'gap', 'hide', 'de']) { T.telCall(c); change('#tTxt', m); ck($('#dlg').classList.contains('t-' + m), 'mode ' + m); }
  T.TS.rep = 1;
  $$('.tn').forEach((x, i) => x.value = c.notes[i].ok[0]); $('#tchk').click(); ck($$('.tn.right').length === c.notes.length, 'notes ui');
  $$('.tq').forEach((q, i) => [...q.querySelectorAll('.mco')].find(o => o.textContent === c.qs[i][1]).click()); ck(/3 \/ 3/.test($('#tres').textContent), 'questions');
  for (const id of ['#tgap', '#tdic']) { T.telCall(c); $(id).click(); ck($('.quiz'), id); }
  T.telCall(c); $('#tel .rp').click(); ck($('#rp'), 'role'); $('#b').click(); ck($('#tel'), 'role back');
  const l = X.calls.slice(0, 3); await wait(50); log.length = 0; T.telCall(l[0], l); await wait(1500); ck(log.length === l.reduce((a, x) => a + x.lines.length, 0), 'playlist ' + log.length);
  for (const t of ['Wichtige Wörter', 'Welche Antwort', 'Typische Telefon-Sätze', 'Alles gemischt', 'Namen buch', 'Telefonnummern', 'Termine', 'Kundennummern']) {
    T.telMenu(); $$('.opt').find(x => x.querySelector('b').textContent.includes(t) && !/lvbadge/.test(x.innerHTML)).click(); ck($('.quiz'), 'start ' + t);
    for (let i = 0, N = T.SES().qs.length; i < N; i++) {
      const q = T.SES().qs[T.SES().i];
      if (q.kind === 'mc') $$('.mco')[q.options.indexOf(q.answer)].click(); else { $('#inp').value = q.accept[0]; $('#go').click(); }
      ck(q.ok === true, t + ' ' + q.accept); $('#go').click();
    }
  }
  T.telMenu(); $$('.opt').find(x => x.textContent.includes('Liste')).click(); ck(/Kaufmann/.test($('#app').textContent), 'list');
  console.log(errs.length ? errs.slice(0, 5) : 'no runtime errors', '| failures:', bad); process.exit(bad || errs.length ? 1 : 0);
})();
