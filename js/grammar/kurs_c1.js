// Grammatik-Kurs C1. Format of lessons and exercise lines: see the comment above GK in js/app.js.
window.GK = window.GK || [];
GK.push(
{ id: 'c1_nominal', lv: 'C1', t: 'Nominalstil und Verbalstil', en: 'Academic and official German favours the nominal style: verbs become nouns, objects become genitive attributes or prepositional phrases. Being able to switch between both styles is a key C1 skill.', learn: `
<p><b>Verbalstil</b> (gesprochen, lebendig): <i>Die Regierung hat beschlossen, die Steuern zu senken.</i><br><b>Nominalstil</b> (Wissenschaft, Verwaltung, Presse): <i>der Beschluss der Regierung zur Senkung der Steuern</i></p>
<h4>So wird aus einem Satz eine Nominalgruppe</h4>
<table class="gt"><tr><th>Satzteil</th><th>wird zu</th><th>Beispiel</th></tr>
<tr><td>Verb</td><td>Nomen (-ung, -tion, Nullableitung, nominalisierter Infinitiv)</td><td>untersuchen → die Untersuchung; besuchen → der Besuch; reisen → das Reisen</td></tr>
<tr><td>Subjekt (intransitiv) / Akkusativobjekt</td><td>Genitivattribut</td><td>Die Preise steigen → der Anstieg <b>der Preise</b>; Man repariert die Brücke → die Reparatur <b>der Brücke</b></td></tr>
<tr><td>Subjekt (bei transitiven Verben)</td><td>durch + Akk. / Possessivartikel</td><td>Die Polizei kontrolliert die Autos → die Kontrolle der Autos <b>durch die Polizei</b></td></tr>
<tr><td>Adverb</td><td>Adjektiv</td><td>schnell reagieren → die <b>schnelle</b> Reaktion</td></tr>
<tr><td>Präpositionalobjekt</td><td>bleibt (oft gleiche Präposition)</td><td>sich an etwas erinnern → die Erinnerung <b>an</b> etwas</td></tr></table>
<ex>Nach der Prüfung der Unterlagen erfolgt die Entscheidung über Ihren Antrag.|Once the documents have been checked, a decision will be made on your application.</ex>
<p class="muted small">Gute Texte mischen beide Stile: zu viel Nominalstil wirkt schwer und bürokratisch.</p>`, ex: `
mc|Die Preise steigen. → der [Anstieg] der Preise|Steigen;Stieg;Steigerung von|Prices are rising. → the rise in prices|steigen → der Anstieg
mc|Man entwickelt ein Medikament. → die Entwicklung [eines] Medikaments|von einem;ein;einem|A drug is being developed. → the development of a drug|Akkusativobjekt → Genitiv
mc|Die Firma reagierte schnell. → die [schnelle] Reaktion der Firma|schnell;schneller;schnelles|The company reacted quickly. → the company's quick reaction|Adverb → Adjektiv
mc|Wir sind von dem Ergebnis abhängig. → unsere Abhängigkeit [von] dem Ergebnis|des;über;mit|We depend on the result. → our dependence on the result|Präposition bleibt
mc|Die Polizei verhaftete den Täter. → die Verhaftung des Täters [durch] die Polizei|von;mit;bei|The police arrested the perpetrator. → the arrest of the perpetrator by the police|Agens → durch + Akk.
mc|Die Kosten wurden gesenkt. → die [Senkung] der Kosten|Sinken;Senke;Gesenkte|Costs were reduced. → the reduction of costs|senken → die Senkung
gap|Wir analysieren die Daten. → die [Analyse] der Daten|Nomen zu analysieren|We are analysing the data. → the analysis of the data|analysieren → die Analyse
gap|Er beantragt ein Visum. → sein Antrag [auf] ein Visum|Präposition|He's applying for a visa. → his application for a visa|der Antrag auf + Akk.
gap|Die Mitarbeiter sind zufrieden. → die [Zufriedenheit] der Mitarbeiter|Nomen zu zufrieden|The employees are satisfied. → employee satisfaction|Adjektiv → -heit
gap|Man muss die Regeln einhalten. → die [Einhaltung] der Regeln|Nomen zu einhalten|The rules must be followed. → compliance with the rules|einhalten → die Einhaltung
tr|Nominalisiere.|Die Arbeitslosigkeit nimmt zu.|die Zunahme der Arbeitslosigkeit|Unemployment is rising. → the rise in unemployment|zunehmen → die Zunahme + Genitiv
tr|Nominalisiere.|Die Stadt baut eine neue Schule.|der Bau einer neuen Schule durch die Stadt|The town is building a new school.|Akk.-Objekt → Genitiv, Subjekt → durch
tr|Formuliere im Verbalstil (Nebensatz mit „nachdem“).|Nach der Unterzeichnung des Vertrags begann die Zusammenarbeit.|Nachdem der Vertrag unterzeichnet worden war, begann die Zusammenarbeit.|After the contract had been signed, the cooperation began.|Nominalgruppe → Passiv-Nebensatz
pick|Welche Nominalisierung passt zu „Er hat sich bei der Firma beworben“?|seine Bewerbung bei der Firma|seine Bewerbung der Firma;seine Bewerbung an die Firma durch ihn|sich bewerben bei → die Bewerbung bei
order|Die Verbesserung der Qualität hat für uns höchste Priorität.|Improving quality is our top priority.|Nomen + Genitivattribut
`},
{ id: 'c1_partattr', lv: 'C1', t: 'Erweiterte Partizipialattribute', en: 'Extended participial attributes: long adjective phrases between article and noun (die seit Jahren steigenden Preise). Understanding them = turning them into relative clauses.', learn: `
<p>Zwischen Artikel und Nomen kann eine ganze Information stehen – typisch für Zeitungen, Wissenschaft und Verwaltung:</p>
<p><i><b>die</b> [seit Jahren stetig steigenden] <b>Mieten</b></i> = die Mieten, die seit Jahren stetig steigen</p>
<p><b>So liest man sie:</b> 1. Artikel finden. 2. Das dazugehörige Nomen suchen (nach dem Partizip). 3. Partizip = Verb des Relativsatzes, alles dazwischen = Rest des Relativsatzes.</p>
<table class="gt"><tr><th>Partizipialattribut</th><th>Relativsatz</th></tr>
<tr><td>Partizip I (aktiv, gleichzeitig): <i>die im Park spielenden Kinder</i></td><td>die Kinder, die im Park spielen</td></tr>
<tr><td>Partizip II (passiv): <i>das von der Stadt geplante Projekt</i></td><td>das Projekt, das von der Stadt geplant wird/wurde</td></tr>
<tr><td>Partizip II (aktiv, sein-Verben): <i>die gestern angekommenen Gäste</i></td><td>die Gäste, die gestern angekommen sind</td></tr>
<tr><td><b>zu</b> + Partizip I (Notwendigkeit/Möglichkeit): <i>die zu lösenden Aufgaben</i></td><td>die Aufgaben, die gelöst werden müssen/können</td></tr></table>
<ex>Der vor drei Jahren eröffnete Flughafen ist bereits zu klein.|The airport, which opened three years ago, is already too small.</ex>
<ex>Die bis Freitag einzureichenden Unterlagen liegen bereit.|The documents that must be submitted by Friday are ready.</ex>`, ex: `
mc|Die seit Wochen [andauernden] Streiks legen das Land lahm.|angedauerten;andauernde;andauert|The strikes that have been going on for weeks are paralysing the country.|Partizip I + -en (Plural)
mc|Das im letzten Jahr [renovierte] Rathaus ist wieder geöffnet.|renovierende;renovierten;renoviert|The town hall, which was renovated last year, has reopened.|passiv → Partizip II + -e
mc|Die noch zu [klärenden] Fragen besprechen wir morgen.|geklärten;klärende;klären|We'll discuss the questions still to be clarified tomorrow.|zu + Partizip I = muss geklärt werden
mc|Die gestern [eingetroffene] Lieferung war unvollständig.|eintreffende;eingetroffen;eingetroffenen|The delivery that arrived yesterday was incomplete.|abgeschlossen, aktiv → Partizip II
mc|Wir danken allen an dem Projekt [beteiligten] Kollegen.|beteiligenden;beteiligt;beteiligte|We thank all colleagues involved in the project.|Dativ Plural → -en
gap|Die von der Regierung [geplanten] Reformen stoßen auf Kritik.|planen, Partizip II|The reforms planned by the government are meeting with criticism.|Partizip II + -en
gap|Das in der Ecke [schlafende] Kind ist mein Sohn.|schlafen, Partizip I|The child sleeping in the corner is my son.|Partizip I + -e
gap|Die bis Ende des Monats zu [bezahlende] Rechnung liegt auf dem Tisch.|bezahlen, zu + Partizip I|The invoice to be paid by the end of the month is on the table.|zu + Partizip I + -e
tr|Forme in einen Relativsatz um.|Die vor kurzem veröffentlichte Studie zeigt neue Ergebnisse.|Die Studie, die vor kurzem veröffentlicht wurde, zeigt neue Ergebnisse. // Die Studie, die vor kurzem veröffentlicht worden ist, zeigt neue Ergebnisse.|The recently published study shows new results.|Partizip II → Passiv
tr|Forme in einen Relativsatz um.|Die auf dem Bahnsteig wartenden Fahrgäste wurden informiert.|Die Fahrgäste, die auf dem Bahnsteig warteten, wurden informiert.|The passengers waiting on the platform were informed.|Partizip I → Aktiv, gleichzeitig
tr|Forme in ein Partizipialattribut um.|Die Mitarbeiter, die neu eingestellt wurden, bekommen eine Schulung.|Die neu eingestellten Mitarbeiter bekommen eine Schulung.|The newly hired employees receive training.|Relativsatz → Partizip II vor dem Nomen
pick|Was bedeutet „die nicht zu unterschätzende Gefahr“?|die Gefahr, die man nicht unterschätzen darf|die Gefahr, die nicht unterschätzt wurde;die Gefahr, die nichts unterschätzt|zu + Partizip I = darf/muss/kann (nicht) … werden
pick|Welcher Ausdruck ist richtig?|der seit langem erwartete Bericht|der seit langem erwartende Bericht;der seit langem erwartet Bericht|wurde erwartet → Partizip II + Endung
order|Die stark gestiegenen Energiepreise belasten viele Haushalte.|The sharply increased energy prices are a burden on many households.|Artikel + Erweiterung + Partizip + Nomen
`},
{ id: 'c1_partikeln', lv: 'C1', t: 'Modalpartikeln', en: 'Modal particles (doch, ja, mal, eben, halt, wohl, denn, schon, eigentlich, bloß, nur) add emotion and attitude – essential for natural spoken German.', learn: `
<p>Modalpartikeln sind unbetont, stehen im Mittelfeld und verändern den <b>Ton</b>, nicht den Inhalt.</p>
<table class="gt"><tr><th>Partikel</th><th>Funktion</th><th>Beispiel</th></tr>
<tr><td><b>ja</b></td><td>bekannt / Erstaunen</td><td>Das weißt du ja. Du bist ja ganz nass!</td></tr>
<tr><td><b>doch</b></td><td>Erinnerung, Widerspruch, Aufforderung verstärken</td><td>Das habe ich dir doch gesagt! Komm doch mit!</td></tr>
<tr><td><b>mal</b></td><td>macht Bitten leichter, beiläufig</td><td>Kannst du mal kommen? Hör mal!</td></tr>
<tr><td><b>denn</b></td><td>in Fragen: Interesse, Überraschung</td><td>Wie heißt du denn? Was ist denn los?</td></tr>
<tr><td><b>eben / halt</b></td><td>unveränderbar, Resignation</td><td>Das ist eben so. Dann nehmen wir halt den Bus.</td></tr>
<tr><td><b>wohl</b></td><td>Vermutung</td><td>Er ist wohl krank.</td></tr>
<tr><td><b>schon</b></td><td>Beruhigung, Einschränkung</td><td>Das wird schon klappen. Das ist schon schön, aber …</td></tr>
<tr><td><b>eigentlich</b></td><td>Themenwechsel, höfliche Frage</td><td>Wie alt bist du eigentlich?</td></tr>
<tr><td><b>bloß / nur</b></td><td>Warnung, Wunsch, ratlose Frage</td><td>Mach das bloß nicht! Wenn ich nur Zeit hätte! Wo ist nur mein Schlüssel?</td></tr></table>
<ex>Setz dich doch!|Do sit down!</ex>
<ex>Was machst du denn hier?|What are you doing here?</ex>`, ex: `
mc|Wie spät ist es [denn]?|eben;halt;ja|What time is it, then?|Interesse in Fragen → denn
mc|Kannst du mir [mal] helfen?|ja;eben;wohl|Could you give me a hand?|Bitte freundlich machen → mal
mc|Du bist [ja] ganz blass!|denn;mal;halt|You're really pale!|Erstaunen → ja
mc|Ich habe es dir [doch] gestern gesagt!|denn;mal;eigentlich|But I told you yesterday!|Vorwurf/Erinnerung → doch
mc|Der Bus ist weg. Dann gehen wir [halt] zu Fuß.|denn;ja;bloß|The bus has gone. So we'll just walk.|Resignation → halt/eben
mc|Keine Sorge, das wird [schon] gutgehen.|denn;mal;bloß|Don't worry, it'll be fine.|Beruhigung → schon
mc|Fass das [bloß] nicht an!|denn;eben;schon|Don't you dare touch that!|Warnung → bloß
mc|Wo wohnst du [eigentlich]?|halt;mal;ja|Where do you actually live?|Themenwechsel/beiläufige Frage → eigentlich
gap|Komm [doch] morgen zum Essen vorbei!|Aufforderung freundlich verstärken|Why don't you come round for dinner tomorrow!|doch
gap|Er antwortet nicht. Er ist [wohl] schon im Bett.|Vermutung|He isn't answering. He's probably in bed already.|wohl
gap|Was ist [denn] hier passiert?|Überraschung in der Frage|What on earth happened here?|denn
gap|Wenn ich [nur] mehr Zeit hätte!|Wunsch|If only I had more time!|nur/bloß im Wunschsatz
gap|So ist das [eben/halt] im Leben.|nicht zu ändern|That's just how life is.|eben/halt
pick|Welche Antwort klingt natürlich auf „Ich habe meinen Schlüssel vergessen!“?|Dann musst du halt klingeln.|Dann musst du denn klingeln.;Dann musst du mal halt klingeln.|Resignation → halt
order|Das kann doch nicht wahr sein!|That can't be true!|Partikel im Mittelfeld nach dem Verb
`},
{ id: 'c1_genprep', lv: 'C1', t: 'Präpositionen mit Genitiv (gehoben)', en: 'Formal prepositions with the genitive: angesichts, aufgrund, hinsichtlich, bezüglich, infolge, anlässlich, mittels, ungeachtet, zugunsten, seitens, innerhalb/außerhalb, oberhalb/unterhalb; zufolge (after the noun, + dative).', learn: `
<table class="gt"><tr><th>Präposition</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td>angesichts</td><td>wenn man … sieht/bedenkt</td><td>angesichts der hohen Kosten</td></tr>
<tr><td>aufgrund</td><td>wegen</td><td>aufgrund des Wetters</td></tr>
<tr><td>hinsichtlich / bezüglich</td><td>was … betrifft</td><td>bezüglich Ihrer Anfrage</td></tr>
<tr><td>infolge</td><td>als Folge von</td><td>infolge des Unfalls</td></tr>
<tr><td>anlässlich</td><td>aus Anlass von</td><td>anlässlich seines 80. Geburtstags</td></tr>
<tr><td>mittels</td><td>mit Hilfe von</td><td>mittels eines Spezialgeräts</td></tr>
<tr><td>ungeachtet</td><td>trotz</td><td>ungeachtet aller Warnungen</td></tr>
<tr><td>zugunsten</td><td>zum Vorteil von</td><td>zugunsten der Opfer</td></tr>
<tr><td>seitens</td><td>von Seiten</td><td>seitens der Geschäftsleitung</td></tr>
<tr><td>innerhalb / außerhalb</td><td>zeitlich, räumlich</td><td>innerhalb einer Woche</td></tr></table>
<p><b>zufolge</b> steht meist <b>nach</b> dem Nomen und hat dann Dativ: <i>Einer Studie zufolge … / Dem Bericht zufolge …</i></p>
<p>Ohne Artikel/Adjektiv wird oft <b>von + Dativ</b> benutzt: <i>innerhalb von zwei Tagen</i>.</p>
<ex>Angesichts der Lage wurde die Veranstaltung abgesagt.|In view of the situation the event was cancelled.</ex>`, ex: `
mc|[Aufgrund] des Streiks fallen viele Flüge aus.|Angesichts;Zugunsten;Mittels|Due to the strike many flights are cancelled.|Grund → aufgrund
mc|Einer aktuellen Umfrage [zufolge] sind die meisten zufrieden.|gemäß von;aufgrund;laut der|According to a recent survey, most people are satisfied.|nachgestellt + Dativ → zufolge
mc|[Anlässlich] des Jubiläums gibt es ein großes Fest.|Infolge;Mittels;Seitens|To mark the anniversary there is a big party.|aus Anlass von → anlässlich
mc|[Ungeachtet] aller Kritik hielt er an seinem Plan fest.|Zugunsten;Bezüglich;Infolge|Regardless of all criticism he stuck to his plan.|trotz → ungeachtet
mc|Die Tür wird [mittels] einer Chipkarte geöffnet.|seitens;zugunsten;angesichts|The door is opened by means of a chip card.|mit Hilfe von → mittels
mc|[Seitens] der Verwaltung gibt es noch keine Antwort.|Mittels;Anlässlich;Infolge|There's no answer yet from the administration.|von Seiten → seitens
mc|Bitte zahlen Sie [innerhalb] von zehn Tagen.|außerhalb;angesichts;während|Please pay within ten days.|innerhalb von + Dativ (ohne Artikel)
gap|[Bezüglich/Hinsichtlich] Ihrer Anfrage teilen wir Ihnen Folgendes mit.|was … betrifft|With regard to your enquiry, we would like to inform you of the following.|bezüglich / hinsichtlich + Genitiv
gap|Angesichts [der] steigenden Zahlen handelt die Regierung.|Artikel, Genitiv|In view of the rising figures the government is acting.|Genitiv Plural → der
gap|Das Konzert findet [zugunsten] der Erdbebenopfer statt.|zum Vorteil von|The concert is being held in aid of the earthquake victims.|zugunsten + Genitiv
gap|Infolge [eines] Stromausfalls stand die Produktion still.|ein-, der Stromausfall|Due to a power cut, production came to a standstill.|Genitiv maskulin → eines
tr|Ersetze „wegen“ durch eine gehobene Präposition.|Wegen der schlechten Sicht wurde der Flughafen geschlossen.|Aufgrund der schlechten Sicht wurde der Flughafen geschlossen. // Infolge der schlechten Sicht wurde der Flughafen geschlossen.|Due to poor visibility the airport was closed.|aufgrund / infolge + Genitiv
tr|Schreib mit „zufolge“.|Laut dem Bericht ist die Lage stabil.|Dem Bericht zufolge ist die Lage stabil.|According to the report, the situation is stable.|Dativ + zufolge
pick|Welcher Satz ist richtig?|Angesichts der Probleme müssen wir umdenken.|Angesichts den Problemen müssen wir umdenken.;Angesichts die Probleme müssen wir umdenken.|angesichts + Genitiv
order|Aufgrund der hohen Nachfrage ist das Produkt ausverkauft.|Due to high demand the product is sold out.|aufgrund + Genitiv
`},
{ id: 'c1_konnektoren', lv: 'C1', t: 'Konnektoren auf C1-Niveau', en: 'Advanced connectors: indem / dadurch dass (by …ing), insofern (als), zumal, wohingegen / während (contrast), geschweige denn, ehe, ausgenommen / außer wenn, wenngleich.', learn: `
<table class="gt"><tr><th>Konnektor</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td><b>indem</b> / <b>dadurch, dass</b></td><td>Mittel/Methode (by …ing)</td><td>Man lernt eine Sprache, indem man sie spricht.</td></tr>
<tr><td><b>zumal</b></td><td>zusätzlicher, starker Grund</td><td>Ich bleibe zu Hause, zumal es regnet.</td></tr>
<tr><td><b>insofern (als)</b></td><td>Einschränkung: in dem Maße, wie</td><td>Das Projekt war erfolgreich, insofern als alle Ziele erreicht wurden.</td></tr>
<tr><td><b>während / wohingegen</b></td><td>Gegensatz</td><td>Er ist sehr ordentlich, wohingegen sie eher chaotisch ist.</td></tr>
<tr><td><b>geschweige denn</b></td><td>noch viel weniger (nach Negation)</td><td>Er kann kaum laufen, geschweige denn rennen.</td></tr>
<tr><td><b>ehe</b></td><td>= bevor (gehoben)</td><td>Ehe ich es vergesse: Hier ist dein Schlüssel.</td></tr>
<tr><td><b>wenngleich / obgleich</b></td><td>= obwohl (gehoben)</td><td>Wenngleich er sich bemühte, scheiterte er.</td></tr>
<tr><td><b>als dass</b></td><td>nach zu + Adjektiv</td><td>Er ist zu stolz, als dass er um Hilfe bitten würde.</td></tr></table>
<p><b>Adverbiale Konnektoren</b> (Pos. 1, Verb folgt): <i>allerdings, dennoch, nichtsdestotrotz, demzufolge, somit, hingegen, vielmehr, zudem, ferner</i>.</p>`, ex: `
mc|Man kann Energie sparen, [indem] man die Heizung herunterdreht.|damit;sodass;zumal|You can save energy by turning down the heating.|Mittel → indem
mc|Ich nehme ein Taxi, [zumal] es schon dunkel ist.|indem;wohingegen;geschweige denn|I'll take a taxi, especially as it's already dark.|zusätzlicher Grund → zumal
mc|Er spricht kaum Englisch, [geschweige denn] Chinesisch.|zumal;indem;wohingegen|He hardly speaks English, let alone Chinese.|noch viel weniger → geschweige denn
mc|Mein Bruder liebt Sport, [wohingegen] ich lieber lese.|indem;zumal;sodass|My brother loves sport, whereas I prefer reading.|Gegensatz → wohingegen
mc|[Ehe] du gehst, gib mir bitte noch deine Adresse.|Indem;Zumal;Insofern|Before you go, please give me your address.|bevor → ehe
mc|Die Lösung ist gut, [insofern] als sie wenig kostet.|indem;zumal;dadurch|The solution is good insofar as it costs little.|Einschränkung → insofern als
mc|Der Plan ist gut. Er ist [allerdings] sehr teuer.|zumal;indem;geschweige|The plan is good. It is, however, very expensive.|Einschränkung → allerdings
gap|Er verbesserte sein Deutsch, [indem] er täglich Zeitung las.|Mittel|He improved his German by reading the newspaper every day.|indem + Verb am Ende
gap|[Wenngleich] das Wetter schlecht war, war die Reise schön.|= obwohl (gehoben)|Although the weather was bad, the trip was nice.|wenngleich
gap|Er ist zu jung, [als] dass er das verstehen könnte.|zu … als dass|He's too young to understand that.|zu … als dass
gap|Die Ergebnisse waren schlecht. [Dennoch] blieb das Team optimistisch.|Adverb, Gegensatz|The results were poor. Nevertheless the team remained optimistic.|dennoch + Verb
tr|Verbinde mit „dadurch, dass“.|Er hat viel geübt. So hat er die Prüfung bestanden.|Er hat die Prüfung dadurch bestanden, dass er viel geübt hat.|He passed the exam by practising a lot.|dadurch … dass + Mittel
tr|Verbinde mit „zumal“.|Ich bleibe zu Hause. Ich bin erkältet.|Ich bleibe zu Hause, zumal ich erkältet bin.|I'm staying at home, especially as I have a cold.|zumal + Verb am Ende
pick|Welcher Satz ist richtig?|Sie hat keine Zeit, geschweige denn Lust.|Sie hat Zeit, geschweige denn Lust.;Sie hat keine Zeit, geschweige Lust denn.|geschweige denn nach einer Negation
order|Man bleibt gesund, indem man sich viel bewegt.|You stay healthy by moving a lot.|indem: Verb am Ende
`},
{ id: 'c1_wortstellung', lv: 'C1', t: 'Wortstellung im Mittelfeld und Vorfeld', en: 'Word order in the middle field: pronouns first, dative before accusative nouns, Te-Ka-Mo-Lo for adverbials, the position of nicht, and what can stand in position 1 for emphasis.', learn: `
<h4>Reihenfolge im Mittelfeld</h4>
<ol><li>Pronomen (Nom. – Akk. – Dat.): <i>Gestern hat <b>er es ihr</b> gegeben.</i></li>
<li>Nomen: Dativ vor Akkusativ: <i>Er hat <b>seiner Frau</b> <b>Blumen</b> geschenkt.</i> – aber: bekannte Information vor neuer.</li>
<li>Angaben: <b>Te</b>mporal – <b>Ka</b>usal – <b>Mo</b>dal – <b>Lo</b>kal: <i>Ich fahre <b>morgen wegen der Konferenz mit dem Zug nach Wien</b>.</i></li></ol>
<p><b>nicht</b>: Satznegation möglichst weit hinten, aber vor Prädikativ, Präpositionalobjekt, Richtungsangabe und Verbteilen: <i>Ich habe ihm das Buch gestern <b>nicht</b> gegeben.</i> Teilnegation direkt vor dem verneinten Teil: <i>Nicht ich habe das gesagt, sondern er.</i></p>
<h4>Vorfeld (Position 1)</h4>
<p>Fast jedes Satzglied kann auf Position 1 stehen – dort steht das Thema oder etwas Betontes/Kontrastives: <i><b>Diesen Film</b> habe ich schon dreimal gesehen.</i></p>
<ex>Ich habe es ihm gestern wegen des Streits nicht erzählt.|I didn't tell him yesterday because of the argument.</ex>`, ex: `
order|Ich habe es ihr gestern gegeben.|I gave it to her yesterday.|Pronomen: Akkusativ vor Dativ
order|Er hat seiner Mutter einen Brief geschrieben.|He wrote his mother a letter.|Nomen: Dativ vor Akkusativ
order|Wir fahren morgen wegen des Feiertags mit dem Auto nach Hamburg.|Tomorrow we're driving to Hamburg because of the holiday.|Te-Ka-Mo-Lo
order|Gestern hat sie ihn im Supermarkt getroffen.|She met him in the supermarket yesterday.|Pronomen direkt nach dem Subjekt
mc|Hast du [ihm das Buch] zurückgegeben?|das Buch ihm;ihm zurück das Buch;das ihm Buch|Did you give him back the book?|Pronomen vor Nomen
mc|Ich habe [es ihm] schon gesagt.|ihm es;es ihn;ihm das|I've already told him.|zwei Pronomen: Akk. vor Dat.
mc|Ich kann heute leider [nicht] kommen.|nicht kann;kommen nicht;kein|Unfortunately I can't come today.|nicht vor dem Infinitiv
mc|Er wartet [nicht auf den Bus], sondern auf ein Taxi.|auf den Bus nicht;nicht den Bus auf;auf nicht den Bus|He isn't waiting for the bus, but for a taxi.|nicht vor dem Präpositionalobjekt
pick|Welcher Satz hat die neutrale Wortstellung?|Sie ist letzte Woche aus beruflichen Gründen mit dem Zug nach Paris gefahren.|Sie ist mit dem Zug nach Paris letzte Woche aus beruflichen Gründen gefahren.;Sie ist nach Paris mit dem Zug aus beruflichen Gründen letzte Woche gefahren.|Te-Ka-Mo-Lo
pick|Welcher Satz ist richtig?|Den Schlüssel habe ich nicht gefunden.|Den Schlüssel ich habe nicht gefunden.;Den Schlüssel habe nicht ich gefunden den.|Objekt auf Pos. 1 → Verb Pos. 2
tr|Stell „diesen Roman“ ins Vorfeld (Position 1).|Ich habe diesen Roman schon zweimal gelesen.|Diesen Roman habe ich schon zweimal gelesen.|I've already read this novel twice.|Vorfeld + Verb + Subjekt
tr|Ersetze beide Objekte durch Pronomen.|Ich zeige dem Kunden das Angebot.|Ich zeige es ihm.|I'm showing it to him.|Akkusativpronomen vor Dativpronomen
gap|Ich habe ihn gestern [nicht] angerufen.|Negation|I didn't call him yesterday.|Satznegation vor dem Partizip
gap|[Nicht] ich habe das Fenster geöffnet, sondern mein Kollege.|Negation (Kontrast)|It wasn't me who opened the window, but my colleague.|Teilnegation vor dem verneinten Teil
order|Aus diesem Grund haben wir uns gegen das Angebot entschieden.|For this reason we decided against the offer.|Kausale Angabe im Vorfeld
`},
{ id: 'c1_modalverg', lv: 'C1', t: 'Modalverben in der Vergangenheit: objektiv und subjektiv', en: 'Objective use (hat gehen müssen = had to go) versus subjective use (muss gegangen sein = must have gone). Hearsay and claims in the past: soll/will … gesagt haben.', learn: `
<table class="gt"><tr><th></th><th>objektiv (Pflicht, Fähigkeit …)</th><th>subjektiv (Vermutung, Behauptung)</th></tr>
<tr><td>Bedeutung</td><td>Er musste gehen. – Es war nötig.</td><td>Er muss gegangen sein. – Ich bin fast sicher, dass er gegangen ist.</td></tr>
<tr><td>Präteritum</td><td>Er <b>musste</b> gehen.</td><td>–</td></tr>
<tr><td>Perfekt</td><td>Er <b>hat</b> gehen <b>müssen</b>. (doppelter Infinitiv)</td><td>Er <b>muss</b> gegangen <b>sein</b>. (Modalverb Präsens + Infinitiv Perfekt)</td></tr></table>
<p>Im <b>Nebensatz</b> (objektiv): <i>…, weil er hat gehen müssen.</i> – das Hilfsverb steht <b>vor</b> den zwei Infinitiven.</p>
<p><b>sollen</b> (Hörensagen): <i>Sie soll sehr reich gewesen sein.</i> = Man sagt, dass sie reich war.<br><b>wollen</b> (Behauptung): <i>Er will nichts gesehen haben.</i> = Er behauptet, nichts gesehen zu haben.</p>
<ex>Er hat das Projekt allein beenden müssen.|He had to finish the project alone.</ex>
<ex>Der Täter soll durch das Fenster geflohen sein.|The perpetrator is said to have escaped through the window.</ex>`, ex: `
mc|Wir haben lange warten [müssen].|gemusst;muss;mussten|We had to wait a long time.|Perfekt objektiv: doppelter Infinitiv
mc|Der Boden ist nass. Es [muss] geregnet haben.|hat;musste;müsste haben|The ground is wet. It must have rained.|subjektiv: muss + Infinitiv Perfekt
mc|Er [will] den Unfall nicht gesehen haben.|soll;muss;wollte|He claims not to have seen the accident.|Behauptung des Subjekts → will
mc|Die Schauspielerin [soll] früher Lehrerin gewesen sein.|will;muss;sollte|The actress is said to have been a teacher in the past.|Hörensagen → soll
mc|Ich weiß, dass sie das allein [hat] machen müssen.|musste;hatte;haben|I know she had to do it alone.|Nebensatz: hat vor dem doppelten Infinitiv
mc|Sie ist nicht da. Sie [könnte] den Zug verpasst haben.|konnte;kann haben;hat können|She isn't here. She might have missed the train.|subjektiv, möglich → könnte + Infinitiv Perfekt
gap|Er hat gestern nicht kommen [können].|können|He wasn't able to come yesterday.|doppelter Infinitiv
gap|Sie müssen den Schlüssel verloren [haben].|haben/sein|They must have lost the key.|subjektiv: Partizip + haben
gap|Der Präsident soll gestern nach Paris geflogen [sein].|haben/sein|The president is said to have flown to Paris yesterday.|fliegen → sein
gap|Er [will] die ganze Nacht gearbeitet haben – das glaube ich nicht.|wollen|He claims to have worked all night – I don't believe it.|Behauptung → will
tr|Formuliere als Vermutung mit „müssen“.|Ich bin sicher, dass er die E-Mail gelesen hat.|Er muss die E-Mail gelesen haben.|He must have read the email.|muss + Partizip + haben
tr|Schreib im Perfekt (objektiv).|Ich musste den Termin absagen.|Ich habe den Termin absagen müssen.|I had to cancel the appointment.|hat + Infinitiv + müssen
tr|Formuliere mit „sollen“ (Hörensagen).|Man sagt, dass das Restaurant früher sehr gut war.|Das Restaurant soll früher sehr gut gewesen sein.|The restaurant is said to have been very good in the past.|soll + Partizip + sein
pick|Was bedeutet „Sie muss es vergessen haben“?|Ich bin fast sicher, dass sie es vergessen hat.|Sie war gezwungen, es zu vergessen.;Man sagt, dass sie es vergessen hat.|muss + Infinitiv Perfekt = starke Vermutung
order|Wir haben das Konzert leider absagen müssen.|Unfortunately we had to cancel the concert.|Perfekt mit Modalverb: doppelter Infinitiv am Ende
`},
{ id: 'c1_es', lv: 'C1', t: 'Das Wort „es“: Platzhalter und Korrelat', en: 'es as a placeholder in position 1 (Es kamen viele Gäste), as a correlate anticipating a clause (Ich finde es gut, dass …), in impersonal expressions (es gibt, es geht um) and when it disappears.', learn: `
<table class="gt"><tr><th>Funktion</th><th>Beispiel</th><th>Verschwindet es?</th></tr>
<tr><td><b>Platzhalter im Vorfeld</b> (das echte Subjekt kommt später)</td><td>Es kamen viele Gäste. Es wurde viel gelacht.</td><td>Ja, wenn etwas anderes auf Pos. 1 steht: Gestern kamen viele Gäste.</td></tr>
<tr><td><b>Korrelat</b> (kündigt dass-/Infinitivsatz an)</td><td>Ich finde es wichtig, dass du kommst. Es freut mich, dich zu sehen.</td><td>Oft optional, wenn der Nebensatz vorne steht: Dass du kommst, finde ich wichtig.</td></tr>
<tr><td><b>Festes Subjekt</b> (unpersönlich)</td><td>Es regnet. Es gibt … Es geht um … Es handelt sich um … Es geht mir gut.</td><td>Nein, nie.</td></tr></table>
<p>Beim Platzhalter-es richtet sich das Verb nach dem <b>echten Subjekt</b>: <i>Es <b>kamen</b> viele Leute.</i> (Plural!)</p>
<ex>Es handelt sich um ein Missverständnis.|It's a misunderstanding.</ex>
<ex>Mir ist es egal, ob du kommst.|I don't care whether you come.</ex>`, ex: `
mc|Es [warten] noch drei Kunden draußen.|wartet;warte;wartest|There are still three customers waiting outside.|Verb richtet sich nach dem echten Subjekt (Plural)
mc|In dem Artikel geht [es] um Klimaschutz.|er;das;sie|The article is about climate protection.|es geht um: festes es
mc|Gestern [wurde] auf der Party viel getanzt.|es wurde;wurden;es wurden|There was a lot of dancing at the party yesterday.|Vorfeld besetzt → Platzhalter-es fällt weg
mc|Ich finde [es] schade, dass du nicht kommst.|das;dies;ihn|I think it's a shame you're not coming.|Korrelat vor dem dass-Satz
mc|Bei dem Fund handelt es sich [um] eine römische Münze.|von;über;mit|The find is a Roman coin.|es handelt sich um
gap|[Es] gibt hier keinen Parkplatz.|Pronomen|There's no parking space here.|es gibt: festes es
gap|Mir fällt [es] schwer, früh aufzustehen.|Korrelat|I find it hard to get up early.|Korrelat vor Infinitivsatz
gap|Es [wurde] lange über das Thema diskutiert.|werden, Präteritum|The topic was discussed at length.|unpersönliches Passiv mit Platzhalter-es
gap|Es [ist] ein Brief für dich gekommen.|sein|A letter has come for you.|Perfekt mit sein, Subjekt: ein Brief
tr|Stell das Subjekt „viele Menschen“ nach vorne (ohne es).|Es nahmen viele Menschen an der Demonstration teil.|Viele Menschen nahmen an der Demonstration teil.|Many people took part in the demonstration.|Platzhalter-es entfällt
tr|Stell den dass-Satz nach vorne.|Es ist wichtig, dass alle pünktlich sind.|Dass alle pünktlich sind, ist wichtig.|It's important that everyone is on time.|Korrelat entfällt
pick|Welcher Satz ist richtig?|Heute wird nicht gearbeitet.|Heute wird es nicht gearbeitet.;Es heute wird nicht gearbeitet.|Vorfeld besetzt → kein Platzhalter-es
pick|Welcher Satz ist richtig?|Es geht ihm nach der Operation besser.|Ihm geht nach der Operation besser.;Er geht nach der Operation besser.|es geht + Dativ: es bleibt
order|Es freut mich sehr, Sie kennenzulernen.|I'm very pleased to meet you.|Korrelat es + Infinitivsatz
`},
{ id: 'c1_k2', lv: 'C1', t: 'Konjunktiv II erweitert: als ob, irreale Folgen, Distanz', en: 'Advanced Subjunctive II: comparisons (als ob / als wenn / als + verb), unreal consequences (zu … als dass, ohne dass), polite distance (Ich würde sagen …), and synthetic forms of strong verbs (käme, ginge, wüsste).', learn: `
<h4>Irreale Vergleiche</h4>
<p><b>als ob / als wenn</b> + Verb am Ende, oder <b>als</b> + Verb direkt danach:</p>
<ex>Er tut so, als ob er nichts wüsste.|He acts as if he knew nothing.</ex>
<ex>Sie sieht aus, als hätte sie die ganze Nacht nicht geschlafen.|She looks as if she hadn't slept all night.</ex>
<h4>Synthetische Formen (gehoben, oft bei häufigen Verben)</h4>
<table class="gt"><tr><th>Verb</th><th>Konj. II</th><th>Verb</th><th>Konj. II</th></tr>
<tr><td>kommen</td><td>käme</td><td>gehen</td><td>ginge</td></tr>
<tr><td>wissen</td><td>wüsste</td><td>geben</td><td>gäbe</td></tr>
<tr><td>finden</td><td>fände</td><td>lassen</td><td>ließe</td></tr>
<tr><td>brauchen</td><td>bräuchte</td><td>tun</td><td>täte</td></tr></table>
<h4>Weitere Verwendungen</h4>
<ul><li>Höfliche Distanz / vorsichtige Meinung: <i>Ich würde sagen, … Ich hätte da eine Frage.</i></li>
<li>Fast passiert: <i>Beinahe hätte ich den Zug verpasst.</i></li>
<li>Gerade erledigt: <i>So, das wäre geschafft!</i></li>
<li>Irreale Folge: <i>Es ist zu spät, als dass wir noch etwas ändern könnten.</i></li></ul>`, ex: `
mc|Er redet, als ob er alles [wüsste].|weiß;wusste;gewusst|He talks as if he knew everything.|als ob + Konj. II: wüsste
mc|Sie tat so, als [hätte] sie mich nicht gesehen.|ob hätte;hat;hatte|She acted as if she hadn't seen me.|als + Verb direkt danach
mc|Wenn er doch nur [käme]!|kommt;kam;komme|If only he would come!|kommen → käme
mc|[Beinahe] wäre ich hingefallen.|Kaum;Trotzdem;Sogar|I nearly fell over.|beinahe/fast + Konj. II
mc|Es [gäbe] da noch ein Problem.|gab;gibt;gebe|There would be one more problem.|vorsichtig/höflich: gäbe
mc|So, das [wäre] erledigt!|war;ist;sei|Right, that's done!|Abschluss: wäre
gap|Das Wasser ist zu kalt, als dass man darin baden [könnte].|können, Konj. II|The water is too cold to swim in.|als dass + Konj. II
gap|Er sieht aus, als ob er krank [wäre].|sein, Konj. II|He looks as if he were ill.|als ob + wäre
gap|Wenn ich du wäre, [ginge] ich zum Arzt.|gehen, synthetisch|If I were you, I'd go to the doctor.|gehen → ginge
gap|Ich [bräuchte] noch etwas Zeit.|brauchen, Konj. II|I would need a little more time.|brauchen → bräuchte
tr|Schreib mit „als“ (ohne „ob“).|Sie lacht, als ob sie nichts verstanden hätte.|Sie lacht, als hätte sie nichts verstanden.|She laughs as if she hadn't understood anything.|als + Verb direkt danach
tr|Ersetze „würde … geben“ durch die synthetische Form.|Wenn es keine Autos geben würde, wäre die Luft sauberer.|Wenn es keine Autos gäbe, wäre die Luft sauberer.|If there were no cars, the air would be cleaner.|geben → gäbe
pick|Welcher Satz ist richtig?|Er benimmt sich, als wäre er der Chef.|Er benimmt sich, als er der Chef wäre.;Er benimmt sich, als ob wäre er der Chef.|als + Verb sofort / als ob + Verb am Ende
order|Mir ist, als hätte ich diesen Mann schon einmal gesehen.|I feel as if I'd seen this man before.|als + Konj. II direkt danach
`},
{ id: 'c1_adjpraep', lv: 'C1', t: 'Adjektive und Nomen mit Präpositionen', en: 'Like verbs, many adjectives and nouns have fixed prepositions: stolz auf, abhängig von, interessiert an, zufrieden mit, Interesse an, Angst vor, Kritik an, Verständnis für.', learn: `
<table class="gt"><tr><th>Präposition</th><th>Adjektive</th><th>Nomen</th></tr>
<tr><td>auf + Akk.</td><td>stolz, neugierig, angewiesen, gespannt, eifersüchtig, wütend</td><td>Anspruch, Einfluss, Hoffnung, Lust, Rücksicht</td></tr>
<tr><td>an + Dat.</td><td>interessiert, beteiligt, reich, schuld</td><td>Interesse, Kritik, Mangel, Zweifel, Anteil, Bedarf</td></tr>
<tr><td>an + Akk.</td><td>gewöhnt</td><td>Erinnerung, Gedanke, Gewöhnung, Appell</td></tr>
<tr><td>für + Akk.</td><td>verantwortlich, zuständig, dankbar, bekannt, typisch</td><td>Verständnis, Begeisterung, Grund, Voraussetzung</td></tr>
<tr><td>von + Dat.</td><td>abhängig, begeistert, überzeugt, enttäuscht, müde</td><td>Abhängigkeit</td></tr>
<tr><td>mit + Dat.</td><td>zufrieden, einverstanden, befreundet, verheiratet, fertig</td><td>Erfahrung, Kontakt, Zusammenarbeit</td></tr>
<tr><td>über + Akk.</td><td>froh, glücklich, traurig, verärgert, erstaunt</td><td>Freude, Ärger, Diskussion, Überblick</td></tr>
<tr><td>vor + Dat.</td><td>sicher (= geschützt)</td><td>Angst, Respekt, Warnung, Schutz</td></tr>
<tr><td>zu + Dat.</td><td>bereit, fähig, freundlich, nett</td><td>Beitrag, Fähigkeit, Bereitschaft, Neigung</td></tr></table>
<ex>Wir sind sehr gespannt auf das Ergebnis.|We're very curious about the result.</ex>
<ex>Es besteht großer Bedarf an Fachkräften.|There is a great need for skilled workers.</ex>`, ex: `
mc|Sie ist sehr stolz [auf] ihre Tochter.|über;von;an|She's very proud of her daughter.|stolz auf + Akk.
mc|Er ist finanziell noch [von] seinen Eltern abhängig.|an;auf;mit|He is still financially dependent on his parents.|abhängig von
mc|Bist du [mit] dem Vorschlag einverstanden?|von;für;über|Do you agree with the proposal?|einverstanden mit
mc|Wer ist [für] diesen Bereich zuständig?|von;an;über|Who is responsible for this area?|zuständig für
mc|Es gibt großes Interesse [an] dem neuen Produkt.|für;auf;über|There is great interest in the new product.|Interesse an + Dat.
mc|Ich habe vollstes Verständnis [für] deine Situation.|über;von;mit|I fully understand your situation.|Verständnis für
mc|Wir sind erstaunt [über] die vielen Bewerbungen.|von;an;auf|We are astonished at the many applications.|erstaunt über
gap|Ich bin schon sehr gespannt [auf] den Film.|Präposition|I'm really looking forward to the film.|gespannt auf
gap|Viele Menschen haben Angst [vor] der Zukunft.|Präposition|Many people are afraid of the future.|Angst vor + Dat.
gap|Er ist an den Lärm in der Stadt [gewöhnt].|Adjektiv|He's used to the noise in the city.|gewöhnt an + Akk.
gap|Sie ist zu jedem Kompromiss [bereit].|Adjektiv|She's ready for any compromise.|bereit zu
gap|Es mangelt [an] qualifiziertem Personal.|Präposition|There's a shortage of qualified staff.|Mangel / mangeln an + Dat.
tr|Frag nach dem markierten Teil (Sache).|Sie ist mit ihrer neuen Wohnung sehr zufrieden.|Womit ist sie sehr zufrieden?|What is she very satisfied with?|wo + r + mit
pick|Welcher Satz ist richtig?|Der Lehrer ist von seiner Methode überzeugt.|Der Lehrer ist an seiner Methode überzeugt.;Der Lehrer ist über seine Methode überzeugt.|überzeugt von
order|Ich bin Ihnen sehr dankbar für Ihre Unterstützung.|I'm very grateful to you for your support.|dankbar (+ Dativ Person) für + Akk.
`},
{ id: 'c1_passiv_alt', lv: 'C1', t: 'Passivvarianten: bekommen-Passiv, erfolgen, finden', en: 'Further passive alternatives in formal German: the bekommen/kriegen passive (Er bekommt ein Buch geschenkt), Funktionsverben (erfolgen, finden, gelangen, stehen unter), gehören + participle, and reflexive constructions.', learn: `
<table class="gt"><tr><th>Form</th><th>Beispiel</th><th>= Passiv</th></tr>
<tr><td><b>bekommen / kriegen</b> + Partizip II (Dativ-Passiv)</td><td>Er bekommt das Paket zugeschickt.</td><td>Ihm wird das Paket zugeschickt.</td></tr>
<tr><td><b>erfolgen</b> + Nomen</td><td>Die Zahlung erfolgt per Überweisung.</td><td>Es wird per Überweisung gezahlt.</td></tr>
<tr><td>Nomen + <b>finden</b> (Anwendung, Beachtung, Zustimmung, Verwendung)</td><td>Der Vorschlag fand breite Zustimmung.</td><td>Dem Vorschlag wurde breit zugestimmt.</td></tr>
<tr><td><b>zur Anwendung / Sprache / Diskussion kommen</b></td><td>Das neue Verfahren kommt ab Mai zur Anwendung.</td><td>… wird ab Mai angewendet.</td></tr>
<tr><td><b>unter</b> + Nomen <b>stehen</b></td><td>Das Gebäude steht unter Denkmalschutz.</td><td>… ist denkmalgeschützt.</td></tr>
<tr><td><b>gehören</b> + Partizip II (umgangssprachlich, Notwendigkeit)</td><td>So jemand gehört bestraft.</td><td>… muss bestraft werden.</td></tr>
<tr><td>Reflexiv (sich + Verb)</td><td>Das Buch verkauft sich gut. Die Tür öffnet sich.</td><td>… wird gut verkauft.</td></tr></table>
<ex>Die Lieferung erfolgt innerhalb von drei Werktagen.|Delivery takes place within three working days.</ex>`, ex: `
mc|Sie [bekam] zum Geburtstag ein Fahrrad geschenkt.|wurde;hatte;gab|She was given a bike for her birthday.|bekommen-Passiv
mc|Die Anmeldung [erfolgt] ausschließlich online.|findet;steht;gelangt|Registration is exclusively online.|erfolgen = wird gemacht
mc|Seine Idee [fand] bei allen große Zustimmung.|bekam;erfolgte;stand|His idea met with broad approval from everyone.|Zustimmung finden
mc|Das Schloss steht unter [Denkmalschutz].|Denkmalschützung;Denkmal;Schutz des Denkmals|The castle is a listed building.|unter Denkmalschutz stehen
mc|Das neue Gesetz kommt ab Januar zur [Anwendung].|Verwendung finden;Benutzung;Gebrauch nehmen|The new law will be applied from January.|zur Anwendung kommen
mc|Das Buch [verkauft] sich sehr gut.|wird;lässt;bekommt|The book is selling very well.|reflexiv statt Passiv
gap|Ich habe die Unterlagen per Post [zugeschickt] bekommen.|zuschicken|I was sent the documents by post.|bekommen + Partizip II
gap|Die Auszahlung [erfolgt] am Monatsende.|erfolgen|Payment is made at the end of the month.|erfolgen, Präsens
gap|Diese Methode findet in der Medizin häufig [Anwendung/Verwendung].|Nomen|This method is frequently used in medicine.|Anwendung/Verwendung finden
gap|Der Täter gehört [bestraft]!|bestrafen|The perpetrator should be punished!|gehören + Partizip II
tr|Schreib mit dem bekommen-Passiv.|Mir wurde ein neuer Laptop geschenkt.|Ich bekam einen neuen Laptop geschenkt. // Ich habe einen neuen Laptop geschenkt bekommen.|I was given a new laptop as a present.|Dativ-Person → Subjekt, bekommen + Partizip II
tr|Schreib mit „erfolgen“.|Die Bezahlung wird bar gemacht.|Die Bezahlung erfolgt bar.|Payment is made in cash.|erfolgen statt wird gemacht
pick|Welcher Satz bedeutet „Ihm wurde der Führerschein entzogen“?|Er bekam den Führerschein entzogen.|Er entzog den Führerschein.;Er wurde den Führerschein entzogen.|bekommen-Passiv: Dativ-Person wird Subjekt
order|Der Vorschlag fand keine Beachtung.|The proposal received no attention.|Beachtung finden
`}
);
