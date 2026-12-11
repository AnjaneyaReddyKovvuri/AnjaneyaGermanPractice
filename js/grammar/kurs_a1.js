// Grammatik-Kurs A1. Format of lessons and exercise lines: see the comment above GK in js/app.js.
window.GK = window.GK || [];
GK.push(
{ id: 'a1_sein', lv: 'A1', t: 'Personalpronomen, sein & haben', en: 'Personal pronouns and the two most important verbs: sein (to be) and haben (to have).', learn: `
<p>Die Personalpronomen sind: <b>ich, du, er/sie/es, wir, ihr, sie/Sie</b>. <b>du</b> und <b>ihr</b> sind informell (Familie, Freunde, Kinder). <b>Sie</b> (groß geschrieben) ist die höfliche Form – für eine oder mehrere Personen.</p>
<table class="gt"><tr><th>Person</th><th>sein</th><th>haben</th></tr>
<tr><td>ich</td><td>bin</td><td>habe</td></tr><tr><td>du</td><td>bist</td><td>hast</td></tr><tr><td>er / sie / es</td><td>ist</td><td>hat</td></tr>
<tr><td>wir</td><td>sind</td><td>haben</td></tr><tr><td>ihr</td><td>seid</td><td>habt</td></tr><tr><td>sie / Sie</td><td>sind</td><td>haben</td></tr></table>
<p><b>sein</b> benutzt man für Name, Herkunft, Beruf, Eigenschaften und Zustand. <b>haben</b> für Besitz, Familie, Zeit, Hunger/Durst, Schmerzen.</p>
<ex>Ich bin Anna und ich bin Lehrerin.|I am Anna and I am a teacher.</ex>
<ex>Hast du heute Zeit?|Do you have time today?</ex>
<ex>Wir haben Hunger.|We are hungry. (lit. we have hunger)</ex>
<p class="muted small">Achtung: Im Deutschen sagt man <i>Ich habe Hunger / Durst / Angst</i> und <i>Ich bin 30 Jahre alt</i>.</p>` , ex: `
mc|Ich [bin] müde.|bist;ist;sind|I am tired.|ich → bin
mc|Du [bist] sehr nett.|bin;ist;seid|You are very nice.|du → bist
mc|Er [ist] aus Spanien.|bin;sind;seid|He is from Spain.|er/sie/es → ist
mc|Wir [sind] Studenten.|ist;seid;bist|We are students.|wir → sind
mc|Ihr [seid] zu spät!|sind;ist;bist|You (all) are late!|ihr → seid
mc|Ich [habe] zwei Kinder.|hast;hat;haben|I have two children.|ich → habe
mc|Sie [hat] eine Schwester.|habe;hast;habt|She has a sister.|sie (she) → hat
mc|Habt ihr Durst? – Ja, wir [haben] Durst.|habt;hat;hast|Are you thirsty? – Yes, we are thirsty.|wir → haben
gap|[Hast] du ein Auto?|haben|Do you have a car?|du → hast
gap|Woher [sind] Sie, Frau Klein?|sein|Where are you from, Ms Klein?|Sie (höflich) → sind
gap|Das Kind [hat] Fieber.|haben|The child has a fever.|das Kind = es → hat
gap|Ich [bin] 25 Jahre alt.|sein|I am 25 years old.|Alter: sein + Jahre alt
gap|Ihr [habt] heute frei.|haben|You (all) have the day off today.|ihr → habt
pick|Welcher Satz ist richtig?|Ich habe Hunger.|Ich bin Hunger.;Ich hat Hunger.|Hunger, Durst, Angst: mit haben
pick|Welcher Satz ist richtig?|Er ist 40 Jahre alt.|Er hat 40 Jahre alt.;Er sind 40 Jahre alt.|Alter: sein
order|Wir sind heute sehr müde.|We are very tired today.|Verb auf Position 2
`},
{ id: 'a1_praes', lv: 'A1', t: 'Präsens: regelmäßige Verben', en: 'Present tense of regular verbs: stem + ending (-e, -st, -t, -en, -t, -en).', learn: `
<p>Infinitiv = Stamm + <b>-en</b>: <i>wohn-en, lern-en, spiel-en</i>. Im Präsens kommt an den Stamm eine Endung:</p>
<table class="gt"><tr><th></th><th>Endung</th><th>wohnen</th><th>arbeiten</th><th>heißen</th></tr>
<tr><td>ich</td><td>-e</td><td>wohne</td><td>arbeite</td><td>heiße</td></tr><tr><td>du</td><td>-st</td><td>wohnst</td><td>arbeit<b>e</b>st</td><td>heißt</td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>wohnt</td><td>arbeit<b>e</b>t</td><td>heißt</td></tr><tr><td>wir</td><td>-en</td><td>wohnen</td><td>arbeiten</td><td>heißen</td></tr>
<tr><td>ihr</td><td>-t</td><td>wohnt</td><td>arbeit<b>e</b>t</td><td>heißt</td></tr><tr><td>sie/Sie</td><td>-en</td><td>wohnen</td><td>arbeiten</td><td>heißen</td></tr></table>
<p><b>Stamm auf -t / -d</b> (arbeiten, finden, warten): bei du, er, ihr ein <b>-e-</b> dazu: <i>du wartest, er findet</i>.<br><b>Stamm auf -s, -ß, -z</b> (heißen, tanzen, reisen): bei du nur <b>-t</b>: <i>du heißt, du tanzt</i>.</p>
<p>Das Präsens drückt auch die <b>Zukunft</b> aus: <i>Morgen fahre ich nach Berlin.</i></p>
<ex>Ich wohne in Hamburg und arbeite bei einer Bank.|I live in Hamburg and work at a bank.</ex>
<ex>Wie heißt du?|What's your name?</ex>`, ex: `
mc|Ich [wohne] in Köln.|wohnst;wohnt;wohnen|I live in Cologne.|ich → -e
mc|Du [lernst] sehr schnell.|lernt;lerne;lernen|You learn very fast.|du → -st
mc|Sie [spielt] gern Tennis.|spielen;spielst;spiele|She likes playing tennis.|sie (she) → -t
mc|Wir [kommen] aus Polen.|kommt;kommst;komme|We come from Poland.|wir → -en
mc|Er [arbeitet] in einem Hotel.|arbeit;arbeitt;arbeiten|He works in a hotel.|Stamm auf -t: er arbeitet
mc|Wie [heißt] du?|heißst;heiße;heißen|What's your name?|Stamm auf -ß: du heißt (nur -t)
gap|Ihr [macht] zu viel Lärm.|machen|You (all) are making too much noise.|ihr → -t
gap|Wartest du auf den Bus? – Ja, ich [warte] schon lange.|warten|Are you waiting for the bus? – Yes, I've been waiting a long time.|ich → -e
gap|Du [findest] immer eine Lösung.|finden|You always find a solution.|Stamm auf -d: du findest
gap|Was [kostet] das?|kosten|How much does that cost?|Stamm auf -t: es kostet
gap|Sie [tanzt] sehr gut.|tanzen|She dances very well.|Stamm auf -z: sie tanzt
gap|Morgen [besuchen] wir unsere Oma.|besuchen|Tomorrow we're visiting our grandma.|wir → -en; Präsens für Zukunft
pick|Welcher Satz ist richtig?|Du arbeitest viel.|Du arbeitst viel.;Du arbeiten viel.|Stamm auf -t: -est
tr|Schreib den Satz mit „er“.|Ich koche gern.|Er kocht gern.|He likes cooking.|er → -t
tr|Schreib den Satz mit „wir“.|Du reist nach Italien.|Wir reisen nach Italien.|We're travelling to Italy.|wir → -en
order|Ich lerne jeden Tag Deutsch.|I learn German every day.|Verb auf Position 2
`},
{ id: 'a1_vokal', lv: 'A1', t: 'Präsens mit Vokalwechsel', en: 'Some verbs change their vowel with du and er/sie/es: e→i, e→ie, a→ä, au→äu. Plus wissen and mögen.', learn: `
<p>Viele starke Verben ändern den Vokal – aber <b>nur bei du und er/sie/es</b>:</p>
<table class="gt"><tr><th>Wechsel</th><th>Verben</th><th>du</th><th>er/sie/es</th></tr>
<tr><td>e → i</td><td>sprechen, essen, helfen, geben, nehmen, treffen, vergessen</td><td>sprichst, isst, hilfst, gibst, <b>nimmst</b></td><td>spricht, isst, hilft, gibt, <b>nimmt</b></td></tr>
<tr><td>e → ie</td><td>lesen, sehen, empfehlen</td><td>liest, siehst</td><td>liest, sieht</td></tr>
<tr><td>a → ä</td><td>fahren, schlafen, tragen, waschen, laufen (au → äu)</td><td>fährst, schläfst, läufst</td><td>fährt, schläft, läuft</td></tr></table>
<p><b>wissen</b>: ich weiß, du weißt, er weiß, wir wissen, ihr wisst, sie wissen. <b>mögen</b>: ich mag, du magst, er mag, wir mögen …</p>
<p class="muted small">Ich, wir, ihr, sie/Sie bleiben regelmäßig: ich spreche, wir sprechen, ihr sprecht.</p>
<ex>Sprichst du Englisch?|Do you speak English?</ex>
<ex>Er fährt jeden Tag mit dem Rad.|He cycles every day.</ex>
<ex>Ich weiß es nicht.|I don't know.</ex>`, ex: `
mc|[Sprichst] du Deutsch?|Sprechst;Spricht;Sprechen|Do you speak German?|e → i bei du
mc|Er [liest] gern Krimis.|lest;lies;lesen|He likes reading crime novels.|e → ie bei er
mc|Sie [fährt] mit dem Bus.|fahrt;fahre;fährst|She goes by bus.|a → ä bei sie (she)
mc|Was [isst] du gern?|esst;ist;essen|What do you like to eat?|essen: du isst
mc|Ich [weiß] die Antwort nicht.|wisse;weißt;wisst|I don't know the answer.|wissen: ich weiß
mc|Wir [sprechen] Spanisch.|sprichen;spricht;sprecht|We speak Spanish.|wir: kein Vokalwechsel
gap|Das Baby [schläft] schon.|schlafen|The baby is already asleep.|a → ä
gap|[Nimmst] du einen Kaffee?|nehmen|Are you having a coffee?|nehmen: du nimmst (mm)
gap|Er [hilft] mir oft.|helfen|He often helps me.|e → i
gap|Siehst du das Schild? – Nein, ich [sehe] nichts.|sehen|Do you see the sign? – No, I don't see anything.|ich: kein Vokalwechsel
gap|Sie [mag] keine Tomaten.|mögen|She doesn't like tomatoes.|mögen: sie mag
gap|[Weißt] du, wo der Bahnhof ist?|wissen|Do you know where the station is?|wissen: du weißt
gap|Er [läuft] jeden Morgen fünf Kilometer.|laufen|He runs five kilometres every morning.|au → äu
pick|Welcher Satz ist richtig?|Mein Vater gibt mir Geld.|Mein Vater gebt mir Geld.;Mein Vater gib mir Geld.|e → i: er gibt
tr|Schreib den Satz mit „du“.|Ich trage eine Brille.|Du trägst eine Brille.|You wear glasses.|a → ä bei du
order|Mein Bruder isst kein Fleisch.|My brother doesn't eat meat.|essen: er isst
`},
{ id: 'a1_satz', lv: 'A1', t: 'Satzbau: Aussage, W-Frage, Ja/Nein-Frage', en: 'Word order: the conjugated verb is in position 2 in statements and W-questions, and in position 1 in yes/no questions.', learn: `
<p><b>Aussagesatz:</b> Das konjugierte Verb steht auf <b>Position 2</b>. Auf Position 1 kann das Subjekt stehen – oder ein anderes Satzglied (Zeit, Ort …). Dann kommt das Subjekt <b>nach</b> dem Verb.</p>
<table class="gt"><tr><th>Position 1</th><th>Position 2 (Verb)</th><th>Rest</th></tr>
<tr><td>Ich</td><td><b>trinke</b></td><td>morgens Kaffee.</td></tr>
<tr><td>Morgens</td><td><b>trinke</b></td><td>ich Kaffee.</td></tr>
<tr><td>Was</td><td><b>trinkst</b></td><td>du morgens?</td></tr></table>
<p><b>W-Fragen</b> (wer, was, wo, woher, wohin, wann, wie, warum, wie viel): W-Wort auf Position 1, Verb auf Position 2.</p>
<p><b>Ja/Nein-Fragen:</b> Das Verb steht auf <b>Position 1</b>: <i>Trinkst du Kaffee?</i> Antwort: <i>Ja, … / Nein, …</i> – auf eine negative Frage antwortet man positiv mit <b>doch</b>: <i>Trinkst du keinen Kaffee? – Doch!</i></p>
<ex>Heute gehe ich ins Kino.|Today I'm going to the cinema.</ex>
<ex>Wo wohnst du?|Where do you live?</ex>
<ex>Kommst du mit? – Ja, gern.|Are you coming along? – Yes, I'd love to.</ex>`, ex: `
order|Heute spielen wir Fußball.|Today we're playing football.|Zeit auf Position 1 → Verb auf Position 2, dann Subjekt
order|Wo arbeitet deine Schwester?|Where does your sister work?|W-Wort + Verb + Subjekt
order|Kommst du aus Italien?|Do you come from Italy?|Ja/Nein-Frage: Verb auf Position 1
order|Am Wochenende besuche ich meine Eltern.|At the weekend I visit my parents.|Verb auf Position 2
mc|[Wann] beginnt der Kurs? – Um neun Uhr.|Wo;Woher;Wer|When does the course start? – At nine.|Zeit → wann
mc|[Woher] kommen Sie? – Aus Indien.|Wohin;Wo;Wie|Where do you come from? – From India.|Herkunft → woher
mc|[Wohin] fährst du? – Nach Berlin.|Woher;Wo;Wann|Where are you going? – To Berlin.|Richtung → wohin
mc|[Wie viel] kostet das Brot?|Wie viele;Was;Wann|How much does the bread cost?|Preis → wie viel
mc|Hast du keine Zeit? – [Doch], ich habe Zeit.|Ja;Nein;Nicht|Don't you have time? – Yes, I do.|Positive Antwort auf negative Frage: doch
pick|Welcher Satz ist richtig?|Morgen fahre ich nach Wien.|Morgen ich fahre nach Wien.;Morgen nach Wien ich fahre.|Verb auf Position 2, Subjekt danach
pick|Welcher Satz ist richtig?|Spricht er Französisch?|Er spricht Französisch?;Französisch er spricht?|Ja/Nein-Frage: Verb zuerst
tr|Mach eine Ja/Nein-Frage.|Du hast einen Hund.|Hast du einen Hund?|Do you have a dog?|Verb auf Position 1
tr|Beginne mit „Heute“.|Ich koche Spaghetti.|Heute koche ich Spaghetti.|Today I'm cooking spaghetti.|Verb bleibt auf Position 2, Subjekt danach
tr|Beginne mit „Im Sommer“.|Wir fahren ans Meer.|Im Sommer fahren wir ans Meer.|In summer we go to the seaside.|Verb auf Position 2
gap|Wie [heißt] deine Lehrerin?|heißen|What's your teacher's name?|W-Frage: Verb auf Position 2
order|Warum lernst du Deutsch?|Why are you learning German?|W-Wort + Verb + Subjekt
`},
{ id: 'a1_artikel', lv: 'A1', t: 'Artikel & Genus: der, die, das, ein, eine', en: 'Every noun has a gender: der (masculine), die (feminine), das (neuter). Indefinite articles: ein, eine, ein.', learn: `
<p>Jedes Nomen hat ein grammatisches Geschlecht. Nomen schreibt man immer <b>groß</b>. Lerne jedes Nomen mit Artikel!</p>
<table class="gt"><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>
<tr><td>bestimmt</td><td>der Tisch</td><td>die Lampe</td><td>das Buch</td><td>die Bücher</td></tr>
<tr><td>unbestimmt</td><td>ein Tisch</td><td>eine Lampe</td><td>ein Buch</td><td>– Bücher</td></tr></table>
<p><b>ein/eine</b>: etwas Neues, Unbekanntes oder eins von vielen. <b>der/die/das</b>: etwas Bekanntes, schon Genanntes oder Einmaliges.</p>
<ex>Das ist ein Haus. Das Haus ist sehr alt.|That is a house. The house is very old.</ex>
<h4>Tipps zum Genus</h4>
<table class="gt"><tr><th>der</th><td>Männer, Tage, Monate, Jahreszeiten; -er (Geräte), -ling, -ismus</td><td>der Vater, der Montag, der Mai, der Computer</td></tr>
<tr><th>die</th><td>Frauen; viele auf -e; immer -ung, -heit, -keit, -schaft, -ion, -tät</td><td>die Mutter, die Tasche, die Zeitung, die Freiheit</td></tr>
<tr><th>das</th><td>-chen, -lein; Infinitive als Nomen; viele auf -um, -ment</td><td>das Mädchen, das Essen, das Museum</td></tr></table>
<p><b>Komposita:</b> Das letzte Wort bestimmt den Artikel: <i>das Haus + die Tür = die Haustür</i>.</p>`, ex: `
mc|[Die] Zeitung liegt auf dem Tisch.|Der;Das;Den|The newspaper is on the table.|-ung → immer die
mc|[Das] Mädchen heißt Lisa.|Die;Der;Den|The girl is called Lisa.|-chen → immer das
mc|[Der] Montag ist mein Lieblingstag.|Die;Das;Ein|Monday is my favourite day.|Wochentage → der
mc|Das ist [eine] Tasche.|ein;einen;einer|That is a bag.|die Tasche → eine
mc|Ich habe eine Idee. [Die] Idee ist super!|Eine;Der;Das|I have an idea. The idea is great!|Schon genannt → bestimmter Artikel
mc|[Die] Freiheit ist wichtig.|Der;Das;Den|Freedom is important.|-heit → die
mc|[Die] Haustür ist offen.|Das;Der;Den|The front door is open.|Kompositum: das letzte Wort (die Tür) bestimmt
mc|[Der] Computer ist neu.|Die;Das;Den|The computer is new.|Geräte auf -er → oft der
gap|Dort ist [ein] Restaurant.|unbestimmter Artikel; das Restaurant|There's a restaurant over there.|das → ein
gap|[Das] Essen ist kalt.|bestimmter Artikel; Essen (Infinitiv als Nomen)|The food is cold.|Infinitiv als Nomen → das
gap|Ich suche [eine] Wohnung.|unbestimmter Artikel; Wohnung|I'm looking for a flat.|-ung → die → eine
gap|[Die] Kinder spielen im Garten.|bestimmter Artikel, Plural|The children are playing in the garden.|Plural → immer die
pick|Welcher Artikel ist richtig?|der Frühling|die Frühling;das Frühling|Jahreszeiten → der
pick|Welcher Artikel ist richtig?|das Museum|der Museum;die Museum|-um → meist das
pick|Welcher Artikel ist richtig?|die Information|der Information;das Information|-ion → die
order|Das Buch ist sehr interessant.|The book is very interesting.|Subjekt + Verb
`},
{ id: 'a1_plural', lv: 'A1', t: 'Plural der Nomen', en: 'German has five main plural patterns: -e, -er, -(e)n, -s and no ending, often with an umlaut. The plural article is always die.', learn: `
<p>Im Plural ist der Artikel immer <b>die</b>. Es gibt fünf Hauptgruppen:</p>
<table class="gt"><tr><th>Endung</th><th>typisch für</th><th>Beispiele</th></tr>
<tr><td>-e (oft ¨)</td><td>viele maskuline Nomen</td><td>der Tag → die Tage · der Stuhl → die Stühle</td></tr>
<tr><td>-er (immer ¨ wenn möglich)</td><td>viele neutrale Nomen</td><td>das Kind → die Kinder · das Buch → die Bücher</td></tr>
<tr><td>-(e)n</td><td>fast alle femininen Nomen</td><td>die Frau → die Frauen · die Lampe → die Lampen</td></tr>
<tr><td>-s</td><td>Fremdwörter, Wörter auf Vokal</td><td>das Auto → die Autos · das Handy → die Handys</td></tr>
<tr><td>– (oft ¨)</td><td>Nomen auf -er, -el, -en; -chen, -lein</td><td>der Lehrer → die Lehrer · der Vater → die Väter</td></tr></table>
<p>Feminine Nomen auf <b>-in</b> bekommen <b>-nen</b>: <i>die Lehrerin → die Lehrerinnen</i>.</p>
<ex>Ich habe zwei Brüder und drei Schwestern.|I have two brothers and three sisters.</ex>
<p class="muted small">Plural ohne „ein“: <i>Ich kaufe Äpfel.</i> (nicht „eine Äpfel“).</p>`, ex: `
mc|Ich kaufe drei [Äpfel].|Apfels;Äpfeln;Apfelen|I'm buying three apples.|der Apfel → die Äpfel (nur Umlaut)
mc|Die [Kinder] spielen.|Kinds;Kinde;Kindern|The children are playing.|das Kind → die Kinder
mc|Wir haben zwei [Autos].|Auten;Äutos;Autoe|We have two cars.|Fremdwort auf Vokal → -s
mc|Die [Frauen] arbeiten hier.|Fraue;Frauer;Fraus|The women work here.|feminin → -en
mc|Im Kurs sind fünf [Lehrerinnen].|Lehrerinen;Lehrerins;Lehrerin|There are five female teachers on the course.|-in → -innen
mc|Wie viele [Stühle] brauchen wir?|Stuhle;Stühler;Stuhlen|How many chairs do we need?|der Stuhl → die Stühle
gap|Ich lese gern [Bücher].|das Buch, Plural|I like reading books.|-er + Umlaut
gap|Die [Lampen] sind kaputt.|die Lampe, Plural|The lamps are broken.|feminin auf -e → -n
gap|Ich habe zwei [Brüder].|der Bruder, Plural|I have two brothers.|-er-Nomen: nur Umlaut
gap|Die [Tage] sind im Sommer lang.|der Tag, Plural|The days are long in summer.|maskulin → -e
gap|Wir haben drei [Zimmer].|das Zimmer, Plural|We have three rooms.|-er: keine Endung
gap|Die [Häuser] sind sehr alt.|das Haus, Plural|The houses are very old.|-er + Umlaut
pick|Welcher Plural ist richtig?|die Handys|die Handyen;die Handies|Englische Wörter auf -y → -s
pick|Welcher Plural ist richtig?|die Mädchen|die Mädchens;die Mädchenen|-chen → keine Endung
tr|Schreib den Satz im Plural.|Das Kind spielt.|Die Kinder spielen.|The children are playing.|Plural: die + Plural-Nomen + Verb im Plural
order|Meine Freunde wohnen in Berlin.|My friends live in Berlin.|der Freund → die Freunde
`},
{ id: 'a1_neg', lv: 'A1', t: 'Negation: nicht und kein', en: 'kein negates nouns with ein or without an article; nicht negates everything else (verbs, adjectives, nouns with der/die/das, names).', learn: `
<p><b>kein</b> verneint Nomen mit unbestimmtem Artikel (ein/eine) oder ohne Artikel. Es hat die Endungen wie „ein“: <i>kein Hund, keine Katze, kein Auto, keine Kinder</i>; im Akkusativ maskulin: <b>keinen</b>.</p>
<ex>Ich habe ein Auto. → Ich habe kein Auto.|I have a car. → I don't have a car.</ex>
<ex>Er trinkt Kaffee. → Er trinkt keinen Kaffee.|He drinks coffee. → He doesn't drink coffee.</ex>
<p><b>nicht</b> verneint Verben, Adjektive, Adverbien, Nomen mit bestimmtem Artikel oder Possessivartikel, Namen.</p>
<ex>Ich komme heute nicht.|I'm not coming today.</ex>
<ex>Das Essen ist nicht teuer.|The food isn't expensive.</ex>
<h4>Position von nicht</h4>
<p>Am Satzende, wenn man das ganze Verb verneint. Aber <b>vor</b> Adjektiven, Präpositionalergänzungen, trennbaren Präfixen und dem zweiten Verbteil: <i>Ich wohne nicht in Berlin. Ich rufe dich nicht an. Ich kann nicht schwimmen.</i></p>`, ex: `
mc|Ich habe [keine] Zeit.|nicht;kein;keinen|I don't have time.|die Zeit, ohne Artikel → keine
mc|Er hat [keinen] Bruder.|kein;keine;nicht|He doesn't have a brother.|Akkusativ maskulin → keinen
mc|Das ist [nicht] mein Handy.|kein;keine;keinen|That isn't my mobile.|Possessivartikel → nicht
mc|Das Wetter ist [nicht] gut.|kein;keine;keines|The weather isn't good.|Adjektiv → nicht
mc|Wir haben [keine] Kinder.|kein;nicht;keinen|We don't have any children.|Plural → keine
mc|Ich trinke [kein] Bier.|keine;keinen;nicht|I don't drink beer.|das Bier → kein
mc|Sie wohnt [nicht] in München.|kein;keine;keinen|She doesn't live in Munich.|Ort/Präposition → nicht
gap|Das ist [kein] Problem.|kein/nicht|That's no problem.|ein Problem → kein Problem
gap|Ich verstehe das [nicht].|kein/nicht|I don't understand that.|Verb verneint → nicht am Ende
gap|Hast du [keinen] Hunger?|kein/nicht|Aren't you hungry?|der Hunger, Akkusativ → keinen
gap|Er kommt heute [nicht].|kein/nicht|He isn't coming today.|Verb verneint → nicht
pick|Welcher Satz ist richtig?|Ich kann nicht schwimmen.|Ich kann schwimmen nicht.;Ich nicht kann schwimmen.|nicht vor dem Infinitiv am Ende
tr|Verneine den Satz.|Ich habe ein Fahrrad.|Ich habe kein Fahrrad.|I don't have a bike.|ein → kein
tr|Verneine den Satz.|Ich kenne den Mann.|Ich kenne den Mann nicht.|I don't know the man.|bestimmter Artikel → nicht am Ende
tr|Verneine den Satz.|Sie kauft Milch.|Sie kauft keine Milch.|She isn't buying milk.|ohne Artikel → kein
order|Ich rufe dich morgen nicht an.|I won't call you tomorrow.|nicht vor dem trennbaren Präfix
`},
{ id: 'a1_akk', lv: 'A1', t: 'Akkusativ', en: 'The accusative marks the direct object. Only the masculine changes: der → den, ein → einen, kein → keinen.', learn: `
<p>Das <b>Subjekt</b> steht im Nominativ (Wer? Was?). Das <b>direkte Objekt</b> steht im Akkusativ (Wen? Was?). Viele Verben brauchen den Akkusativ: <i>haben, kaufen, brauchen, suchen, sehen, essen, trinken, besuchen, es gibt …</i></p>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>
<tr><td>Nominativ</td><td>der / ein / kein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Akkusativ</td><td><b>den / einen / keinen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr></table>
<p>Nur das <b>Maskulinum</b> ändert sich!</p>
<ex>Der Mann kauft einen Tisch.|The man is buying a table.</ex>
<ex>Ich sehe den Hund, die Katze und das Pferd.|I see the dog, the cat and the horse.</ex>
<ex>Es gibt hier keinen Supermarkt.|There's no supermarket here.</ex>
<p>Auch Personalpronomen haben Akkusativformen: <b>mich, dich, ihn, sie, es, uns, euch, sie/Sie</b>: <i>Ich liebe dich. Kennst du ihn?</i></p>`, ex: `
mc|Ich kaufe [einen] Kuchen.|ein;eine;einem|I'm buying a cake.|der Kuchen, Akkusativ → einen
mc|Wir besuchen [den] Onkel.|der;dem;des|We're visiting our uncle.|der → den
mc|Er trinkt [eine] Cola.|einen;ein;einer|He's drinking a cola.|feminin: keine Änderung
mc|Hast du [ein] Auto?|einen;eine;einem|Do you have a car?|neutral: keine Änderung
mc|Es gibt hier [keinen] Park.|kein;keine;keinem|There's no park here.|es gibt + Akkusativ
mc|Kennst du [ihn]? – Ja, das ist Tom.|er;ihm;sein|Do you know him? – Yes, that's Tom.|er → ihn
mc|Ich liebe [dich].|du;dir;dein|I love you.|du → dich
gap|Ich brauche [einen] Stift.|ein-, der Stift|I need a pen.|der → einen
gap|Siehst du [den] Bus?|d-, der Bus|Can you see the bus?|der → den
gap|Sie sucht [ihren] Schlüssel.|ihr-, der Schlüssel|She's looking for her key.|Possessivartikel maskulin Akk: -en
gap|Wir haben [keinen] Fernseher.|kein-, der Fernseher|We don't have a TV.|der → keinen
gap|Besuchst du [uns] morgen?|wir|Are you visiting us tomorrow?|wir → uns
pick|Welcher Satz ist richtig?|Ich esse einen Apfel.|Ich esse ein Apfel.;Ich esse einem Apfel.|der Apfel, Akkusativ → einen
tr|Schreib mit „der Salat“.|Ich bestelle die Suppe.|Ich bestelle den Salat.|I'm ordering the salad.|der → den
tr|Ersetze das Nomen durch ein Pronomen.|Ich rufe den Chef an.|Ich rufe ihn an.|I'm calling him.|den Chef → ihn
order|Meine Schwester hat einen Hund.|My sister has a dog.|haben + Akkusativ
`},
{ id: 'a1_poss', lv: 'A1', t: 'Possessivartikel: mein, dein, sein …', en: 'Possessive articles (my, your, his …) take the same endings as ein/kein.', learn: `
<table class="gt"><tr><th>Person</th><th>Possessiv</th><th>Person</th><th>Possessiv</th></tr>
<tr><td>ich</td><td>mein</td><td>wir</td><td>unser</td></tr><tr><td>du</td><td>dein</td><td>ihr</td><td>euer</td></tr>
<tr><td>er / es</td><td>sein</td><td>sie (Pl.)</td><td>ihr</td></tr><tr><td>sie (she)</td><td>ihr</td><td>Sie</td><td>Ihr</td></tr></table>
<p>Die Endung hängt vom Nomen ab (wie bei <b>ein/kein</b>):</p>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>
<tr><td>Nom.</td><td>mein Bruder</td><td>mein<b>e</b> Schwester</td><td>mein Kind</td><td>mein<b>e</b> Eltern</td></tr>
<tr><td>Akk.</td><td>mein<b>en</b> Bruder</td><td>mein<b>e</b> Schwester</td><td>mein Kind</td><td>mein<b>e</b> Eltern</td></tr></table>
<p><b>euer</b> verliert das e mit Endung: <i>eure Mutter, euren Vater</i>.</p>
<ex>Das ist Maria. Ihr Bruder heißt Paul.|That's Maria. Her brother is called Paul.</ex>
<ex>Herr Weber, ist das Ihr Koffer?|Mr Weber, is this your suitcase?</ex>`, ex: `
mc|Das ist [meine] Mutter.|mein;meinen;meiner|That's my mother.|feminin → meine
mc|Peter und [seine] Frau wohnen in Bonn.|ihre;sein;seinen|Peter and his wife live in Bonn.|er → sein; feminin → seine
mc|Anna besucht [ihren] Vater.|ihr;seinen;ihre|Anna is visiting her father.|sie → ihr; der Vater Akk → ihren
mc|Kinder, wo sind [eure] Schuhe?|euere;euer;euren|Children, where are your shoes?|euer + e → eure
mc|Frau Schmidt, ist das [Ihr] Auto?|ihr;Ihre;dein|Ms Schmidt, is this your car?|Sie → Ihr (groß)
mc|Wir verkaufen [unser] Haus.|unseren;unsere;unserem|We're selling our house.|neutral Akk: keine Endung
gap|Wie heißt [dein] Hund?|du|What's your dog called?|der Hund, Nom → dein
gap|Ich suche [meinen] Schlüssel.|ich|I'm looking for my key.|der Schlüssel, Akk → meinen
gap|Tom liebt [seine] Katze.|er|Tom loves his cat.|er → sein; feminin → seine
gap|Die Kinder suchen den Ball. Wo ist [ihr] Ball?|sie (Plural)|The children are looking for the ball. Where is their ball?|sie (Plural) → ihr; der Ball, Nominativ → ihr
gap|Wann kommen [unsere] Gäste?|wir|When are our guests coming?|Plural → unsere
pick|Welcher Satz ist richtig?|Lisa ruft ihre Freundin an.|Lisa ruft seine Freundin an.;Lisa ruft ihr Freundin an.|Lisa = sie → ihre
tr|Schreib mit „er“.|Ich besuche meine Oma.|Er besucht seine Oma.|He's visiting his grandma.|er → sein-
tr|Schreib mit „wir“.|Ich vermisse meinen Hund.|Wir vermissen unseren Hund.|We miss our dog.|wir → unser-
order|Ist das dein neues Fahrrad?|Is that your new bike?|Ja/Nein-Frage
`},
{ id: 'a1_modal', lv: 'A1', t: 'Modalverben', en: 'Modal verbs (können, müssen, wollen, dürfen, sollen, möchten, mögen): the modal is in position 2, the infinitive goes to the end.', learn: `
<table class="gt"><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th><th>möchten</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td><td>möchtest</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td><td>sollt</td><td>möchtet</td></tr>
<tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr></table>
<p>ich und er/sie/es haben <b>keine Endung</b> (außer möchte). Die Bedeutung: <b>können</b> = Fähigkeit/Möglichkeit, <b>müssen</b> = Notwendigkeit, <b>wollen</b> = Plan/starker Wunsch, <b>möchten</b> = höflicher Wunsch, <b>dürfen</b> = Erlaubnis, <b>sollen</b> = Auftrag/Rat einer anderen Person.</p>
<p><b>Satzklammer:</b> Modalverb auf Position 2, Infinitiv am Ende.</p>
<ex>Ich kann gut schwimmen.|I can swim well.</ex>
<ex>Hier darf man nicht rauchen.|You're not allowed to smoke here.</ex>
<ex>Der Arzt sagt, ich soll mehr schlafen.|The doctor says I should sleep more.</ex>
<p class="muted small"><b>nicht müssen</b> = nicht nötig (don't have to). <b>nicht dürfen</b> = verboten (mustn't).</p>`, ex: `
mc|[Kannst] du Gitarre spielen?|Kann;Könnt;Können|Can you play the guitar?|können: du kannst
mc|Er [muss] heute lange arbeiten.|müsst;musst;müssen|He has to work late today.|er → muss (keine Endung)
mc|Ich [möchte] einen Tee, bitte.|möchtet;möchtest;mag|I'd like a tea, please.|höflicher Wunsch: ich möchte
mc|Hier [darf] man nicht parken.|kann;soll;will|You're not allowed to park here.|Verbot → nicht dürfen
mc|Du [musst] nicht kommen, wenn du keine Zeit hast.|darfst;sollst;willst|You don't have to come if you don't have time.|nicht nötig → nicht müssen
mc|Der Chef sagt, wir [sollen] pünktlich sein.|müssen;wollen;dürfen|The boss says we should be on time.|Auftrag einer anderen Person → sollen
mc|Ihr [wollt] nach Spanien fahren?|willst;will;wollen|You (all) want to go to Spain?|ihr → wollt
gap|Wir [können] morgen nicht kommen.|können|We can't come tomorrow.|wir → können
gap|[Darf] ich das Fenster öffnen?|dürfen|May I open the window?|Erlaubnis: ich darf
gap|Sie [will] Ärztin werden.|wollen|She wants to become a doctor.|sie → will
gap|Ihr [müsst] leise sein.|müssen|You (all) must be quiet.|ihr → müsst
order|Ich muss heute früh aufstehen.|I have to get up early today.|Modalverb Position 2, Infinitiv am Ende
order|Kannst du mir bitte helfen?|Can you help me, please?|Ja/Nein-Frage: Modalverb zuerst, Infinitiv am Ende
tr|Benutze „wollen“.|Ich lerne Japanisch.|Ich will Japanisch lernen.|I want to learn Japanese.|Modalverb Position 2, Infinitiv am Ende
tr|Benutze „können“.|Er spricht gut Englisch.|Er kann gut Englisch sprechen.|He can speak English well.|Infinitiv am Ende
pick|Welcher Satz ist richtig?|Wir möchten ein Zimmer reservieren.|Wir möchten reservieren ein Zimmer.;Wir möchten ein Zimmer reserviert.|Infinitiv am Ende
`},
{ id: 'a1_trenn', lv: 'A1', t: 'Trennbare Verben', en: 'Separable verbs (anrufen, aufstehen, einkaufen …): the prefix goes to the end of the sentence; with modal verbs it stays together.', learn: `
<p>Viele Verben haben ein betontes Präfix, das sich im Präsens <b>trennt</b> und ans Satzende geht: <b>ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-</b> …</p>
<table class="gt"><tr><th>Infinitiv</th><th>Aussage</th><th>Frage</th></tr>
<tr><td>auf|stehen</td><td>Ich <b>stehe</b> um 7 Uhr <b>auf</b>.</td><td><b>Stehst</b> du früh <b>auf</b>?</td></tr>
<tr><td>ein|kaufen</td><td>Wir <b>kaufen</b> im Supermarkt <b>ein</b>.</td><td>Wo <b>kauft</b> ihr <b>ein</b>?</td></tr>
<tr><td>an|rufen</td><td>Sie <b>ruft</b> ihre Mutter <b>an</b>.</td><td><b>Rufst</b> du mich <b>an</b>?</td></tr></table>
<p>Mit Modalverb bleibt das Verb zusammen am Ende: <i>Ich muss morgen früh <b>aufstehen</b>.</i></p>
<p><b>Untrennbar</b> sind die Präfixe <b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b> (unbetont): <i>Ich <b>verstehe</b> das. Er <b>bezahlt</b> die Rechnung.</i></p>
<ex>Der Film fängt um acht Uhr an.|The film starts at eight o'clock.</ex>
<ex>Kommst du mit?|Are you coming along?</ex>`, ex: `
order|Ich stehe um sechs Uhr auf.|I get up at six.|Präfix ans Ende
order|Wann fängt der Unterricht an?|When does the lesson start?|W-Frage: Verb Pos. 2, Präfix am Ende
order|Ich will heute Abend fernsehen.|I want to watch TV tonight.|Mit Modalverb: Infinitiv zusammen am Ende
mc|Er ruft seine Freundin [an].|auf;mit;ein|He calls his girlfriend.|anrufen
mc|Wir kaufen am Samstag [ein].|an;auf;aus|We do our shopping on Saturday.|einkaufen
pick|Welcher Satz ist richtig?|Der Zug kommt um 10 Uhr an.|Der Zug ankommt um 10 Uhr.;Der Zug kommt an um 10 Uhr.|ankommen: kommt … an (Präfix ans Satzende)
mc|Ich [verstehe] die Frage nicht.|stehe … ver;versteht;stehe ver|I don't understand the question.|ver- ist untrennbar
gap|Machst du bitte das Fenster [zu]?|zumachen|Can you close the window, please?|zumachen: Präfix am Ende
gap|Wann [stehst] du am Sonntag auf?|aufstehen|When do you get up on Sundays?|du → stehst … auf
gap|Sie [bezahlt] immer mit Karte.|bezahlen|She always pays by card.|be- ist untrennbar
gap|Kannst du mich morgen [anrufen]?|anrufen|Can you call me tomorrow?|Mit Modalverb: zusammen am Ende
tr|Bilde einen Satz im Präsens.|ich / am Wochenende / aufräumen / mein Zimmer|Ich räume am Wochenende mein Zimmer auf. // Am Wochenende räume ich mein Zimmer auf.|I tidy my room at the weekend.|Präfix ans Ende
tr|Schreib den Satz mit „müssen“.|Ich kaufe heute ein.|Ich muss heute einkaufen.|I have to go shopping today.|Mit Modalverb zusammen am Ende
pick|Welcher Satz ist richtig?|Er sieht jeden Abend fern.|Er fernsieht jeden Abend.;Er sieht fern jeden Abend.|Präfix ans Satzende
pick|Welcher Satz ist richtig?|Ich erzähle dir eine Geschichte.|Ich zähle dir eine Geschichte er.;Ich erzählt dir eine Geschichte.|er- ist untrennbar
`},
{ id: 'a1_imp', lv: 'A1', t: 'Imperativ', en: 'The imperative for du (Komm!), ihr (Kommt!) and Sie (Kommen Sie!). Requests sound polite with bitte, mal, doch.', learn: `
<table class="gt"><tr><th>Form</th><th>Bildung</th><th>kommen</th><th>nehmen</th><th>anrufen</th></tr>
<tr><td>du</td><td>du-Form ohne -st, ohne „du“</td><td>Komm!</td><td><b>Nimm</b>!</td><td>Ruf an!</td></tr>
<tr><td>ihr</td><td>ihr-Form ohne „ihr“</td><td>Kommt!</td><td>Nehmt!</td><td>Ruft an!</td></tr>
<tr><td>Sie</td><td>Infinitiv + Sie</td><td>Kommen Sie!</td><td>Nehmen Sie!</td><td>Rufen Sie an!</td></tr></table>
<p>Bei <b>e → i/ie</b> bleibt der Wechsel: <i>Gib! Lies! Sprich!</i> Bei <b>a → ä</b> nicht: <i>Fahr! Schlaf!</i></p>
<p>Stamm auf -t/-d: <i>Warte! Arbeite!</i> <b>sein</b>: <i>Sei leise! Seid ruhig! Seien Sie pünktlich!</i></p>
<p>Mit <b>bitte, mal, doch</b> klingt es freundlicher: <i>Komm doch mal vorbei! Setzen Sie sich bitte!</i></p>
<ex>Mach bitte das Licht aus!|Please turn off the light!</ex>
<ex>Lies den Text!|Read the text!</ex>
<ex>Fahren Sie geradeaus!|Drive straight on!</ex>`, ex: `
mc|[Komm] bitte her!|Kommst;Kommt du;Komme du|Come here, please!|du-Imperativ: ohne -st, ohne du
mc|[Lies] den Satz vor!|Les;Lese;Liest|Read the sentence aloud!|e → ie bleibt: lies
mc|[Fahr] nicht so schnell!|Fähr;Fährst;Fahrst|Don't drive so fast!|a → ä fällt weg: fahr
mc|Kinder, [seid] bitte leise!|sind;seien;sei|Children, please be quiet!|sein, ihr-Form: seid
mc|Herr Braun, [nehmen Sie] bitte Platz!|nimm;nehmt;Sie nehmen|Mr Braun, please take a seat!|Sie-Form: Infinitiv + Sie
mc|[Gib] mir bitte das Salz!|Geb;Gebe;Gibst|Please pass me the salt!|e → i bleibt: gib
gap|[Warte] mal kurz!|warten, du|Wait a moment!|Stamm auf -t: warte
gap|[Hilf] mir bitte!|helfen, du|Help me, please!|e → i: hilf
gap|[Sprecht] bitte langsamer!|sprechen, ihr|Please speak more slowly (you all)!|ihr-Form ohne ihr
gap|[Sei] nicht traurig!|sein, du|Don't be sad!|sein: sei
tr|Mach einen Imperativ (du).|Du rufst mich morgen an.|Ruf mich morgen an!|Call me tomorrow!|Präfix ans Ende
tr|Mach einen Imperativ (Sie).|Sie öffnen das Fenster.|Öffnen Sie das Fenster!|Open the window!|Sie-Form: Verb + Sie
tr|Mach einen Imperativ (ihr).|Ihr macht die Hausaufgaben.|Macht die Hausaufgaben!|Do your homework!|ihr-Form ohne ihr
order|Schreib mir bitte eine Nachricht!|Please send me a message!|Imperativ zuerst
pick|Welcher Satz ist richtig?|Iss nicht so viel Schokolade!|Esse nicht so viel Schokolade!;Isst nicht so viel Schokolade!|essen: iss
`},
{ id: 'a1_zeit', lv: 'A1', t: 'Zeitangaben: am, um, im, von … bis', en: 'Time prepositions: um (clock time), am (days, dates, parts of the day), im (months, seasons), von … bis, ab, seit.', learn: `
<table class="gt"><tr><th>Präposition</th><th>wofür</th><th>Beispiel</th></tr>
<tr><td><b>um</b></td><td>Uhrzeit</td><td>um 8 Uhr, um halb drei</td></tr>
<tr><td><b>am</b></td><td>Tage, Datum, Tageszeiten, Wochenende</td><td>am Montag, am 3. Mai, am Abend, am Wochenende</td></tr>
<tr><td><b>im</b></td><td>Monate, Jahreszeiten</td><td>im Januar, im Sommer</td></tr>
<tr><td><b>in der</b></td><td>Woche, Nacht</td><td>in der Woche, in der Nacht</td></tr>
<tr><td><b>von … bis</b></td><td>Anfang und Ende</td><td>von 9 bis 17 Uhr, von Montag bis Freitag</td></tr>
<tr><td><b>ab</b></td><td>Anfang in der Zukunft</td><td>ab Montag, ab 10 Uhr</td></tr>
<tr><td><b>seit</b></td><td>Anfang in der Vergangenheit, dauert noch</td><td>seit drei Jahren (+ Dativ)</td></tr></table>
<p>Jahreszahlen <b>ohne</b> Präposition oder mit „im Jahr“: <i>2020 / im Jahr 2020</i> (nicht „in 2020“).</p>
<ex>Der Kurs ist am Dienstag um 18 Uhr.|The course is on Tuesday at 6 pm.</ex>
<ex>Ich wohne seit zwei Jahren in Deutschland.|I've been living in Germany for two years.</ex>
<ex>Im Winter fahren wir Ski.|In winter we go skiing.</ex>`, ex: `
mc|Der Film beginnt [um] 20 Uhr.|am;im;in|The film starts at 8 pm.|Uhrzeit → um
mc|Wir treffen uns [am] Freitag.|um;im;in|We're meeting on Friday.|Tag → am
mc|[Im] August haben wir Urlaub.|Am;Um;In der|We have our holiday in August.|Monat → im
mc|Ich arbeite [von] Montag bis Freitag.|ab;seit;um|I work from Monday to Friday.|von … bis
mc|Ich lerne [seit] einem Jahr Deutsch.|ab;vor;von|I've been learning German for a year.|Beginn in der Vergangenheit, dauert noch → seit
mc|[Ab] nächster Woche habe ich Urlaub.|Seit;Von;Um|From next week I'm on holiday.|Beginn in der Zukunft → ab
mc|[In der] Nacht schlafe ich schlecht.|Am;Im;Um|I sleep badly at night.|Nacht → in der Nacht
mc|Er ist [am] 5. Mai geboren.|im;um;in|He was born on 5 May.|Datum → am
gap|Was machst du [am] Wochenende?|Präposition|What are you doing at the weekend?|Wochenende → am
gap|Der Laden ist von 9 [bis] 20 Uhr geöffnet.|Präposition|The shop is open from 9 am to 8 pm.|von … bis
gap|[Im] Frühling blühen die Blumen.|Präposition + Artikel|Flowers bloom in spring.|Jahreszeit → im
gap|Wir essen [um] halb eins.|Präposition|We eat at half past twelve.|Uhrzeit → um
pick|Welcher Satz ist richtig?|Ich bin 1995 geboren.|Ich bin in 1995 geboren.;Ich bin am 1995 geboren.|Jahreszahl ohne Präposition
pick|Welcher Satz ist richtig?|Am Abend sehe ich fern.|Im Abend sehe ich fern.;Um Abend sehe ich fern.|Tageszeit → am (aber: in der Nacht)
order|Um neun Uhr beginnt der Kurs.|The course starts at nine.|Zeit auf Position 1 → Verb auf Position 2
`}
);
