// Grammatik-Kurs B2. Format of lessons and exercise lines: see the comment above GK in js/app.js.
window.GK = window.GK || [];
GK.push(
{ id: 'b2_passiv', lv: 'B2', t: 'Passiv mit Modalverben, Perfekt und Zustandspassiv', en: 'Passive with modal verbs (muss repariert werden), passive in the perfect (ist … worden), and the state passive (ist geöffnet).', learn: `
<table class="gt"><tr><th>Form</th><th>Bildung</th><th>Beispiel</th></tr>
<tr><td>Passiv mit Modalverb (Präsens)</td><td>Modalverb + Partizip II + <b>werden</b></td><td>Das Auto <b>muss</b> repariert <b>werden</b>.</td></tr>
<tr><td>Passiv mit Modalverb (Präteritum)</td><td>Modalverb (Prät.) + Partizip II + werden</td><td>Das Auto <b>musste</b> repariert werden.</td></tr>
<tr><td>Perfekt Passiv</td><td>sein + Partizip II + <b>worden</b></td><td>Das Auto <b>ist</b> repariert <b>worden</b>.</td></tr>
<tr><td>Plusquamperfekt Passiv</td><td>war + Partizip II + worden</td><td>Das Auto <b>war</b> repariert worden.</td></tr>
<tr><td>Zustandspassiv</td><td>sein + Partizip II</td><td>Das Auto <b>ist</b> repariert. (Ergebnis)</td></tr></table>
<p><b>Vorgangspassiv</b> (werden) = Prozess: <i>Die Tür wird geöffnet.</i> <b>Zustandspassiv</b> (sein) = Resultat: <i>Die Tür ist geöffnet.</i></p>
<p>Im Nebensatz steht das konjugierte Verb am Ende: <i>…, weil das Auto repariert werden <b>muss</b> / repariert worden <b>ist</b>.</i></p>
<ex>Der Antrag muss bis Freitag eingereicht werden.|The application must be submitted by Friday.</ex>
<ex>Die Rechnung ist schon bezahlt worden.|The bill has already been paid.</ex>
<ex>Das Geschäft ist sonntags geschlossen.|The shop is closed on Sundays.</ex>`, ex: `
mc|Die Formulare müssen bis Montag ausgefüllt [werden].|worden;wurden;sein|The forms must be filled in by Monday.|Modalverb + Partizip + werden
mc|Der Dieb ist gestern verhaftet [worden].|geworden;werden;wurde|The thief was arrested yesterday.|Perfekt Passiv: ist … worden
mc|Das Fenster [ist] schon geöffnet – du musst es nicht aufmachen.|wird;wurde;werden|The window is already open – you don't need to open it.|Ergebnis → Zustandspassiv (sein)
mc|Die Brücke [konnte] nicht rechtzeitig fertiggestellt werden.|könnte;kann;konnten|The bridge couldn't be completed in time.|Präteritum: konnte
mc|Ich glaube, dass das Paket schon abgeschickt worden [ist].|wird;wurde;hat|I think the parcel has already been sent.|Nebensatz: ist am Ende
mc|Als wir ankamen, [war] das Essen schon serviert worden.|ist;wurde;hatte|When we arrived the food had already been served.|Plusquamperfekt Passiv: war … worden
gap|Das Problem muss sofort [gelöst] werden.|lösen|The problem must be solved immediately.|Partizip II vor werden
gap|Hier darf nicht geparkt [werden].|werden/worden|Parking is not permitted here.|Modalverb + Partizip + werden
gap|Die Wohnung ist frisch [gestrichen] worden.|streichen|The flat has been freshly painted.|streichen → gestrichen
gap|Der Tisch [ist] gedeckt, wir können essen.|sein/werden|The table is laid, we can eat.|Zustand → ist
gap|Die Tests sind noch nicht [korrigiert] worden.|korrigieren|The tests haven't been marked yet.|-ieren → korrigiert
tr|Schreib den Satz im Passiv mit Modalverb.|Man muss die Rechnung bezahlen.|Die Rechnung muss bezahlt werden.|The bill must be paid.|muss + Partizip + werden
tr|Schreib den Satz im Perfekt Passiv.|Man hat das Gebäude renoviert.|Das Gebäude ist renoviert worden.|The building has been renovated.|ist + Partizip + worden
tr|Schreib den Satz im Passiv mit Modalverb (Präteritum).|Man konnte den Fehler nicht finden.|Der Fehler konnte nicht gefunden werden.|The error couldn't be found.|konnte + Partizip + werden
pick|Welcher Satz ist richtig?|Der Vertrag ist gestern unterschrieben worden.|Der Vertrag ist gestern unterschrieben geworden.;Der Vertrag hat gestern unterschrieben worden.|Perfekt Passiv: worden (nicht geworden)
order|Die Straße muss dringend repariert werden.|The road urgently needs to be repaired.|Modalverb Pos. 2, Partizip + werden am Ende
`},
{ id: 'b2_passersatz', lv: 'B2', t: 'Passiversatzformen', en: 'Alternatives to the passive: man, sich lassen + infinitive, sein + zu + infinitive, adjectives in -bar/-lich.', learn: `
<p>Statt Passiv sagt man oft:</p>
<table class="gt"><tr><th>Form</th><th>Bedeutung</th><th>Beispiel</th><th>= Passiv</th></tr>
<tr><td><b>man</b> + Aktiv</td><td>neutral</td><td>Man repariert das Auto.</td><td>Das Auto wird repariert.</td></tr>
<tr><td><b>sich lassen</b> + Infinitiv</td><td>kann … werden</td><td>Das Problem lässt sich lösen.</td><td>Das Problem kann gelöst werden.</td></tr>
<tr><td><b>sein + zu</b> + Infinitiv</td><td>kann oder muss … werden</td><td>Der Antrag ist bis Montag abzugeben.</td><td>… muss abgegeben werden.</td></tr>
<tr><td>Adjektiv auf <b>-bar / -lich</b></td><td>kann … werden</td><td>Das Wasser ist trinkbar. Das ist unverständlich.</td><td>… kann getrunken / nicht verstanden werden.</td></tr></table>
<ex>Die Tür lässt sich nicht öffnen.|The door can't be opened.</ex>
<ex>Die Medikamente sind kühl zu lagern.|The medicine must be stored in a cool place.</ex>
<ex>Diese Aufgabe ist leicht lösbar.|This task is easy to solve.</ex>`, ex: `
mc|Das Fenster [lässt] sich nicht schließen.|ist;wird;kann|The window can't be closed.|sich lassen = kann … werden
mc|Die Rechnung ist innerhalb von 14 Tagen [zu bezahlen].|bezahlen;bezahlt;zu bezahlt|The invoice must be paid within 14 days.|sein + zu + Infinitiv
mc|Seine Schrift ist kaum [lesbar].|lesend;lesbarlich;gelesen|His handwriting is barely legible.|-bar = kann gelesen werden
mc|Hier [spricht] man Deutsch.|sprecht;wird;spreche|German is spoken here.|man + Verb (3. Person Singular)
mc|Diese Frage ist leider nicht [zu beantworten].|beantworten;zu beantwortet;beantwortbar zu|Unfortunately this question can't be answered.|sein + zu + Infinitiv = kann nicht … werden
gap|Das Problem [lässt] sich leicht lösen.|lassen|The problem can easily be solved.|es → lässt
gap|Der Fehler ist leicht [vermeidbar].|vermeiden + -bar|The mistake is easily avoidable.|kann vermieden werden
gap|Die Anweisungen sind genau zu [befolgen].|befolgen|The instructions must be followed exactly.|sein + zu + Infinitiv
gap|Das ist doch [unglaublich]!|glauben, Adjektiv mit un- und -lich|That's unbelievable!|kann nicht geglaubt werden
gap|Die Kosten lassen sich nicht genau [berechnen].|berechnen|The costs can't be calculated exactly.|sich lassen + Infinitiv
tr|Schreib mit „sich lassen“.|Die Wohnung kann leicht geheizt werden.|Die Wohnung lässt sich leicht heizen.|The flat is easy to heat.|kann … werden → lässt sich + Infinitiv
tr|Schreib mit „sein + zu“.|Die Formulare müssen vollständig ausgefüllt werden.|Die Formulare sind vollständig auszufüllen.|The forms must be filled in completely.|trennbar: auszufüllen
tr|Schreib mit einem Adjektiv auf „-bar“.|Das Gerät kann man nicht reparieren.|Das Gerät ist nicht reparierbar.|The device can't be repaired.|-bar = kann … werden
pick|Welcher Satz bedeutet: „Der Vertrag muss unterschrieben werden“?|Der Vertrag ist zu unterschreiben.|Der Vertrag lässt sich unterschreiben.;Der Vertrag ist unterschreibbar.|sein + zu kann „müssen“ bedeuten
order|Dieses Problem lässt sich nur schwer lösen.|This problem is difficult to solve.|sich lassen + Infinitiv am Ende
`},
{ id: 'b2_k2verg', lv: 'B2', t: 'Konjunktiv II der Vergangenheit', en: 'Unreal past: hätte/wäre + past participle (If I had known …). With modal verbs: hätte + infinitive + modal infinitive (hätte kommen müssen).', learn: `
<p>Irreales in der Vergangenheit (es ist <b>nicht</b> passiert): <b>hätte / wäre + Partizip II</b>.</p>
<ex>Wenn ich das gewusst hätte, wäre ich früher gekommen.|If I had known that, I would have come earlier.</ex>
<ex>Ich hätte gern mitgefeiert.|I would have liked to celebrate with you.</ex>
<p><b>Mit Modalverb</b> (doppelter Infinitiv): <b>hätte</b> + Infinitiv + Modalverb im Infinitiv:</p>
<ex>Du hättest mich anrufen sollen.|You should have called me.</ex>
<ex>Wir hätten früher losfahren müssen.|We should have set off earlier. (lit. would have had to)</ex>
<p>Im Nebensatz steht <b>hätte vor</b> dem doppelten Infinitiv: <i>…, weil ich das hätte wissen müssen.</i></p>
<p><b>Ohne wenn</b>: Verb zuerst: <i>Hätte ich das gewusst, wäre ich gekommen.</i> Auch: <b>als ob</b> + Konjunktiv II: <i>Er tut so, als ob er nichts gehört hätte.</i></p>`, ex: `
mc|Wenn du früher aufgestanden [wärst], hättest du den Bus bekommen.|hättest;würdest;bist|If you had got up earlier you would have caught the bus.|aufstehen → sein → wärst
mc|Ich [hätte] dir gern geholfen.|wäre;würde;hatte|I would have liked to help you.|helfen → haben → hätte
mc|Wenn wir mehr Zeit gehabt hätten, [wären] wir länger geblieben.|hätten;würden;waren|If we'd had more time, we would have stayed longer.|bleiben → sein → wären
mc|Du hättest mir das früher sagen [sollen].|gesollt;sollst;zu sagen|You should have told me earlier.|doppelter Infinitiv: sagen sollen
mc|[Hätte] ich das gewusst, wäre ich nicht gekommen.|Wäre;Hatte;Würde|Had I known that, I wouldn't have come.|ohne wenn: Verb zuerst
mc|Er tut so, als ob er nichts gesehen [hätte].|habe;hat;wäre|He acts as if he hadn't seen anything.|als ob + Konjunktiv II
gap|Wenn es nicht geregnet [hätte], wären wir an den Strand gegangen.|haben/sein|If it hadn't rained, we would have gone to the beach.|regnen → haben
gap|Fast [wäre] ich hingefallen!|haben/sein|I almost fell over!|fallen → sein; fast + Konj. II
gap|Wir hätten das Problem früher erkennen [müssen].|müssen|We should have recognised the problem earlier.|doppelter Infinitiv
gap|An deiner Stelle [hätte] ich das Angebot angenommen.|haben/sein|In your place I would have accepted the offer.|annehmen → haben
gap|Ohne deine Hilfe [wäre] ich nie fertig geworden.|haben/sein|Without your help I would never have finished.|werden → sein
tr|Mach einen irrealen Satz in der Vergangenheit.|Ich hatte keine Zeit. Ich bin nicht gekommen.|Wenn ich Zeit gehabt hätte, wäre ich gekommen.|If I'd had time, I would have come.|Wenn + hätte/wäre + Partizip
tr|Formuliere einen Vorwurf mit „hättest … sollen“.|Warum hast du nicht angerufen?|Du hättest anrufen sollen.|You should have called.|hätte + Infinitiv + sollen
pick|Welcher Satz ist richtig?|Ich weiß, dass ich mehr hätte lernen müssen.|Ich weiß, dass ich mehr lernen müssen hätte.;Ich weiß, dass ich mehr hätte gelernt gemusst.|Nebensatz: hätte vor dem doppelten Infinitiv
order|Wenn ich das gewusst hätte, hätte ich dich angerufen.|If I had known that, I would have called you.|Wenn-Satz zuerst → Verb, Subjekt
`},
{ id: 'b2_k1', lv: 'B2', t: 'Konjunktiv I: indirekte Rede', en: 'In news and reports, reported speech uses Subjunctive I (er sagt, er sei krank). If Subjunctive I looks like the indicative, use Subjunctive II or würde.', learn: `
<p>In Nachrichten, Berichten und formellen Texten gibt man fremde Aussagen mit dem <b>Konjunktiv I</b> wieder – so bleibt neutral, wer etwas gesagt hat.</p>
<p>Bildung: Infinitivstamm + <b>-e, -est, -e, -en, -et, -en</b>. Wichtig ist vor allem die <b>3. Person Singular</b>: <i>er komme, er habe, er könne, er wisse, er werde</i>. <b>sein</b>: ich sei, du sei(e)st, er sei, wir seien, ihr seiet, sie seien.</p>
<table class="gt"><tr><th>Zeit</th><th>direkt</th><th>indirekt (Konj. I)</th></tr>
<tr><td>Gegenwart</td><td>„Ich bin krank.“</td><td>Er sagt, er <b>sei</b> krank.</td></tr>
<tr><td>Vergangenheit</td><td>„Ich habe gearbeitet / war dort.“</td><td>Er sagt, er <b>habe</b> gearbeitet / <b>sei</b> dort gewesen.</td></tr>
<tr><td>Zukunft</td><td>„Ich werde kommen.“</td><td>Er sagt, er <b>werde</b> kommen.</td></tr></table>
<p><b>Ersatzform:</b> Ist der Konjunktiv I gleich wie der Indikativ (meist im Plural: <i>sie haben</i>), nimmt man <b>Konjunktiv II</b>: <i>Sie sagen, sie <b>hätten</b> keine Zeit.</i></p>
<p>Fragen: <i>Sie fragte, ob er komme / wann er komme.</i> Imperativ: <i>Er sagte, ich <b>solle</b> warten.</i></p>
<ex>Der Minister erklärte, die Lage sei unter Kontrolle.|The minister stated that the situation was under control.</ex>`, ex: `
mc|Sie sagte, sie [sei] sehr müde.|ist;seien;sind|She said she was very tired.|sein, 3. Person → sei
mc|Der Sprecher erklärte, die Firma [habe] keine Probleme.|hat;hätten;haben|The spokesman said the company had no problems.|haben → habe
mc|Er behauptet, er [könne] gut Chinesisch.|kann;konnte;können|He claims he can speak Chinese well.|können → könne
mc|Die Zeugen sagten, sie [hätten] nichts gesehen.|haben;habe;hatten|The witnesses said they had seen nothing.|sie haben = Indikativ → Ersatz: hätten
mc|Laut Polizei [sei] der Täter geflohen.|ist;wäre;habe|According to the police, the perpetrator had fled.|fliehen → sein → sei geflohen
mc|Sie fragte, ob er morgen Zeit [habe].|hat;haben;hatte|She asked whether he had time tomorrow.|er → habe (Konjunktiv I)
gap|Er sagt, er [komme] später.|kommen, Konj. I|He says he'll come later.|kommen → komme
gap|Die Ärztin meinte, ich [solle] mehr trinken.|sollen, Konj. I|The doctor said I should drink more.|Imperativ → solle
gap|Der Kanzler erklärte, er [werde] die Steuern senken.|werden, Konj. I|The chancellor said he would cut taxes.|Zukunft → werde
gap|Sie berichtete, das Hotel [sei] wunderbar gewesen.|sein, Konj. I|She reported that the hotel had been wonderful.|Vergangenheit: sei … gewesen
gap|Er sagt, er [wisse] nichts davon.|wissen, Konj. I|He says he knows nothing about it.|wissen → wisse
tr|Schreib in indirekter Rede (Konj. I): „Sie sagt, …“|„Ich habe keinen Hunger.“|Sie sagt, sie habe keinen Hunger.|She says she isn't hungry.|haben → habe
tr|Schreib in indirekter Rede: „Er sagt, …“|„Ich bin gestern in Paris gewesen.“|Er sagt, er sei gestern in Paris gewesen.|He says he was in Paris yesterday.|Vergangenheit: sei + Partizip
pick|Welcher Satz ist richtig (indirekte Rede)?|Die Kinder sagen, sie hätten Hunger.|Die Kinder sagen, sie haben Hunger gehabt sei.;Die Kinder sagen, sie seien Hunger.|Plural: Konj. I = Indikativ → Konjunktiv II
order|Der Minister sagte, er sei mit dem Ergebnis zufrieden.|The minister said he was satisfied with the result.|indirekte Rede ohne dass: Verb Pos. 2
`},
{ id: 'b2_partizip', lv: 'B2', t: 'Partizip I und II als Adjektiv', en: 'Participles used as adjectives: Partizip I (infinitive + d: das weinende Kind – active, simultaneous) and Partizip II (das gekochte Ei – passive or completed). They take normal adjective endings.', learn: `
<table class="gt"><tr><th></th><th>Bildung</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td><b>Partizip I</b></td><td>Infinitiv + <b>d</b></td><td>aktiv, gleichzeitig (etwas passiert gerade)</td><td>das schlafend<b>e</b> Kind = das Kind, das schläft</td></tr>
<tr><td><b>Partizip II</b></td><td>wie im Perfekt</td><td>passiv oder abgeschlossen</td><td>das gekocht<b>e</b> Ei = das Ei, das gekocht wurde<br>der angekommen<b>e</b> Zug = der Zug, der angekommen ist</td></tr></table>
<p>Partizipien vor einem Nomen bekommen <b>Adjektivendungen</b>: <i>mit kochend<b>em</b> Wasser, ein gestohlen<b>es</b> Fahrrad</i>.</p>
<p>Sie können erweitert werden: <i>das <b>seit Stunden</b> weinende Kind, die <b>gestern</b> gekauften Brötchen</i> (mehr dazu in C1).</p>
<ex>Vorsicht, fahrender Zug!|Caution, moving train!</ex>
<ex>Wir suchen eine möblierte Wohnung.|We're looking for a furnished flat.</ex>`, ex: `
mc|Das [schlafende] Baby ist süß.|geschlafene;schlafte;schlafen|The sleeping baby is sweet.|gleichzeitig, aktiv → Partizip I
mc|Ich esse gern [gekochte] Eier.|kochende;kochte;gekochten|I like eating boiled eggs.|passiv (wurde gekocht) → Partizip II, -e
mc|Gieß [kochendes] Wasser über den Tee.|gekochtes;kochenden;kochend|Pour boiling water over the tea.|kocht gerade → Partizip I, neutral → -es
mc|Die Polizei hat das [gestohlene] Auto gefunden.|stehlende;gestohlen;gestohlenen|The police found the stolen car.|wurde gestohlen → Partizip II
mc|Die [steigenden] Preise machen uns Sorgen.|gestiegene;steigende;steigend|The rising prices worry us.|steigen gerade → Partizip I; die … Preise → -en
mc|Der gerade [angekommene] Zug hat Verspätung gehabt.|ankommende;angekommen;ankommend|The train that has just arrived was delayed.|abgeschlossen → Partizip II
gap|Das ist eine [überzeugende] Idee.|überzeugen, Partizip I|That's a convincing idea.|Partizip I + -e
gap|Wir wohnen in einem [renovierten] Altbau.|renovieren, Partizip II|We live in a renovated old building.|Partizip II + -en (Dativ)
gap|Die [lachenden] Kinder spielen im Garten.|lachen, Partizip I|The laughing children are playing in the garden.|Partizip I + -en (Plural)
gap|Er hat eine [gebrauchte] Waschmaschine gekauft.|brauchen, Partizip II|He bought a second-hand washing machine.|Partizip II + -e
gap|Das ist ein sehr [anstrengender] Job.|anstrengen, Partizip I|That's a very tiring job.|ein + maskulin → -er
tr|Ersetze den Relativsatz durch ein Partizip I.|Die Frau, die lacht, ist meine Chefin.|Die lachende Frau ist meine Chefin.|The laughing woman is my boss.|lachen → lachend + -e
tr|Ersetze den Relativsatz durch ein Partizip II.|Die Fenster, die geputzt wurden, glänzen.|Die geputzten Fenster glänzen.|The cleaned windows are shining.|geputzt + -en
pick|Welcher Ausdruck ist richtig?|der unterschriebene Vertrag|der unterschreibende Vertrag;der unterschriebender Vertrag|Der Vertrag wurde unterschrieben → Partizip II
order|Die wartenden Fahrgäste sind sehr ungeduldig.|The waiting passengers are very impatient.|Partizip I als Adjektiv
`},
{ id: 'b2_zweiteilig', lv: 'B2', t: 'Zweiteilige Konnektoren', en: 'Two-part connectors: sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch, zwar … aber, je … desto, einerseits … andererseits.', learn: `
<table class="gt"><tr><th>Konnektor</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td>sowohl … als auch</td><td>beides (+)</td><td>Er spricht sowohl Englisch als auch Französisch.</td></tr>
<tr><td>nicht nur … sondern auch</td><td>beides, betont</td><td>Sie ist nicht nur klug, sondern auch witzig.</td></tr>
<tr><td>weder … noch</td><td>keins von beiden</td><td>Ich trinke weder Kaffee noch Tee.</td></tr>
<tr><td>entweder … oder</td><td>Alternative (nur eins)</td><td>Entweder kommst du mit oder du bleibst hier.</td></tr>
<tr><td>zwar … aber</td><td>Einschränkung</td><td>Das Hotel ist zwar teuer, aber sehr schön.</td></tr>
<tr><td>einerseits … andererseits</td><td>zwei Seiten</td><td>Einerseits will ich reisen, andererseits fehlt mir das Geld.</td></tr>
<tr><td>je … desto/umso</td><td>Proportion</td><td>Je länger ich warte, desto nervöser werde ich.</td></tr></table>
<p><b>je … desto</b>: je + Komparativ … Verb <b>am Ende</b>, desto + Komparativ + <b>Verb</b> + Subjekt.</p>
<ex>Je mehr ich übe, desto besser spreche ich.|The more I practise, the better I speak.</ex>`, ex: `
mc|Ich mag [sowohl] Hunde als auch Katzen.|weder;entweder;zwar|I like both dogs and cats.|sowohl … als auch
mc|Er hat [weder] Zeit noch Geld.|sowohl;entweder;nicht nur|He has neither time nor money.|weder … noch
mc|[Entweder] wir fahren mit dem Zug oder wir nehmen das Auto.|Weder;Sowohl;Je|Either we take the train or we take the car.|entweder … oder
mc|Die Wohnung ist zwar klein, [aber] sehr gemütlich.|sondern;oder;noch|The flat is small, but very cosy.|zwar … aber
mc|Sie spricht nicht nur Deutsch, [sondern] auch Russisch.|aber;als;oder|She speaks not only German but also Russian.|nicht nur … sondern auch
mc|Je älter man wird, [desto] weniger schläft man.|als;so;dann|The older you get, the less you sleep.|je … desto
mc|Je länger ich warte, desto nervöser [werde ich].|ich werde;werde;ich werden|The longer I wait, the more nervous I get.|desto + Komparativ + Verb + Subjekt
gap|[Einerseits] verdiene ich gut, andererseits habe ich keine Freizeit.|zwei Seiten|On the one hand I earn well, on the other I have no free time.|einerseits … andererseits
gap|Ich habe weder gefrühstückt [noch] zu Mittag gegessen.|weder …|I've had neither breakfast nor lunch.|weder … noch
gap|Er ist sowohl Arzt [als] auch Musiker.|sowohl …|He's both a doctor and a musician.|sowohl … als auch
gap|Je früher wir losfahren, [desto/umso] weniger Stau gibt es.|je …|The earlier we set off, the less traffic there is.|desto oder umso
tr|Verbinde mit „weder … noch“.|Sie spricht kein Englisch. Sie spricht kein Französisch.|Sie spricht weder Englisch noch Französisch.|She speaks neither English nor French.|weder … noch statt zweimal kein
tr|Verbinde mit „je … desto“.|Man lernt viel. Man versteht viel.|Je mehr man lernt, desto mehr versteht man.|The more you learn, the more you understand.|je … Verb am Ende, desto … Verb, Subjekt
pick|Welcher Satz ist richtig?|Je mehr Sport du machst, desto fitter wirst du.|Je mehr Sport du machst, desto fitter du wirst.;Je mehr Sport machst du, desto fitter wirst du.|je: Verb am Ende; desto: Verb vor Subjekt
order|Der Film war zwar lang, aber sehr spannend.|The film was long, but very exciting.|zwar … aber
`},
{ id: 'b2_rel2', lv: 'B2', t: 'Relativsätze: wer, was, wo(r)-, Genitiv', en: 'Advanced relative clauses: wer/was without an antecedent (Wer … , der …), wo(r)+preposition after was/alles/etwas, relative clauses with dessen/deren, and relative clauses referring to the whole sentence.', learn: `
<p><b>wer</b> (Person, allgemein) und <b>was</b> (Sache) ohne Bezugswort: <i><b>Wer</b> Sport macht, (der) lebt gesünder. <b>Was</b> du sagst, stimmt nicht.</i> Wenn die Kasus verschieden sind, braucht man das Demonstrativpronomen: <i><b>Wer</b> mir hilft, <b>dem</b> helfe ich auch.</i></p>
<p><b>was</b> nach: alles, etwas, nichts, vieles, das, Superlativ (das Beste) – und für den <b>ganzen vorherigen Satz</b>: <i>Er hat die Prüfung bestanden, <b>was</b> mich sehr freut.</i></p>
<p><b>wo(r) + Präposition</b> nach was/alles/etwas/nichts und für den ganzen Satz: <i>Das ist etwas, <b>worüber</b> ich mich freue. Er kam zu spät, <b>worüber</b> sie sich ärgerte.</i></p>
<p><b>Genitiv:</b> dessen (m, n), deren (f, Pl): <i>die Autorin, <b>deren</b> Buch ich lese; der Nachbar, <b>dessen</b> Hund bellt</i>. Danach: Adjektiv mit starker Endung (<i>dessen alter Hund</i>).</p>
<ex>Wer zu spät kommt, muss draußen warten.|Whoever comes late has to wait outside.</ex>
<ex>Sie hat mir alles erzählt, was passiert ist.|She told me everything that happened.</ex>`, ex: `
mc|[Wer] viel liest, hat einen großen Wortschatz.|Der;Was;Wen|Whoever reads a lot has a large vocabulary.|Person allgemein → wer
mc|[Was] du gestern gesagt hast, war nicht nett.|Das;Wer;Dass|What you said yesterday wasn't nice.|Sache ohne Bezugswort → was
mc|Er hat mir geholfen, [was] ich sehr nett fand.|das;der;wo|He helped me, which I found very kind.|Bezug auf ganzen Satz → was
mc|Das ist das Einzige, [woran] ich mich erinnere.|an das;an dem;daran|That's the only thing I remember.|nach das Einzige: wo(r) + an
mc|Die Kollegin, [deren] Sohn hier studiert, kommt aus Graz.|dessen;der;denen|The colleague whose son studies here comes from Graz.|Genitiv feminin → deren
mc|[Wem] das Essen nicht schmeckt, der kann etwas anderes bestellen.|Wer;Wen;Was|Anyone who doesn't like the food can order something else.|schmecken + Dativ → wem
gap|Es gibt nichts, [was] ich lieber mache.|Relativpronomen|There's nothing I'd rather do.|nach nichts → was
gap|Der Autor, [dessen] Roman ich lese, bekommt einen Preis.|Relativpronomen|The author whose novel I'm reading is getting a prize.|Genitiv maskulin → dessen
gap|Es hat die ganze Nacht geregnet, [wodurch] der Fluss über die Ufer trat.|wo- + Präposition|It rained all night, which caused the river to burst its banks.|ganzer Satz + durch → wodurch
gap|[Wen] ich einlade, entscheide ich selbst.|Relativpronomen|I decide myself whom I invite.|einladen + Akk → wen
tr|Verbinde mit einem Relativsatz (Genitiv).|Ich habe einen Freund. Sein Vater ist Pilot.|Ich habe einen Freund, dessen Vater Pilot ist.|I have a friend whose father is a pilot.|sein → dessen
tr|Verbinde mit „was“.|Sie hat den Job bekommen. Das freut mich.|Sie hat den Job bekommen, was mich freut.|She got the job, which pleases me.|ganzer Satz → was
pick|Welcher Satz ist richtig?|Das ist alles, worüber wir gesprochen haben.|Das ist alles, über das wir gesprochen haben.;Das ist alles, darüber wir gesprochen haben.|nach alles → wo(r) + Präposition
order|Wer nicht wagt, der nicht gewinnt.|Nothing ventured, nothing gained.|Sprichwort: wer …, der …
`},
{ id: 'b2_vermutung', lv: 'B2', t: 'Vermutungen: Modalverben subjektiv und Futur II', en: 'Expressing degrees of certainty with modal verbs (muss, dürfte, kann, könnte), with werden (Futur I/II) and with sollen/wollen for hearsay and claims.', learn: `
<table class="gt"><tr><th>Sicherheit</th><th>Modalverb</th><th>Beispiel</th></tr>
<tr><td>sehr sicher (~95 %)</td><td>muss</td><td>Er muss krank sein. (Ich bin fast sicher.)</td></tr>
<tr><td>ziemlich sicher (~80 %)</td><td>dürfte / wird (wohl)</td><td>Er dürfte krank sein. Er wird wohl krank sein.</td></tr>
<tr><td>möglich (~50 %)</td><td>kann / könnte</td><td>Er könnte krank sein.</td></tr>
<tr><td>sicher nicht</td><td>kann nicht</td><td>Er kann nicht krank sein – ich habe ihn eben gesehen.</td></tr></table>
<p><b>Vergangenheit</b>: Modalverb + Partizip II + haben/sein (Infinitiv Perfekt): <i>Er muss den Zug verpasst <b>haben</b>. Sie dürfte schon angekommen <b>sein</b>.</i></p>
<p><b>Futur II</b> (werden + Partizip II + haben/sein): Vermutung über Vergangenes oder etwas, das in der Zukunft abgeschlossen ist: <i>Er wird den Termin vergessen haben. Bis Montag werde ich die Arbeit beendet haben.</i></p>
<p><b>sollen</b> = man sagt (Hörensagen): <i>Der Film soll gut sein.</i> <b>wollen</b> = er/sie behauptet: <i>Er will Millionär sein.</i></p>`, ex: `
mc|Das Licht ist an. Er [muss] zu Hause sein.|soll;will;darf|The light is on. He must be at home.|fast sicher → muss
mc|Sie ist nicht da. Sie [könnte] beim Arzt sein.|muss;will;soll|She isn't here. She might be at the doctor's.|möglich → könnte
mc|Das [kann] nicht stimmen – ich war doch dabei!|muss;dürfte;soll|That can't be true – I was there!|sicher nicht → kann nicht
mc|Der neue Film [soll] sehr gut sein.|will;muss;darf|The new film is supposed to be very good.|Hörensagen → soll
mc|Er [will] den Chef persönlich kennen.|soll;darf;mag|He claims to know the boss personally.|Behauptung des Subjekts → will
mc|Sie ist nicht gekommen. Sie wird den Termin vergessen [haben].|sein;werden;hatte|She didn't come. She'll have forgotten the appointment.|Futur II: werden + Partizip + haben
mc|Er sieht müde aus. Er muss schlecht geschlafen [haben].|sein;hat;gehabt|He looks tired. He must have slept badly.|Vergangenheit: muss + Partizip + haben
gap|Der Zug [dürfte] gleich kommen – es ist schon fünf nach.|dürfen, Konj. II (ziemlich sicher)|The train should be here any minute – it's already five past.|ziemlich sicher → dürfte
gap|Sie muss schon nach Hause gegangen [sein].|haben/sein|She must have gone home already.|gehen → sein
gap|Bis Freitag werde ich alles erledigt [haben].|haben/sein|By Friday I'll have done everything.|Futur II: Zukunft abgeschlossen
gap|Der Täter [soll] über die Grenze geflohen sein.|sollen (Hörensagen)|The perpetrator is said to have fled across the border.|Hörensagen → soll
tr|Drück die Vermutung mit „müssen“ aus.|Ich bin fast sicher, dass er den Bus verpasst hat.|Er muss den Bus verpasst haben.|He must have missed the bus.|muss + Partizip + haben
tr|Drück die Vermutung mit Futur II aus.|Wahrscheinlich ist sie schon eingeschlafen.|Sie wird schon eingeschlafen sein.|She'll have fallen asleep already.|werden + Partizip + sein
pick|Welcher Satz bedeutet „Man sagt, dass das Hotel sehr teuer ist“?|Das Hotel soll sehr teuer sein.|Das Hotel will sehr teuer sein.;Das Hotel muss sehr teuer sein.|Hörensagen → sollen
order|Er könnte den Schlüssel vergessen haben.|He might have forgotten the key.|Modalverb + Partizip + haben am Ende
`},
{ id: 'b2_nvv', lv: 'B2', t: 'Nomen-Verb-Verbindungen', en: 'Fixed noun-verb combinations (Funktionsverbgefüge) such as eine Entscheidung treffen, in Frage kommen, zur Verfügung stellen – typical of formal written German.', learn: `
<p>In formellen Texten ersetzt man oft ein Verb durch <b>Nomen + Funktionsverb</b>. Das Verb hat dann wenig eigene Bedeutung.</p>
<table class="gt"><tr><th>Nomen-Verb-Verbindung</th><th>= Verb</th></tr>
<tr><td>eine Entscheidung treffen</td><td>entscheiden</td></tr>
<tr><td>eine Frage stellen</td><td>fragen</td></tr>
<tr><td>Kritik üben (an)</td><td>kritisieren</td></tr>
<tr><td>Rücksicht nehmen (auf)</td><td>berücksichtigen</td></tr>
<tr><td>in Frage kommen</td><td>möglich sein</td></tr>
<tr><td>zur Verfügung stehen / stellen</td><td>verfügbar sein / geben</td></tr>
<tr><td>in Kraft treten</td><td>gültig werden</td></tr>
<tr><td>zum Ausdruck bringen</td><td>ausdrücken</td></tr>
<tr><td>einen Beitrag leisten</td><td>beitragen</td></tr>
<tr><td>Bescheid sagen/geben</td><td>informieren</td></tr>
<tr><td>einen Antrag stellen</td><td>beantragen</td></tr>
<tr><td>in Anspruch nehmen</td><td>nutzen</td></tr>
<tr><td>zur Sprache bringen / kommen</td><td>ansprechen / angesprochen werden</td></tr>
<tr><td>Abschied nehmen (von)</td><td>sich verabschieden</td></tr></table>
<ex>Wir müssen bis morgen eine Entscheidung treffen.|We have to make a decision by tomorrow.</ex>
<ex>Das neue Gesetz tritt im Januar in Kraft.|The new law comes into force in January.</ex>`, ex: `
mc|Wir müssen schnell eine Entscheidung [treffen].|machen;geben;stellen|We have to make a decision quickly.|eine Entscheidung treffen
mc|Darf ich Ihnen eine Frage [stellen]?|machen;fragen;treffen|May I ask you a question?|eine Frage stellen
mc|Das Gesetz tritt am 1. Januar in [Kraft].|Macht;Geltung;Gültigkeit|The law comes into force on 1 January.|in Kraft treten
mc|Der Raum steht Ihnen jederzeit zur [Verfügung].|Benutzung;Hilfe;Nutzung|The room is at your disposal at any time.|zur Verfügung stehen
mc|Ein Umzug kommt für uns nicht in [Frage].|Rede;Sache;Möglichkeit|Moving is out of the question for us.|in Frage kommen
mc|Bitte nehmen Sie [Rücksicht] auf die Nachbarn.|Achtung;Rechnung;Vorsicht|Please be considerate of the neighbours.|Rücksicht nehmen auf
gap|Sag mir bitte [Bescheid], wenn du ankommst.|Nomen|Please let me know when you arrive.|Bescheid sagen
gap|Jeder kann einen [Beitrag] zum Umweltschutz leisten.|Nomen|Everyone can contribute to environmental protection.|einen Beitrag leisten
gap|Ich möchte einen Antrag auf Elterngeld [stellen].|Verb|I'd like to apply for parental allowance.|einen Antrag stellen
gap|Er hat seine Dankbarkeit deutlich zum Ausdruck [gebracht].|Verb, Partizip II|He clearly expressed his gratitude.|zum Ausdruck bringen
gap|Die Opposition [übt] scharfe Kritik an der Regierung.|Verb|The opposition is sharply criticising the government.|Kritik üben an
tr|Ersetze das Verb durch eine Nomen-Verb-Verbindung mit „Entscheidung“.|Der Vorstand hat noch nicht entschieden.|Der Vorstand hat noch keine Entscheidung getroffen.|The board hasn't made a decision yet.|entscheiden → eine Entscheidung treffen
tr|Ersetze „beantragen“ durch eine Nomen-Verb-Verbindung.|Sie beantragt ein Visum.|Sie stellt einen Antrag auf ein Visum.|She's applying for a visa.|beantragen → einen Antrag stellen auf
pick|Welche Verbindung ist richtig?|Abschied nehmen|Abschied machen;Abschied treffen|Abschied nehmen von
order|Das Thema wurde in der Sitzung nicht zur Sprache gebracht.|The topic wasn't raised in the meeting.|zur Sprache bringen (Passiv)
`},
{ id: 'b2_folge', lv: 'B2', t: 'Folgen: sodass, so … dass, folglich, infolgedessen', en: 'Consequence: sodass / so … dass (subordinate clause), folglich, infolgedessen, daher, demnach (adverbs in position 1 with inversion), and infolge + genitive.', learn: `
<table class="gt"><tr><th>Typ</th><th>Ausdruck</th><th>Beispiel</th></tr>
<tr><td>Nebensatz</td><td><b>sodass</b> (so dass)</td><td>Es regnete stark, sodass das Spiel abgesagt wurde.</td></tr>
<tr><td>Nebensatz</td><td><b>so</b> + Adjektiv …, <b>dass</b></td><td>Es war so kalt, dass der See zufror.</td></tr>
<tr><td>Nebensatz</td><td><b>solch-/so ein</b> …, dass</td><td>Er hatte solchen Hunger, dass er alles aufaß.</td></tr>
<tr><td>Adverb (Pos. 1)</td><td>folglich, infolgedessen, deshalb, daher, demnach, also</td><td>Er war krank, folglich konnte er nicht kommen.</td></tr>
<tr><td>Präposition</td><td><b>infolge</b> + Genitiv</td><td>Infolge des Sturms fiel der Strom aus.</td></tr></table>
<p>Nach <b>also</b> und <b>daher</b> folgt ebenfalls das Verb: <i>Es ist spät, also gehe ich.</i></p>
<p><b>zu … um … zu / als dass</b> (negative Folge): <i>Er ist zu jung, um den Film zu sehen. Das Wasser ist zu kalt, als dass man baden könnte.</i></p>
<ex>Der Zug hatte Verspätung, sodass wir den Anschluss verpassten.|The train was late, so we missed our connection.</ex>`, ex: `
mc|Es schneite stark, [sodass] die Straßen gesperrt wurden.|damit;weil;obwohl|It snowed heavily, so the roads were closed.|Folge → sodass
mc|Er war [so] müde, dass er sofort einschlief.|sehr;zu;solch|He was so tired that he fell asleep immediately.|so + Adjektiv … dass
mc|Sie hat die Prüfung nicht bestanden, [folglich] muss sie sie wiederholen.|obwohl;weil;sodass|She didn't pass the exam, so she has to retake it.|Adverb + Verb + Subjekt
mc|[Infolge] des Unfalls gab es einen langen Stau.|Folglich;Sodass;Daher|As a result of the accident there was a long traffic jam.|Präposition + Genitiv → infolge
mc|Der Koffer ist [zu] schwer, um ihn allein zu tragen.|so;sehr;als|The suitcase is too heavy to carry alone.|zu … um zu (negative Folge)
mc|Es ist zu spät, als dass wir noch etwas ändern [könnten].|können;konnten;zu können|It's too late for us to change anything.|als dass + Konjunktiv II
gap|Das Konzert war [so] laut, dass mir die Ohren wehtaten.|Intensität|The concert was so loud that my ears hurt.|so … dass
gap|Es gab keine Tickets mehr, [infolgedessen] blieben wir zu Hause.|Adverb der Folge (lang)|There were no tickets left, so we stayed at home.|infolgedessen + Verb
gap|Er hatte [solche] Angst, dass er nicht sprechen konnte.|solch-|He was so frightened he couldn't speak.|solche Angst (feminin Akk.)
gap|Der Laden war geschlossen, [sodass] wir woanders einkaufen mussten.|Konjunktion|The shop was closed, so we had to shop elsewhere.|sodass + Verb am Ende
tr|Verbinde mit „so …, dass“.|Der Film war spannend. Ich konnte nicht wegschauen.|Der Film war so spannend, dass ich nicht wegschauen konnte.|The film was so exciting I couldn't look away.|so + Adjektiv, dass + Verb am Ende
tr|Verbinde mit „folglich“.|Er hat zu viel gegessen. Ihm ist schlecht.|Er hat zu viel gegessen, folglich ist ihm schlecht.|He ate too much, so he feels sick.|folglich + Verb + Subjekt
pick|Welcher Satz ist richtig?|Das Wetter war schlecht, daher sind wir zu Hause geblieben.|Das Wetter war schlecht, daher wir sind zu Hause geblieben.;Das Wetter war schlecht, sodass sind wir zu Hause geblieben.|daher + Verb
order|Es regnete so stark, dass wir nass wurden.|It rained so hard that we got wet.|so … dass: Verb am Ende
`},
{ id: 'b2_bed', lv: 'B2', t: 'Bedingungen: falls, sofern, es sei denn, ohne wenn', en: 'Conditions: wenn, falls (in case), sofern/soweit (provided that), es sei denn (unless), sonst/andernfalls; conditional clauses without wenn (verb first); bei + noun.', learn: `
<table class="gt"><tr><th>Ausdruck</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td>wenn / falls</td><td>if / in case</td><td>Falls es regnet, nehmen wir das Auto.</td></tr>
<tr><td>sofern</td><td>provided that</td><td>Sofern das Wetter mitspielt, findet das Fest draußen statt.</td></tr>
<tr><td>es sei denn, … (Hauptsatz!)</td><td>unless</td><td>Ich komme, es sei denn, ich werde krank.</td></tr>
<tr><td>sonst / andernfalls (Pos. 1)</td><td>otherwise</td><td>Beeil dich, sonst verpasst du den Bus.</td></tr>
<tr><td>bei + Nomen (Dativ)</td><td>im Fall von</td><td>Bei Regen fällt das Spiel aus.</td></tr>
<tr><td>im Falle + Genitiv</td><td>formell</td><td>Im Falle eines Brandes …</td></tr></table>
<p><b>Ohne Konjunktion</b>: Verb auf Position 1, oft mit <b>so/dann</b> im Hauptsatz: <i>Hast du Fragen, (so) ruf mich an. Sollte es Probleme geben, melden Sie sich.</i></p>
<ex>Sollten Sie Fragen haben, stehe ich Ihnen gern zur Verfügung.|Should you have any questions, I'm happy to help.</ex>`, ex: `
mc|[Falls] du mich brauchst, ruf einfach an.|Ob;Sonst;Es sei denn|In case you need me, just call.|falls = wenn (in case)
mc|Wir machen das Picknick, [es sei denn], es regnet.|falls;sofern;sonst|We'll have the picnic unless it rains.|unless → es sei denn
mc|Zieh eine Jacke an, [sonst] erkältest du dich.|falls;es sei denn;sofern|Put a jacket on, otherwise you'll catch a cold.|otherwise → sonst + Verb
mc|[Sofern] nichts dazwischenkommt, bin ich um acht da.|Es sei denn;Sonst;Ob|Provided nothing comes up, I'll be there at eight.|provided that → sofern
mc|[Sollten] Sie Hilfe brauchen, melden Sie sich bitte.|Falls;Wenn;Solltet|Should you need help, please get in touch.|ohne wenn: Verb zuerst
mc|[Bei] Glatteis bleibt die Schule geschlossen.|Mit;Wegen;Wenn|If there's black ice, the school stays closed.|bei + Nomen = wenn es … gibt
gap|Ich helfe dir, [falls/wenn] du nicht weiterkommst.|Konjunktion|I'll help you if you get stuck.|Bedingung
gap|Beeil dich, [sonst] kommen wir zu spät.|Adverb|Hurry up or we'll be late.|sonst + Verb
gap|[Hast] du morgen Zeit, (dann) können wir uns treffen.|haben|If you have time tomorrow we can meet.|ohne wenn: Verb zuerst
gap|Im Falle [eines] Feuers benutzen Sie bitte die Treppe.|ein-, das Feuer, Genitiv|In case of fire please use the stairs.|im Falle + Genitiv
tr|Schreib ohne „wenn“ (Verb zuerst).|Wenn du Hunger hast, iss etwas.|Hast du Hunger, (dann) iss etwas. // Hast du Hunger, iss etwas. // Hast du Hunger, dann iss etwas.|If you're hungry, eat something.|Verb auf Position 1
tr|Ersetze den wenn-Satz durch „bei“ + Nomen.|Wenn es regnet, fällt das Konzert aus.|Bei Regen fällt das Konzert aus.|If it rains the concert will be cancelled.|bei + Nomen
pick|Welcher Satz ist richtig?|Wir fahren morgen, es sei denn, das Wetter ist schlecht.|Wir fahren morgen, es sei denn, das Wetter schlecht ist.;Wir fahren morgen, es sei denn das Wetter sei schlecht ist.|es sei denn + Hauptsatz (Verb Pos. 2)
order|Sollte der Zug Verspätung haben, nehmen wir ein Taxi.|Should the train be late, we'll take a taxi.|Bedingung ohne wenn: Verb zuerst
`},
{ id: 'b2_inf', lv: 'B2', t: 'Infinitivkonstruktionen: ohne … zu, (an)statt … zu, Infinitiv Perfekt', en: 'ohne … zu / ohne dass, (an)statt … zu / (an)statt dass; the perfect infinitive (gesehen zu haben) for completed actions.', learn: `
<table class="gt"><tr><th>gleiches Subjekt</th><th>verschiedene Subjekte</th><th>Bedeutung</th></tr>
<tr><td>ohne … <b>zu</b> + Infinitiv</td><td><b>ohne dass</b> + Verb am Ende</td><td>without</td></tr>
<tr><td>(an)statt … <b>zu</b> + Infinitiv</td><td><b>(an)statt dass</b></td><td>instead of</td></tr>
<tr><td>um … zu</td><td>damit</td><td>in order to</td></tr></table>
<ex>Er ging, ohne sich zu verabschieden.|He left without saying goodbye.</ex>
<ex>Sie hat das Auto genommen, ohne dass ihr Vater es wusste.|She took the car without her father knowing.</ex>
<ex>Statt zu lernen, hat er den ganzen Tag gespielt.|Instead of studying he played all day.</ex>
<h4>Infinitiv Perfekt</h4>
<p>Wenn die Handlung <b>vorher</b> passiert ist: Partizip II + <b>zu haben / zu sein</b>.</p>
<ex>Ich freue mich, Sie kennengelernt zu haben.|I'm glad to have met you.</ex>
<ex>Er behauptet, nie in Paris gewesen zu sein.|He claims never to have been to Paris.</ex>`, ex: `
mc|Er hat das Haus verlassen, ohne die Tür [abzuschließen].|zu abschließen;abschließen;abschließt|He left the house without locking the door.|ohne … zu, trennbar: abzuschließen
mc|[Statt] zu arbeiten, sieht er fern.|Ohne;Um;Damit|Instead of working he watches TV.|instead of → statt … zu
mc|Sie ist gegangen, [ohne dass] jemand es gemerkt hat.|ohne;um;statt|She left without anyone noticing.|verschiedene Subjekte → ohne dass
mc|Ich bin froh, die Prüfung bestanden zu [haben].|sein;hatte;werden|I'm glad to have passed the exam.|Infinitiv Perfekt: bestanden zu haben
mc|Er bedauert, so spät gekommen zu [sein].|haben;werden;ist|He regrets having come so late.|kommen → sein: gekommen zu sein
gap|Anstatt den Bus [zu nehmen], ist sie zu Fuß gegangen.|nehmen|Instead of taking the bus she walked.|anstatt … zu + Infinitiv
gap|Er antwortete, ohne lange [nachzudenken].|nachdenken|He answered without thinking for long.|trennbar: nachzudenken
gap|Die Kinder spielen draußen, ohne [dass] es ihnen kalt wird.|Konjunktion|The children play outside without getting cold.|verschiedene Subjekte → ohne dass
gap|Ich erinnere mich, ihn schon einmal gesehen zu [haben].|haben/sein|I remember having seen him before.|sehen → haben
tr|Verbinde mit „ohne … zu“.|Er hat unterschrieben. Er hat den Vertrag nicht gelesen.|Er hat unterschrieben, ohne den Vertrag zu lesen.|He signed without reading the contract.|gleiches Subjekt → ohne … zu
tr|Verbinde mit „statt … zu“.|Sie schreibt eine E-Mail. Sie ruft nicht an.|Statt anzurufen, schreibt sie eine E-Mail. // Sie schreibt eine E-Mail, statt anzurufen.|Instead of calling, she writes an email.|statt … zu, trennbar: anzurufen
tr|Verbinde mit Infinitiv Perfekt.|Er behauptet: „Ich habe das Geld nicht genommen.“|Er behauptet, das Geld nicht genommen zu haben.|He claims not to have taken the money.|Partizip + zu haben
pick|Welcher Satz ist richtig?|Sie hat geholfen, ohne dass ich sie gefragt habe.|Sie hat geholfen, ohne ich sie zu fragen.;Sie hat geholfen, ohne dass ich habe sie gefragt.|verschiedene Subjekte → ohne dass, Verb am Ende
order|Statt zu jammern, solltest du etwas ändern.|Instead of complaining you should change something.|statt … zu zuerst → Verb Pos. 2
`},
{ id: 'b2_nominal', lv: 'B2', t: 'Nominalisierung: Nebensatz ↔ Präpositionalgruppe', en: 'Turning clauses into noun phrases and back: weil → wegen, obwohl → trotz, wenn → bei, bevor → vor, nachdem → nach, während → während, um … zu → zu/für.', learn: `
<p>In formellen Texten macht man aus Nebensätzen oft <b>Präpositionalgruppen mit Nomen</b> (Nominalstil).</p>
<table class="gt"><tr><th>Nebensatz (Verbalstil)</th><th>Präposition (Nominalstil)</th><th>Beispiel</th></tr>
<tr><td>weil, da</td><td>wegen + Gen. / aufgrund + Gen.</td><td>weil es regnet → wegen des Regens</td></tr>
<tr><td>obwohl</td><td>trotz + Gen.</td><td>obwohl er krank war → trotz seiner Krankheit</td></tr>
<tr><td>wenn, falls</td><td>bei + Dat.</td><td>wenn es Gefahr gibt → bei Gefahr</td></tr>
<tr><td>als, während</td><td>bei / während + Gen.</td><td>als er ankam → bei seiner Ankunft</td></tr>
<tr><td>bevor</td><td>vor + Dat.</td><td>bevor die Prüfung beginnt → vor der Prüfung</td></tr>
<tr><td>nachdem</td><td>nach + Dat.</td><td>nachdem er zurückgekehrt war → nach seiner Rückkehr</td></tr>
<tr><td>um … zu / damit</td><td>zu / für + Nomen</td><td>um sich zu erholen → zur Erholung</td></tr>
<tr><td>seit(dem)</td><td>seit + Dat.</td><td>seitdem sie umgezogen ist → seit ihrem Umzug</td></tr></table>
<p>Das Subjekt wird oft zum <b>Possessivartikel</b> oder <b>Genitiv</b>: <i>als der Präsident ankam → bei der Ankunft des Präsidenten</i>.</p>`, ex: `
mc|[Wegen] des starken Verkehrs kam ich zu spät.|Trotz;Bei;Nach|Because of the heavy traffic I was late.|weil → wegen
mc|[Trotz] seiner Erkältung ist er zur Arbeit gegangen.|Wegen;Bei;Vor|Despite his cold he went to work.|obwohl → trotz
mc|[Bei] schlechtem Wetter findet die Veranstaltung im Saal statt.|Wegen;Nach;Trotz|In bad weather the event takes place in the hall.|wenn → bei
mc|[Nach] dem Essen machen wir einen Spaziergang.|Vor;Bei;Seit|After the meal we go for a walk.|nachdem → nach
mc|[Vor] der Abfahrt muss ich noch tanken.|Nach;Bei;Seit|Before departure I still have to fill up.|bevor → vor
mc|[Seit] ihrem Umzug sehen wir uns selten.|Nach;Vor;Bei|Since she moved we rarely see each other.|seitdem → seit
gap|[Bei] seiner Ankunft regnete es.|Präposition|When he arrived it was raining.|als → bei
gap|Zur [Erholung] fahren wir in die Berge.|sich erholen → Nomen|We're going to the mountains to relax.|um … zu → zu + Nomen
gap|Trotz [des] hohen Preises kaufte sie das Kleid.|Artikel, Genitiv|Despite the high price she bought the dress.|trotz + Genitiv
gap|Wegen [der] Krankheit des Lehrers fällt der Unterricht aus.|Artikel, Genitiv|Because of the teacher's illness the lesson is cancelled.|wegen + Genitiv, feminin
tr|Nominalisiere den Nebensatz mit „nach“.|Nachdem er das Studium abgeschlossen hatte, zog er nach München.|Nach dem Abschluss des Studiums zog er nach München. // Nach Abschluss des Studiums zog er nach München. // Nach dem Abschluss seines Studiums zog er nach München.|After completing his degree he moved to Munich.|nachdem → nach + Nomen
tr|Nominalisiere mit „wegen“.|Weil es stark regnete, wurde das Spiel abgesagt.|Wegen des starken Regens wurde das Spiel abgesagt.|Because of the heavy rain the match was called off.|weil → wegen + Genitiv
tr|Mach aus der Präpositionalgruppe einen Nebensatz mit „obwohl“.|Trotz der Kälte gingen sie schwimmen.|Obwohl es kalt war, gingen sie schwimmen.|Although it was cold, they went swimming.|trotz → obwohl + Verb am Ende
pick|Welche Nominalisierung passt zu „wenn man Fragen hat“?|bei Fragen|wegen Fragen;trotz Fragen|wenn → bei
order|Vor dem Unterschreiben sollte man den Vertrag genau lesen.|Before signing you should read the contract carefully.|bevor → vor + nominalisierter Infinitiv
`}
);
