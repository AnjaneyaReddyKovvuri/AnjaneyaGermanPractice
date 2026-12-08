// Grammar rule cards. Each card: id, title, level, go (practice module), body (HTML).
// <ex>German sentence|English</ex> becomes an example with audio. Tables use class "gt".
window.GRAM_RULES = [
{ id: 'artikel', t: 'Artikel, Genus & Plural', lv: 'A1', go: 'vocab', body: `
<p>Jedes Nomen hat ein Genus: <b>der</b> (maskulin), <b>die</b> (feminin), <b>das</b> (neutral). Im Plural ist der Artikel immer <b>die</b>. Lerne jedes Nomen mit Artikel und Plural: <i>der Tisch, die Tische</i>.</p>
<table class="gt"><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>
<tr><td>bestimmt</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>unbestimmt</td><td>ein</td><td>eine</td><td>ein</td><td>–</td></tr>
<tr><td>Negation</td><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr></table>
<h4>Endungen verraten oft das Genus</h4>
<table class="gt"><tr><th>die</th><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ur, -ei, -enz, -anz; die meisten auf -e</td><td>die Zeitung, die Freiheit, die Information, die Lampe</td></tr>
<tr><th>der</th><td>-er (Personen, Geräte), -ling, -ismus, -or, -ant, -ent; Tage, Monate, Jahreszeiten</td><td>der Lehrer, der Computer, der Frühling, der Montag</td></tr>
<tr><th>das</th><td>-chen, -lein (immer), -ment, -um, Infinitive als Nomen, viele mit Ge-</td><td>das Mädchen, das Dokument, das Museum, das Essen</td></tr></table>
<p class="muted small">Ausnahmen gibt es (der Junge, der Name, das Auge) – aber die Regeln stimmen in den meisten Fällen.</p>
<p><b>Zusammengesetzte Nomen:</b> Das letzte Wort bestimmt den Artikel: das Haus + die Tür = <b>die</b> Haustür.</p>
<h4>Pluralformen</h4>
<table class="gt"><tr><th>-e (oft mit Umlaut)</th><td>der Tag → die Tage · der Stuhl → die Stühle</td></tr>
<tr><th>-er (mit Umlaut, wenn möglich)</th><td>das Kind → die Kinder · das Haus → die Häuser</td></tr>
<tr><th>-(e)n (fast alle Feminina)</th><td>die Frau → die Frauen · die Lampe → die Lampen</td></tr>
<tr><th>-s (Fremdwörter, Kurzwörter)</th><td>das Auto → die Autos · das Handy → die Handys</td></tr>
<tr><th>keine Endung (-er, -el, -en)</th><td>der Lehrer → die Lehrer · der Vater → die Väter</td></tr></table>` },

{ id: 'kasus', t: 'Die vier Fälle (Kasus)', lv: 'A1', go: 'prep', body: `
<p>Der Kasus zeigt, welche Rolle ein Nomen im Satz hat. Man sieht ihn vor allem am <b>Artikel</b>.</p>
<table class="gt"><tr><th></th><th>Frage</th><th>m</th><th>f</th><th>n</th><th>Plural</th></tr>
<tr><td><b>Nominativ</b> (Subjekt)</td><td>Wer? Was?</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td><b>Akkusativ</b> (direktes Objekt)</td><td>Wen? Was?</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td><b>Dativ</b> (indirektes Objekt)</td><td>Wem?</td><td>dem / einem</td><td>der / einer</td><td>dem / einem</td><td>den / – (+n)</td></tr>
<tr><td><b>Genitiv</b> (Besitz)</td><td>Wessen?</td><td>des / eines (+s)</td><td>der / einer</td><td>des / eines (+s)</td><td>der / –</td></tr></table>
<p>Im Akkusativ ändert sich nur das <b>Maskulinum</b>: der → den, ein → einen. Im Dativ Plural bekommt das Nomen ein -n: mit den Kinder<b>n</b>.</p>
<ex>Der Mann kauft einen Tisch.|The man buys a table.</ex>
<ex>Ich gebe dem Kind das Buch.|I give the child the book.</ex>
<ex>Das ist das Auto meines Bruders.|That is my brother's car.</ex>
<h4>Personalpronomen</h4>
<table class="gt"><tr><th>Nom</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie / Sie</td></tr>
<tr><th>Akk</th><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr>
<tr><th>Dat</th><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen / Ihnen</td></tr></table>
<ex>Kannst du mir helfen? Ich rufe dich morgen an.|Can you help me? I'll call you tomorrow.</ex>` },

{ id: 'praes', t: 'Präsens & Verb auf Position 2', lv: 'A1', go: 'conj', body: `
<table class="gt"><tr><th>ich</th><td>-e</td><td>wohne</td><td>arbeite</td><td>fahre</td></tr>
<tr><th>du</th><td>-st</td><td>wohnst</td><td>arbeit<b>e</b>st</td><td>f<b>ä</b>hrst</td></tr>
<tr><th>er/sie/es</th><td>-t</td><td>wohnt</td><td>arbeit<b>e</b>t</td><td>f<b>ä</b>hrt</td></tr>
<tr><th>wir</th><td>-en</td><td>wohnen</td><td>arbeiten</td><td>fahren</td></tr>
<tr><th>ihr</th><td>-t</td><td>wohnt</td><td>arbeit<b>e</b>t</td><td>fahrt</td></tr>
<tr><th>sie/Sie</th><td>-en</td><td>wohnen</td><td>arbeiten</td><td>fahren</td></tr></table>
<ul><li>Stamm auf <b>-t/-d</b>: extra -e- (du arbeitest, er findet).</li>
<li>Stamm auf <b>-s/-ß/-z</b>: du heißt, du tanzt (nur -t).</li>
<li>Viele starke Verben wechseln den Vokal bei <b>du</b> und <b>er</b>: e → i (geben – gibst), e → ie (sehen – siehst), a → ä (fahren – fährst).</li></ul>
<h4>Wortstellung</h4>
<p>Im Aussagesatz steht das konjugierte Verb immer auf <b>Position 2</b> – egal, was auf Position 1 steht.</p>
<ex>Ich gehe heute ins Kino.|I'm going to the cinema today.</ex>
<ex>Heute gehe ich ins Kino.|Today I'm going to the cinema.</ex>
<p>W-Frage: W-Wort + Verb. Ja/Nein-Frage: Verb auf Position 1.</p>
<ex>Wohin gehst du? – Gehst du ins Kino?|Where are you going? – Are you going to the cinema?</ex>` },

{ id: 'trenn', t: 'Trennbare und untrennbare Verben', lv: 'A1', go: 'fam', body: `
<p>Trennbare Präfixe: <b>ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-</b> … Das Präfix ist betont und steht im Hauptsatz am <b>Ende</b>.</p>
<ex>Ich stehe um sieben Uhr auf.|I get up at seven.</ex>
<table class="gt"><tr><th>mit Modalverb</th><td>Ich muss früh <b>aufstehen</b>.</td></tr>
<tr><th>Perfekt</th><td>Ich bin früh auf<b>ge</b>standen.</td></tr>
<tr><th>Nebensatz</th><td>…, weil ich früh <b>aufstehe</b>.</td></tr>
<tr><th>zu-Infinitiv</th><td>Ich versuche, früh auf<b>zu</b>stehen.</td></tr></table>
<p><b>Untrennbar</b> sind <b>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</b>. Sie sind unbetont und bekommen im Partizip II <b>kein ge-</b>.</p>
<ex>Ich habe dich nicht verstanden. Wir haben Oma besucht.|I didn't understand you. We visited grandma.</ex>
<p class="muted small">Tipp: Im Modul „Verbfamilien“ siehst du alle Präfixverben eines Stammverbs.</p>` },

{ id: 'modal', t: 'Modalverben', lv: 'A1', go: 'conj', body: `
<table class="gt"><tr><th></th><th>können</th><th>müssen</th><th>dürfen</th><th>sollen</th><th>wollen</th><th>mögen</th><th>möchten</th></tr>
<tr><th>ich / er</th><td>kann</td><td>muss</td><td>darf</td><td>soll</td><td>will</td><td>mag</td><td>möchte</td></tr>
<tr><th>du</th><td>kannst</td><td>musst</td><td>darfst</td><td>sollst</td><td>willst</td><td>magst</td><td>möchtest</td></tr>
<tr><th>wir / sie</th><td>können</td><td>müssen</td><td>dürfen</td><td>sollen</td><td>wollen</td><td>mögen</td><td>möchten</td></tr>
<tr><th>Bedeutung</th><td>Fähigkeit, Möglichkeit</td><td>Notwendigkeit</td><td>Erlaubnis</td><td>Auftrag, Rat</td><td>Wille, Plan</td><td>gern haben</td><td>höflicher Wunsch</td></tr></table>
<p>ich und er/sie/es haben <b>dieselbe Form ohne Endung</b>. Das zweite Verb steht als Infinitiv am <b>Satzende</b> (Satzklammer).</p>
<ex>Ich kann heute leider nicht kommen.|Unfortunately I can't come today.</ex>
<ex>Hier darf man nicht rauchen.|You're not allowed to smoke here.</ex>
<p><b>Präteritum</b> (ohne Umlaut): konnte, musste, durfte, sollte, wollte, mochte.</p>
<p><b>Achtung:</b> <i>nicht müssen</i> = nicht nötig (don't have to); <i>nicht dürfen</i> = verboten (mustn't).</p>
<ex>Du musst nicht kommen. – Du darfst nicht kommen.|You don't have to come. – You mustn't come.</ex>` },

{ id: 'perf', t: 'Perfekt & Plusquamperfekt', lv: 'A2', go: 'conj', body: `
<p>Perfekt = <b>haben/sein</b> (Position 2) + <b>Partizip II</b> (Satzende). Im Gespräch die wichtigste Vergangenheitsform.</p>
<ex>Ich habe gestern Pizza gegessen.|I ate pizza yesterday.</ex>
<p><b>sein</b> bei Bewegung von A nach B und Zustandsänderung (gehen, fahren, kommen, fliegen, aufstehen, einschlafen, werden, sterben) und bei <b>sein, bleiben, passieren</b>. Fast alle anderen: <b>haben</b>.</p>
<ex>Wir sind nach Berlin gefahren und dort geblieben.|We drove to Berlin and stayed there.</ex>
<table class="gt"><tr><th>regelmäßig</th><td>ge- … -t</td><td>machen → gemacht, arbeiten → gearbeitet</td></tr>
<tr><th>unregelmäßig</th><td>ge- … -en (oft neuer Vokal)</td><td>sehen → gesehen, gehen → gegangen, trinken → getrunken</td></tr>
<tr><th>gemischt</th><td>ge- … -t mit Vokalwechsel</td><td>bringen → gebracht, denken → gedacht, wissen → gewusst</td></tr>
<tr><th>trennbar</th><td>-ge- in der Mitte</td><td>einkaufen → eingekauft, ankommen → angekommen</td></tr>
<tr><th>ohne ge-</th><td>untrennbar & -ieren</td><td>besuchen → besucht, verstehen → verstanden, studieren → studiert</td></tr></table>
<h4>Plusquamperfekt</h4>
<p><b>hatte/war + Partizip II</b> – etwas passierte <i>vor</i> einem anderen Ereignis in der Vergangenheit, oft mit <i>nachdem</i>.</p>
<ex>Nachdem wir gegessen hatten, gingen wir spazieren.|After we had eaten, we went for a walk.</ex>` },

{ id: 'praet', t: 'Präteritum', lv: 'B1', go: 'conj', body: `
<p>Das Präteritum benutzt man vor allem in <b>geschriebenen Texten</b> (Berichte, Geschichten). Im Gespräch benutzt man es meist nur bei <b>sein, haben, werden</b> und den <b>Modalverben</b>.</p>
<table class="gt"><tr><th></th><th>regelmäßig</th><th>unregelmäßig</th><th>gemischt</th></tr>
<tr><th>ich</th><td>machte</td><td>ging</td><td>brachte</td></tr>
<tr><th>du</th><td>machtest</td><td>gingst</td><td>brachtest</td></tr>
<tr><th>er/sie/es</th><td>machte</td><td>ging</td><td>brachte</td></tr>
<tr><th>wir</th><td>machten</td><td>gingen</td><td>brachten</td></tr>
<tr><th>ihr</th><td>machtet</td><td>gingt</td><td>brachtet</td></tr>
<tr><th>sie/Sie</th><td>machten</td><td>gingen</td><td>brachten</td></tr></table>
<p>Bei unregelmäßigen Verben haben <b>ich</b> und <b>er</b> keine Endung: ich ging, er kam, sie sah.</p>
<ex>Als ich ein Kind war, wohnten wir auf dem Land.|When I was a child we lived in the countryside.</ex>
<ex>Er kam nach Hause, aß etwas und ging ins Bett.|He came home, ate something and went to bed.</ex>` },

{ id: 'fut', t: 'Futur I & II', lv: 'B1', go: 'conj', body: `
<p><b>Futur I</b> = werden + Infinitiv. Für die Zukunft benutzt man oft einfach das <b>Präsens mit Zeitangabe</b>; Futur I betont Pläne, Versprechen und Vermutungen.</p>
<ex>Morgen fahre ich nach Hamburg.|Tomorrow I'm going to Hamburg.</ex>
<ex>Ich werde dir bestimmt helfen.|I will definitely help you.</ex>
<ex>Er ist nicht da. Er wird wohl krank sein.|He isn't here. He's probably ill.</ex>
<p><b>Futur II</b> = werden + Partizip II + haben/sein: abgeschlossen in der Zukunft – oder eine Vermutung über die Vergangenheit.</p>
<ex>Bis Freitag werde ich den Bericht geschrieben haben.|By Friday I will have written the report.</ex>
<ex>Sie wird den Zug verpasst haben.|She has probably missed the train.</ex>` },

{ id: 'prep', t: 'Präpositionen mit Akkusativ, Dativ, Genitiv', lv: 'A2', go: 'prep', body: `
<table class="gt"><tr><th>Akkusativ</th><td>durch, für, gegen, ohne, um, bis, entlang</td><td>für meinen Bruder, ohne einen Schirm</td></tr>
<tr><th>Dativ</th><td>aus, bei, mit, nach, seit, von, zu, gegenüber, ab, außer</td><td>mit dem Bus, seit einem Jahr, zu meiner Oma</td></tr>
<tr><th>Wechsel</th><td>an, auf, hinter, in, neben, über, unter, vor, zwischen</td><td>Wo? → Dativ · Wohin? → Akkusativ</td></tr>
<tr><th>Genitiv</th><td>wegen, trotz, während, (an)statt, innerhalb, außerhalb, aufgrund …</td><td>wegen des Wetters, trotz des Regens</td></tr></table>
<p class="muted small">Merksätze: Akkusativ „DOGFU“ (durch, ohne, gegen, für, um). Dativ „aus-bei-mit-nach-seit-von-zu“ – zu singen wie ein Lied.</p>
<h4>Verschmelzungen</h4>
<p>zu dem = <b>zum</b> · zu der = <b>zur</b> · in dem = <b>im</b> · in das = <b>ins</b> · an dem = <b>am</b> · bei dem = <b>beim</b> · von dem = <b>vom</b></p>
<ex>Ich fahre mit dem Fahrrad zur Arbeit.|I cycle to work.</ex>
<ex>Wegen des Regens bleiben wir zu Hause.|Because of the rain we're staying at home.</ex>` },

{ id: 'wechsel', t: 'Wechselpräpositionen', lv: 'A2', go: 'prep', body: `
<p><b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b> stehen mit zwei Fällen:</p>
<table class="gt"><tr><th>Wo? → Dativ</th><td>Ort, Position (keine Richtung)</td><td>Das Bild hängt an <b>der</b> Wand.</td></tr>
<tr><th>Wohin? → Akkusativ</th><td>Bewegung zu einem Ziel</td><td>Ich hänge das Bild an <b>die</b> Wand.</td></tr></table>
<h4>Verbpaare</h4>
<table class="gt"><tr><th>Wohin? (Akk) – Bewegung</th><th>Wo? (Dat) – Position</th></tr>
<tr><td>stellen (gestellt)</td><td>stehen (gestanden)</td></tr>
<tr><td>legen (gelegt)</td><td>liegen (gelegen)</td></tr>
<tr><td>setzen (gesetzt)</td><td>sitzen (gesessen)</td></tr>
<tr><td>hängen (gehängt)</td><td>hängen (gehangen)</td></tr></table>
<ex>Ich lege das Buch auf den Tisch. Jetzt liegt es auf dem Tisch.|I put the book on the table. Now it's lying on the table.</ex>
<p><b>Zeit:</b> an, in, vor + Dativ: am Montag, im Juli, vor einer Woche.</p>` },

{ id: 'satz', t: 'Satzbau & Konnektoren', lv: 'A2', go: 'cj', body: `
<table class="gt"><tr><th>Position 0</th><td>und, aber, oder, denn, sondern</td><td>Wortstellung bleibt normal (Verb auf Position 2).</td></tr>
<tr><th>Nebensatz</th><td>weil, dass, wenn, ob, obwohl, als, damit, nachdem …</td><td>konjugiertes Verb ans <b>Ende</b>.</td></tr>
<tr><th>Adverb</th><td>deshalb, trotzdem, dann, außerdem, deswegen …</td><td>steht auf Position 1 → <b>Verb direkt danach</b>.</td></tr></table>
<ex>Ich bleibe zu Hause, denn ich bin krank.|I'm staying at home, for I'm ill.</ex>
<ex>Ich bleibe zu Hause, weil ich krank bin.|I'm staying at home because I'm ill.</ex>
<ex>Ich bin krank, deshalb bleibe ich zu Hause.|I'm ill, so I'm staying at home.</ex>
<p>Steht der Nebensatz <b>vorne</b>, beginnt der Hauptsatz mit dem Verb (Verb – Komma – Verb):</p>
<ex>Wenn ich Zeit habe, rufe ich dich an.|When I have time, I'll call you.</ex>
<h4>wenn – als – wann</h4>
<p><b>als</b> = ein Mal in der Vergangenheit · <b>wenn</b> = Gegenwart/Zukunft oder wiederholt („immer wenn“) · <b>wann</b> = Frage.</p>
<ex>Als ich in Berlin war, habe ich Anna besucht.|When I was in Berlin, I visited Anna.</ex>
<p><b>Mittelfeld:</b> oft Zeit – Grund – Art – Ort (<i>TeKaMoLo</i>): Ich fahre <b>morgen wegen der Arbeit mit dem Zug nach Köln</b>.</p>` },

{ id: 'adj', t: 'Adjektivendungen', lv: 'B1', go: 'decl', body: `
<p>Ein Adjektiv <i>vor</i> einem Nomen bekommt eine Endung. Die Grundidee: <b>Das Genus muss einmal deutlich sichtbar sein</b> – am Artikel oder am Adjektiv.</p>
<ul><li><b>Nach der/die/das:</b> der Artikel zeigt alles → nur <b>-e</b> oder <b>-en</b>.</li>
<li><b>Nach ein/kein/mein:</b> wie oben, aber wo der Artikel keine Endung hat (ein Mann, ein Kind), zeigt das Adjektiv das Genus: ein groß<b>er</b> Mann, ein klein<b>es</b> Kind.</li>
<li><b>Ohne Artikel:</b> das Adjektiv übernimmt die Endung des Artikels: gut<b>er</b> Wein, mit gut<b>em</b> Wein (Ausnahme Genitiv m/n: trotz schlecht<b>en</b> Wetters).</li></ul>
<div id="adjTables"></div>
<ex>Ich trinke einen heißen Tee mit frischer Milch.|I'm drinking a hot tea with fresh milk.</ex>` },

{ id: 'rek', t: 'Verben mit Präpositionen, da- und wo-', lv: 'B1', go: 'rek', body: `
<p>Viele Verben haben eine feste Präposition – lerne sie <b>zusammen mit dem Kasus</b>: <i>warten auf + Akk, träumen von + Dat</i>.</p>
<table class="gt"><tr><th></th><th>Sache</th><th>Person</th></tr>
<tr><th>Frage</th><td><b>Wo(r)</b> + Präposition: Worauf wartest du?</td><td>Präp. + wen/wem: Auf wen wartest du?</td></tr>
<tr><th>Antwort</th><td><b>Da(r)</b> + Präposition: Ich warte darauf.</td><td>Präp. + Pronomen: Ich warte auf ihn.</td></tr></table>
<p>Vor Vokal steht ein <b>-r-</b>: dar<b>auf</b>, wor<b>über</b>, dar<b>an</b> – aber damit, wovon.</p>
<ex>Ich freue mich darauf, dich zu sehen.|I'm looking forward to seeing you.</ex>
<ex>Wovon träumst du? – Ich träume von einem Haus am Meer.|What do you dream of? – I dream of a house by the sea.</ex>` },

{ id: 'relativ', t: 'Relativsätze', lv: 'B1', go: 'cj', body: `
<p>Das Relativpronomen ist meist wie der bestimmte Artikel. <b>Genus und Zahl</b> kommen vom Nomen, der <b>Kasus</b> von der Rolle im Relativsatz. Das Verb steht am Ende.</p>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Plural</th></tr>
<tr><th>Nom</th><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><th>Akk</th><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><th>Dat</th><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
<tr><th>Gen</th><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr></table>
<ex>Der Mann, der dort steht, ist mein Chef.|The man who is standing there is my boss.</ex>
<ex>Die Frau, der ich geholfen habe, wohnt nebenan.|The woman I helped lives next door.</ex>
<ex>Die Stadt, in der ich wohne, ist sehr grün.|The city I live in is very green.</ex>
<p>Nach <i>alles, nichts, etwas, das Beste</i> steht <b>was</b>: Das ist alles, was ich weiß.</p>` },

{ id: 'passiv', t: 'Passiv', lv: 'B1', go: 'conj', body: `
<p>Im Passiv ist die <b>Handlung</b> wichtig, nicht wer sie macht. Vorgangspassiv = <b>werden + Partizip II</b>.</p>
<table class="gt"><tr><th>Präsens</th><td>Das Haus <b>wird</b> gebaut.</td></tr>
<tr><th>Präteritum</th><td>Das Haus <b>wurde</b> gebaut.</td></tr>
<tr><th>Perfekt</th><td>Das Haus <b>ist</b> gebaut <b>worden</b>.</td></tr>
<tr><th>mit Modalverb</th><td>Das Haus <b>muss</b> gebaut <b>werden</b>.</td></tr></table>
<p>Wer es macht: <b>von + Dativ</b> (Person) oder <b>durch + Akkusativ</b> (Mittel, Ursache).</p>
<ex>Der Brief wurde von meiner Kollegin geschrieben.|The letter was written by my colleague.</ex>
<p><b>Zustandspassiv</b> = sein + Partizip II (Ergebnis): Die Tür <b>ist</b> geöffnet.</p>
<p>Nur Verben mit Akkusativobjekt bilden ein persönliches Passiv. Ohne Objekt: <i>Hier wird nicht geraucht.</i></p>` },

{ id: 'k2', t: 'Konjunktiv II', lv: 'B1', go: 'conj', body: `
<p>Für Wünsche, Höflichkeit, Ratschläge und irreale Situationen. Meist <b>würde + Infinitiv</b>; einige Verben benutzen ihre eigene Form:</p>
<table class="gt"><tr><td>sein → <b>wäre</b></td><td>haben → <b>hätte</b></td><td>werden → <b>würde</b></td><td>können → <b>könnte</b></td></tr>
<tr><td>müssen → <b>müsste</b></td><td>dürfen → <b>dürfte</b></td><td>sollen → <b>sollte</b></td><td>wissen → <b>wüsste</b></td></tr>
<tr><td>kommen → käme</td><td>gehen → ginge</td><td>geben → gäbe</td><td>finden → fände</td></tr></table>
<ex>Wenn ich Zeit hätte, würde ich mehr lesen.|If I had time, I would read more.</ex>
<ex>Könnten Sie mir bitte helfen?|Could you help me, please?</ex>
<ex>Du solltest mehr schlafen.|You should sleep more.</ex>
<p><b>Vergangenheit:</b> hätte/wäre + Partizip II.</p>
<ex>Wenn ich das gewusst hätte, wäre ich früher gekommen.|If I had known that, I would have come earlier.</ex>` },

{ id: 'k1', t: 'Konjunktiv I – indirekte Rede', lv: 'B2', go: 'conj', body: `
<p>In Nachrichten und Berichten gibt man fremde Aussagen mit dem Konjunktiv I wieder – neutral, ohne eigene Meinung. Form: <b>Infinitivstamm + e</b>, vor allem in der 3. Person Singular.</p>
<table class="gt"><tr><td>sein → er <b>sei</b></td><td>haben → er <b>habe</b></td><td>kommen → er <b>komme</b></td><td>können → er <b>könne</b></td><td>werden → er <b>werde</b></td></tr></table>
<ex>Der Minister sagte, die Lage sei ernst.|The minister said the situation was serious.</ex>
<p>Ist Konjunktiv I gleich dem Indikativ (sie haben), nimmt man <b>Konjunktiv II</b> (sie hätten) oder <i>würde</i>.</p>
<p><b>Vergangenheit:</b> habe/sei + Partizip II: Sie sagte, sie <b>habe</b> nichts gewusst. Er behauptet, er <b>sei</b> zu Hause gewesen.</p>
<ex>Die Firma teilte mit, man werde die Preise erhöhen.|The company announced that it would raise prices.</ex>` },
];
