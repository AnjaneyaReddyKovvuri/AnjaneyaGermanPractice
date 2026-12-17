# German Trainer (A1 → C2)

A browser-based German practice tool focused on **listening**, with audio for every German text.

## Start
- **Easiest:** double-click `index.html` (open it in **Microsoft Edge** or Chrome).
  From WSL: open `\\wsl$\<distro>\home/anjaneya/tools/AnjaneyaGermanPractice\index.html` in Windows Explorer.
- **For the microphone exercise (Nachsprechen):** browsers only allow the mic on http(s), so run
  `python3 -m http.server 8000` in this folder and open http://localhost:8000

## Best audio
Uses the browser's text-to-speech. **Microsoft Edge** has very natural neural German voices
(Katja, Conrad, Amala, Killian, Seraphina …). Turn on "Stimmen abwechseln" to hear several speakers.
If no German voice is listed: Windows Settings → Time & Language → Language → add German (with speech).

**Levels A1–C2.** A1/A2 add 428 basic words (`js/vocab/a1_*.js`, `a2_*.js`), basic verbs in the conjugation trainer
(sein, haben, heißen, wohnen …), A1/A2 prepositions and conjunctions, and four A1/A2 listening texts.

**Daily use:** the 📅 *Heute* card on the home screen starts a daily plan (due reviews + new words + short grammar),
with a daily goal and a streak. 📰 *Lesen*: graded texts A1–C2 – tap any word for its dictionary entry, then answer
questions (`js/data_reading.js`). 📘 *Grammatik-Kurs A1–C2*: 73 lessons (`js/grammar/kurs_a1.js` … `kurs_c2.js`), each with
📖 *Lernen* (explanation in simple German + English summary, tables, examples with audio), 🎯 *Üben* (~15 exercises
with instant feedback and a "why": multiple choice, type the form, word order, rewrite the sentence, pick the correct
sentence) and 📝 *Test* (10 exercises, results only at the end, pass ≥ 80 %). Per level: 🎲 mixed practice and a
🏁 *Abschlusstest* (pass ≥ 70 % → 🏅). Wrong answers also go to *Fehler wiederholen*. The 17 short rule cards
(`js/data_rules.js`) are still there under "📋 Regelkarten"; after an answer in a grammar drill, "📘 Regel" opens the
matching card. Exercise line format: see the comment above `GK` in `js/app.js`. 💾 *Sicherung*: download/share a backup file, restore by merging
(newer state per item wins) or replacing.

**Check your level:** 🧭 *Einstufungstest* – adaptive placement test (blocks of 5 per level, ≥4/5 moves up) that
sets your levels. 📝 *Prüfungssimulation* – timed mock exam per level (reading, listening max. 2×, grammar,
vocabulary; pass ≥60 %; results history). Noun cards show **gender tips** from the ending (*-ung → die*,
exceptions flagged). **⚑** in every task and dictionary entry reports a mistake; the list (settings → Gemeldete
Fehler) can be copied or downloaded.

**Every verb conjugated:** all ~2,100 verbs of the vocabulary have full tables (13 tenses). 178 core verbs are
hand-checked (`VERBS_RAW`); the other ~1,930 are conjugated by rules in `js/engine.js` (separable/inseparable
prefixes, -ieren, strong cores from `VERBS_RAW` + `js/data_strong.js`, haben/sein lists, dative reflexives) and marked
"automatisch" with a ⚑ report link. Dictionary → "Alle Zeitformen", Verbtabellen search, and the Konjugation trainer
("Alle Verben aus dem Wortschatz") use them; inflected forms like *wies nach* or *abgewogen* are found in the dictionary.

**🤖 KI-Tutor (optional, needs internet + your own Anthropic API key):** write or speak freely and get a corrected
text, every mistake explained in simple German + English, a CEFR estimate and a more natural version. Exam-style
writing and speaking tasks A1–C2 (`js/data_tasks.js`), "check my own text", a history of the last 30 texts, and a
🤖 button after free answers in *Übersetzen* / *Eigene Sätze*. Set it up under settings → *KI-Feedback einrichten*
(key from console.anthropic.com → API Keys; model: Claude Opus 5.5 by default, or Sonnet 5.5 / Haiku 5.5 for lower cost).
The key is stored only in this browser (`gt_ai_key`, never in backup files); text is sent from your device straight
to the Anthropic API only when you press "Feedback holen". The rest of the app stays fully offline.

## Modules
**Silbenbögen** (settings → *Silbenbögen*, on by default): vocabulary words in learn cards, flashcards and the dictionary
get an arc under each syllable (Kühl‿schrank, Fens‿ter). Rule-based in `js/syllables.js`: compounds are split using the
app's own vocabulary as a lexicon, prefixes (ver-, er-, ab-, unter- …) are recognised, and inside a word only the last
consonant moves to the next syllable (school "Sprechsilben"). Rare loanwords may be split slightly differently.

**Wörterbuch** (dictionary): search box on the home screen – German or English, umlauts optional, inflected forms
(ging → gehen, Umzüge → Umzug). Each entry shows meaning, example, synonyms, conjugation, verb + preposition,
verb family, related idioms/word pairs, your progress, and a button to practise just that word.

Wortschatz (learn mode: browse new words with meaning, example, audio and conjugation, no grading – then test them; MC, gaps, articles, plurals, writing, dictation, flashcards; optional **Thema** filter – 15 themes such as Haushalt, Kochen, Gesundheit, Reisen, Einkaufen, Arbeit from `js/vocab/themen.js`, words of all levels; theme-based words in `js/vocab/thema_*.js`) · Hörtraining (dictation, listening
comprehension, gap dictation, numbers/prices/times/dates/phone numbers, listening texts, shadowing) ·
Konjugation (13 tenses/moods incl. Konjunktiv I/II and passive, typed and by ear) · Adjektivendungen ·
Präpositionen & Kasus (accusative, dative, two-way and genitive prepositions, also by meaning: time, place, direction, reason, means, purpose, source …; postposed and two-part prepositions, adjective/noun + preposition; rules, learn cards and tests; data in `js/prepositions/praep_1.js`) · Verben: Liste & Tabellen (every verb of the app with Präteritum, Perfekt and English; filter by 20 categories, regular/irregular/separable/reflexive/sein, level or search; example sentences; practise the filtered verbs; categories in `js/verbs_categories.js`) · Unregelmäßige Verben (daily trainer for the most common irregular verbs, grouped by sound pattern; data in `js/verbs_irregular.js`) · Telefonate (live calls: you speak or type, the other side reacts, `js/telefon/live.js`; calls in natural speech with fillers and self-corrections, `js/telefon/natuerlich.js`; phone calls A1–C1 with the text running along: current line and word highlighted, German / + English / appearing while spoken / gaps / hidden, speed, repeats, line noise; notes, questions, gap dictation, role play, continuous listening, endless drills for spelled names, phone numbers and appointments; data in `js/telefon/telefonate.js`) · Nomen-Verb-Verbindungen (eine Entscheidung treffen) · Redemittel (phrases by situation) · Verwechslungswörter & falsche Freunde · Modalpartikeln · Wortbildung (suffixes, prefixes, compounds) · Aussprache (minimal pairs, word stress, sounds) – these six share one engine (`CO` in `js/app.js`), data and line formats in `js/sammlung/*.js` · Verben mit Präpositionen · Konjunktionen & Satzbau · Schreiben · Fehler wiederholen
(spaced repetition) · Synonyme (same meaning, other words: register + nuance) · Wortpaare (Zwillingsformeln: nach und nach, Tür an Tür, klipp und klar … grouped by pattern) · Gegensätze (antonym pairs A1–C2: adjectives, verbs, nouns, adverbs, prepositions – pick, type, fill in the sentence, spot the synonym pair, words with several opposites) · Verstärker (intensifier + adjective: völlig erledigt, total begeistert, traumhaft schön, todmüde – which intensifier fits which word, register, what does not fit) · Wortliste · Verbtabellen · Fortschritt & Niveau-Check (% covered per word type and level, readiness for B1/B2/C1/C2, export/import).

**Telefonate** also has: *🌪️ Echte Bedingungen* (fast speech, background noise of office, station, street or café,
announcements in between, dropouts where words get lost – 🔁 repeats the sentence clearly; sounds are made with
Web Audio, no files), *📼 Mailbox* (12 tasks: hear the announcement, speak after the beep for up to a minute, then a
checklist of what was missing; data in `js/telefon/mailbox.js`) and number drills for IBAN, e-mail addresses, dates,
times, postcodes, 48-or-84, spelling with the DIN 5009 city table and callers who correct themselves.
**✏️ Eigene Sätze**: write or speak your own sentence with your most difficult words; saved sentences become a gap quiz.
**📋 Eigener Text → Lernwörter**: paste any German text, see which words are new to you and learn them as cards.

## Tests
`cd tests && npm install` (once), then `npm test`. The tests load the whole app in a simulated browser and click through it.
GitHub runs them on every push (`.github/workflows/test.yml`).

## Add your own words
Append lines to `js/data_vocab.js` (format is documented at the top of the file), e.g.
`Anliegen|n|Anliegen|concern|Was ist Ihr [Anliegen]?|What is your concern?`
Verbs for conjugation drills go in `VERBS_RAW` in `js/data_grammar.js`.

Synonym groups live in `js/synonyms/*.js` (format at the top of `syn_verben.js`):
`# to decide|v|B1` followed by lines like `beschließen|formell|a group decides officially|Der Rat hat [beschlossen] …|The council decided …`.
Every word in the app also gets automatic "same English translation" hints.

Progress is stored in the browser's localStorage (use Fortschritt → export to back it up).
