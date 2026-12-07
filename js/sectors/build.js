// Builds window.IT (all job sectors merged) from window.SECTOR_DEFS.
// Each sector file pushes { key, name, TOPICS, VOCAB, PHRASES, TALKS, DIALOGS }; topic keys must be unique across sectors.
(function () {
const L = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const ART = { m: 'der', f: 'die', n: 'das' };
const TOPICS = {}, TOPIC_SECTOR = {}, SECTORS = [];
const vocab = [], phrases = [], talks = [], dialogs = [];
(window.SECTOR_DEFS || []).forEach(def => {
  SECTORS.push({ key: def.key, name: def.name, topics: Object.keys(def.TOPICS) });
  Object.entries(def.TOPICS).forEach(([k, v]) => { TOPICS[k] = v; TOPIC_SECTOR[k] = def.key; });
  L(def.VOCAB).forEach(l => {
    const f = l.split('|'); const topic = f[0], pos = f[1]; let it;
    if (pos === 'n') { const [, , word, g, pl, en, ex, exEn] = f; it = { word, gender: g, plural: pl === '-' ? null : pl, en, ex, exEn, de: ART[g] + ' ' + word }; }
    else { const [, , word, en, ex, exEn] = f; it = { word, en, ex, exEn, de: word }; }
    if (!it.ex) return;
    Object.assign(it, { pos, topic, sector: def.key, level: 'IT', id: 'it:' + topic + ':' + it.word });
    const m = it.ex.match(/\[([^\]]+)\]/); it.blank = m ? m[1] : it.word; it.exPlain = it.ex.replace(/[\[\]]/g, '');
    vocab.push(it);
  });
  L(def.PHRASES).forEach(l => { const [topic, de, en] = l.split('|'); if (en) phrases.push({ topic, sector: def.key, de, en, id: 'itp:' + de.slice(0, 40) }); });
  L(def.TALKS).forEach(l => { const [topic, who, says, hint, model] = l.split('|'); if (model) talks.push({ topic, sector: def.key, who, says, hint, model, id: 'itt:' + says.slice(0, 40) }); });
  (def.DIALOGS || []).forEach(d => {
    const lines = L(d.lines).map(x => { const i = x.indexOf(':'); return { who: x.slice(0, i).trim(), text: x.slice(i + 1).trim() }; });
    const speakers = [...new Set(lines.map(x => x.who))];
    dialogs.push(Object.assign({}, d, { lines, speakers, sector: def.key, id: 'itd:' + d.title }));
  });
});
window.IT = { TOPICS, TOPIC_SECTOR, SECTORS, vocab, phrases, talks, dialogs };
})();
