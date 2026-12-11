// Grammatik-Kurs B1. Format of lessons and exercise lines: see the comment above GK in js/app.js.
window.GK = window.GK || [];
GK.push(
{ id: 'b1_praet', lv: 'B1', t: 'Präteritum aller Verben', en: 'The simple past is used in written narratives (stories, reports). Regular: stem + -te; irregular: new stem without ending for ich/er.', learn: `
<p>In Texten, Geschichten und Berichten benutzt man das <b>Präteritum</b>.</p>
<table class="gt"><tr><th></th><th>regelmäßig (machen)</th><th>unregelmäßig (gehen)</th><th>gemischt (denken)</th></tr>
<tr><td>ich</td><td>mach<b>te</b></td><td>ging</td><td>dach<b>te</b></td></tr>
<tr><td>du</td><td>mach<b>test</b></td><td>ging<b>st</b></td><td>dach<b>test</b></td></tr>
<tr><td>er/sie/es</td><td>mach<b>te</b></td><td>ging</td><td>dach<b>te</b></td></tr>
<tr><td>wir</td><td>mach<b>ten</b></td><td>ging<b>en</b></td><td>dach<b>ten</b></td></tr>
<tr><td>ihr</td><td>mach<b>tet</b></td><td>ging<b>t</b></td><td>dach<b>tet</b></td></tr>
<tr><td>sie/Sie</td><td>mach<b>ten</b></td><td>ging<b>en</b></td><td>dach<b>ten</b></td></tr></table>
<p><b>ich</b> und <b>er/sie/es</b> haben die gleiche Form – bei unregelmäßigen Verben <b>ohne Endung</b>. Stamm auf -t/-d: arbeit<b>e</b>te, red<b>e</b>te.</p>
<p>Wichtige unregelmäßige Formen: <i>kommen → kam, sehen → sah, geben → gab, nehmen → nahm, finden → fand, sprechen → sprach, schreiben → schrieb, bleiben → blieb, fahren → fuhr, laufen → lief, stehen → stand, sitzen → saß, wissen → wusste, bringen → brachte, werden → wurde</i>.</p>
<p>Trennbare Verben trennen sich auch im Präteritum: <i>Der Zug kam pünktlich an.</i></p>
<ex>Es war einmal ein König, der hatte drei Töchter.|Once upon a time there was a king who had three daughters.</ex>
<ex>Sie öffnete die Tür und sah einen Mann.|She opened the door and saw a man.</ex>`, ex: `
mc|Gestern [kam] er sehr spät nach Hause.|kommte;kamm;kamt|Yesterday he came home very late.|kommen → kam
mc|Sie [fand] den Schlüssel unter dem Sofa.|findete;fund;fandte|She found the key under the sofa.|finden → fand
mc|Wir [arbeiteten] bis spät in die Nacht.|arbeitten;arbeiteden;arbeitete|We worked late into the night.|Stamm auf -t: arbeiteten
mc|Der Zug [fuhr] um 8 Uhr ab.|fahrte;fährte;fuhrte|The train left at 8 o'clock.|fahren → fuhr
mc|Ich [dachte] lange über das Problem nach.|denkte;dankte;dachtete|I thought about the problem for a long time.|denken → dachte
mc|Plötzlich [stand] ein Mann vor der Tür.|stehte;stund;standte|Suddenly a man was standing at the door.|stehen → stand
mc|Er [sprach] sehr leise.|sprechte;sprichte;spracht|He spoke very quietly.|sprechen → sprach
gap|Als Kind [spielte] ich oft im Garten.|spielen|As a child I often played in the garden.|regelmäßig: spielte
gap|Sie [schrieb] ihm einen langen Brief.|schreiben|She wrote him a long letter.|schreiben → schrieb
gap|Wir [blieben] drei Wochen in Italien.|bleiben|We stayed in Italy for three weeks.|bleiben → blieben
gap|Er [gab] mir seine Telefonnummer.|geben|He gave me his phone number.|geben → gab
gap|Der Film [begann] um 20 Uhr.|beginnen|The film started at 8 pm.|beginnen → begann
gap|Niemand [wusste] die Antwort.|wissen|Nobody knew the answer.|wissen → wusste
tr|Schreib den Satz im Präteritum.|Sie läuft schnell nach Hause.|Sie lief schnell nach Hause.|She ran home quickly.|laufen → lief
tr|Schreib den Satz im Präteritum.|Der Bus kommt pünktlich an.|Der Bus kam pünktlich an.|The bus arrived on time.|trennbar: kam … an
pick|Welcher Satz ist richtig?|Er nahm den Bus und fuhr in die Stadt.|Er nehmte den Bus und fahrte in die Stadt.;Er nahmte den Bus und fuhrte in die Stadt.|nehmen → nahm, fahren → fuhr
order|Am Abend saßen wir im Garten.|In the evening we sat in the garden.|sitzen → saßen
`},
{ id: 'b1_plusq', lv: 'B1', t: 'Plusquamperfekt und nachdem', en: 'The past perfect (hatte/war + participle) describes something that happened before another past event. Often with nachdem.', learn: `
<p>Das <b>Plusquamperfekt</b> zeigt: Das passierte <b>noch früher</b> als etwas anderes in der Vergangenheit. Bildung: <b>hatte / war</b> (Präteritum) + <b>Partizip II</b>.</p>
<ex>Als ich ankam, war der Zug schon abgefahren.|When I arrived, the train had already left.</ex>
<ex>Ich hatte das Buch schon gelesen, deshalb kannte ich das Ende.|I had already read the book, so I knew the ending.</ex>
<h4>nachdem</h4>
<p>Mit <b>nachdem</b> wechselt die Zeitform: Nebensatz eine Stufe früher als der Hauptsatz.</p>
<table class="gt"><tr><th>Nebensatz (nachdem)</th><th>Hauptsatz</th></tr>
<tr><td>Plusquamperfekt: Nachdem ich gegessen <b>hatte</b>,</td><td>Präteritum/Perfekt: <b>ging</b> ich spazieren.</td></tr>
<tr><td>Perfekt: Nachdem ich gegessen <b>habe</b>,</td><td>Präsens: <b>gehe</b> ich spazieren.</td></tr></table>`, ex: `
mc|Als wir ankamen, [hatte] der Film schon begonnen.|hat;war;ist|When we arrived, the film had already started.|beginnen → haben; Vorvergangenheit → hatte
mc|Er war müde, weil er schlecht geschlafen [hatte].|hat;war;habe|He was tired because he had slept badly.|Plusquamperfekt: hatte + Partizip
mc|Nachdem sie ihre Prüfung bestanden hatte, [feierte] sie mit Freunden.|feiert;hatte gefeiert;feiere|After she had passed her exam she celebrated with friends.|nachdem + Plusquamperfekt → Hauptsatz Präteritum
mc|Ich konnte nicht in die Wohnung, denn ich [hatte] den Schlüssel vergessen.|habe;war;bin|I couldn't get into the flat because I had forgotten the key.|vergessen → hatte vergessen
mc|Sie [waren] schon nach Hause gegangen.|hatten;sind;haben|They had already gone home.|gehen → sein → waren gegangen
gap|Nachdem er gefrühstückt [hatte], las er die Zeitung.|haben|After he had had breakfast he read the newspaper.|Plusquamperfekt: hatte
gap|Als ich am Bahnhof ankam, [war] der Zug schon weg.|sein|When I got to the station, the train was already gone.|sein → war
gap|Wir hatten so etwas noch nie [gesehen].|sehen|We had never seen anything like it.|sehen → gesehen
gap|Ich war vorher noch nie in Wien [gewesen].|sein|I had never been to Vienna before.|sein → gewesen
gap|Nachdem die Gäste [gegangen] waren, räumten wir auf.|gehen|After the guests had left, we tidied up.|gehen → gegangen
tr|Schreib den Satz im Plusquamperfekt.|Ich kaufe ein Ticket.|Ich hatte ein Ticket gekauft.|I had bought a ticket.|hatte + Partizip II
tr|Schreib den Satz im Plusquamperfekt.|Sie fährt nach Hause.|Sie war nach Hause gefahren.|She had driven home.|fahren → war gefahren
tr|Verbinde mit „nachdem“ (Plusquamperfekt + Präteritum).|Er duschte. Er zog sich an.|Nachdem er geduscht hatte, zog er sich an.|After he had showered, he got dressed.|nachdem + Plusquamperfekt
pick|Welcher Satz ist richtig?|Nachdem ich die Arbeit beendet habe, gehe ich nach Hause.|Nachdem ich die Arbeit beende, gehe ich nach Hause.;Nachdem ich die Arbeit beendet hatte, gehe ich nach Hause.|Hauptsatz Präsens → nachdem + Perfekt
order|Er hatte den Zug verpasst.|He had missed the train.|hatte Pos. 2, Partizip am Ende
`},
{ id: 'b1_fut', lv: 'B1', t: 'Futur I', en: 'Future tense: werden + infinitive. Used for promises, predictions, plans and assumptions about the present (wohl).', learn: `
<p>Bildung: <b>werden</b> (Position 2) + <b>Infinitiv</b> (Ende).</p>
<table class="gt"><tr><th></th><th>werden</th></tr><tr><td>ich</td><td>werde</td></tr><tr><td>du</td><td>wirst</td></tr><tr><td>er/sie/es</td><td>wird</td></tr><tr><td>wir</td><td>werden</td></tr><tr><td>ihr</td><td>werdet</td></tr><tr><td>sie/Sie</td><td>werden</td></tr></table>
<p>Für die Zukunft benutzt man oft das <b>Präsens + Zeitangabe</b>. Das Futur I betont:</p>
<ul><li><b>Versprechen / Vorsatz:</b> <i>Ich werde dich nie vergessen. Ab morgen werde ich mehr Sport machen.</i></li>
<li><b>Prognose:</b> <i>Morgen wird es regnen.</i></li>
<li><b>Vermutung über die Gegenwart</b> (oft mit <i>wohl, wahrscheinlich, sicher</i>): <i>Er wird wohl krank sein.</i></li></ul>
<p>Im Nebensatz steht werden am Ende: <i>Ich glaube, dass es morgen regnen <b>wird</b>.</i></p>
<ex>Ich werde dich morgen anrufen.|I'll call you tomorrow.</ex>
<ex>Wo ist Paul? – Er wird wohl noch im Büro sein.|Where's Paul? – He's probably still at the office.</ex>`, ex: `
mc|Morgen [wird] es schneien.|werdet;wirst;werde|It will snow tomorrow.|es → wird
mc|Ich [werde] dir helfen, versprochen!|wird;wirst;werden|I'll help you, I promise!|ich → werde
mc|[Wirst] du am Wochenende arbeiten?|Wird;Werdet;Werde|Will you work at the weekend?|du → wirst
mc|Ihr [werdet] die Prüfung bestimmt schaffen.|werden;wird;wirst|You'll definitely pass the exam.|ihr → werdet
mc|Er antwortet nicht. Er wird wohl [schlafen].|schläft;geschlafen;zu schlafen|He isn't answering. He's probably asleep.|werden + Infinitiv: Vermutung
mc|Ich glaube, dass die Preise steigen [werden].|wird;werdet;würden|I think prices will rise.|im Nebensatz: werden am Ende
gap|Wir [werden] nächstes Jahr heiraten.|werden|We're going to get married next year.|wir → werden
gap|Das [wird] sicher teuer.|werden|That will certainly be expensive.|das → wird
gap|Sie werden das Paket morgen [bekommen].|bekommen|You will receive the parcel tomorrow.|Infinitiv am Ende
gap|Ab heute [werde] ich weniger Zucker essen.|werden|From today I'm going to eat less sugar.|Vorsatz: ich werde
tr|Schreib den Satz im Futur I.|Ich rufe dich an.|Ich werde dich anrufen.|I'll call you.|werden + Infinitiv (zusammen)
tr|Schreib den Satz im Futur I.|Es gibt ein Gewitter.|Es wird ein Gewitter geben.|There will be a thunderstorm.|werden + Infinitiv am Ende
tr|Drück eine Vermutung aus (wohl + Futur I).|Sie ist im Urlaub.|Sie wird wohl im Urlaub sein.|She's probably on holiday.|Vermutung: wird wohl … sein
pick|Welcher Satz ist richtig?|Wir werden morgen früh losfahren.|Wir werden morgen früh fahren los.;Wir wird morgen früh losfahren.|werden + Infinitiv (trennbares Verb zusammen)
order|Nächste Woche werde ich meine Großeltern besuchen.|Next week I'm going to visit my grandparents.|werden Pos. 2, Infinitiv am Ende
`},
{ id: 'b1_adj', lv: 'B1', t: 'Adjektivdeklination: alle Fälle', en: 'Full adjective declension in all four cases: after der-words (weak: -e/-en), after ein-words (mixed), and without an article (strong: endings like der/die/das).', learn: `
<p><b>Nach der, dieser, jeder, welcher</b> (schwach): nur <b>-e</b> oder <b>-en</b>.</p>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>
<tr><td>Nom.</td><td>der gut<b>e</b> Wein</td><td>die gut<b>e</b> Idee</td><td>das gut<b>e</b> Buch</td><td>die gut<b>en</b> Freunde</td></tr>
<tr><td>Akk.</td><td>den gut<b>en</b> Wein</td><td>die gut<b>e</b> Idee</td><td>das gut<b>e</b> Buch</td><td>die gut<b>en</b> Freunde</td></tr>
<tr><td>Dat.</td><td>dem gut<b>en</b> Wein</td><td>der gut<b>en</b> Idee</td><td>dem gut<b>en</b> Buch</td><td>den gut<b>en</b> Freunden</td></tr>
<tr><td>Gen.</td><td>des gut<b>en</b> Weins</td><td>der gut<b>en</b> Idee</td><td>des gut<b>en</b> Buches</td><td>der gut<b>en</b> Freunde</td></tr></table>
<p><b>Nach ein, kein, mein</b> (gemischt): wie oben, aber <b>Nom. m -er, Nom./Akk. n -es</b>: <i>ein guter Wein, ein gutes Buch</i>; Dativ/Genitiv immer <b>-en</b>: <i>mit einem guten Freund</i>.</p>
<p><b>Ohne Artikel</b> (stark): Das Adjektiv übernimmt die Endung des bestimmten Artikels: <i>heiß<b>er</b> Tee (der), kalt<b>e</b> Milch (die), frisch<b>es</b> Brot (das), mit heiß<b>em</b> Wasser (dem)</i>. Ausnahme: Genitiv m/n <b>-en</b>: <i>trotz schlecht<b>en</b> Wetters</i>.</p>
<ex>Wir wohnen in einem alten Haus mit einem großen Garten.|We live in an old house with a big garden.</ex>
<ex>Bei schönem Wetter essen wir draußen.|When the weather is nice we eat outside.</ex>`, ex: `
mc|Ich wohne in einem [kleinen] Dorf.|kleines;kleinem;kleiner|I live in a small village.|nach einem (Dativ) → -en
mc|Mit [heißem] Wasser geht es besser.|heißen;heißes;heiße|It works better with hot water.|ohne Artikel, Dativ neutral → -em
mc|Sie trinkt gern [schwarzen] Kaffee.|schwarzer;schwarzes;schwarzem|She likes drinking black coffee.|ohne Artikel, Akk. maskulin → -en
mc|Das ist die Tasche der [jungen] Frau.|junge;junger;jungem|That's the young woman's bag.|Genitiv → -en
mc|Ich habe [frisches] Brot gekauft.|frische;frischen;frischer|I bought fresh bread.|ohne Artikel, Akk. neutral → -es
mc|Wir sprechen mit dem [neuen] Kollegen.|neue;neuem;neuer|We're talking to the new colleague.|dem → -en
mc|[Liebe] Grüße aus Hamburg!|Lieben;Lieber;Liebes|Best wishes from Hamburg!|ohne Artikel, Plural Nom./Akk. → -e
mc|Trotz des [schlechten] Wetters fahren wir los.|schlechte;schlechtes;schlechter|Despite the bad weather we're setting off.|Genitiv nach des → -en
gap|Er fährt ein [rotes] Auto.|rot|He drives a red car.|ein + neutral Akk. → -es
gap|Ich helfe dem [alten] Mann.|alt|I'm helping the old man.|dem → -en
gap|Das sind meine [besten] Freunde.|gut (Superlativ)|These are my best friends.|meine + Plural → -en
gap|Bei [gutem] Wetter gehen wir wandern.|gut|In good weather we go hiking.|ohne Artikel, Dativ neutral → -em
gap|Er trägt eine Jacke aus [weichem] Leder.|weich|He's wearing a jacket made of soft leather.|ohne Artikel, Dativ neutral (das Leder) → -em
gap|Kennst du diesen [jungen] Schauspieler?|jung|Do you know this young actor?|diesen → -en
pick|Welcher Satz ist richtig?|Er wohnt mit seiner kleinen Tochter in Bonn.|Er wohnt mit seiner kleine Tochter in Bonn.;Er wohnt mit seiner kleiner Tochter in Bonn.|Dativ nach seiner → -en
order|Wir haben einen anstrengenden Tag gehabt.|We've had a tiring day.|einen → -en
`},
{ id: 'b1_rel', lv: 'B1', t: 'Relativsätze', en: 'Relative clauses describe a noun. The relative pronoun takes gender and number from the noun, but its case from its role in the relative clause. Verb at the end.', learn: `
<p>Das Relativpronomen hat das <b>Genus/Numerus vom Bezugswort</b>, aber den <b>Kasus von seiner Rolle im Relativsatz</b>. Das Verb steht am Ende.</p>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>
<tr><td>Nom.</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Akk.</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dat.</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
<tr><td>Gen.</td><td>dessen</td><td>deren</td><td>dessen</td><td>deren</td></tr></table>
<ex>Das ist der Mann, der neben mir wohnt.|That's the man who lives next to me. (Nom.)</ex>
<ex>Das ist der Mann, den ich gestern getroffen habe.|That's the man I met yesterday. (Akk.)</ex>
<ex>Das ist der Mann, dem ich geholfen habe.|That's the man I helped. (Dat.)</ex>
<p><b>Mit Präposition</b>: Die Präposition steht vor dem Relativpronomen: <i>Die Firma, <b>bei der</b> ich arbeite, …  Der Freund, <b>mit dem</b> ich reise, …</i></p>
<p>Nach <b>alles, etwas, nichts, das</b> und Superlativen: <b>was</b> (<i>Das ist alles, was ich weiß.</i>). Nach Orten: <b>wo</b> (<i>die Stadt, wo ich wohne</i>).</p>`, ex: `
mc|Der Bus, [der] gerade abfährt, fährt zum Bahnhof.|den;dem;die|The bus that is just leaving goes to the station.|Subjekt im Relativsatz → Nom. der
mc|Das ist die Frau, [die] ich im Kurs kennengelernt habe.|der;den;deren|That's the woman I met on the course.|die Frau, Akk. → die
mc|Der Kollege, [dem] ich das Buch geliehen habe, ist krank.|den;der;dessen|The colleague I lent the book to is ill.|leihen: Person im Dativ → dem
mc|Die Kinder, [denen] ich Nachhilfe gebe, sind sehr nett.|den;die;deren|The children I tutor are very nice.|Dativ Plural → denen
mc|Das ist das Hotel, [in dem] wir gewohnt haben.|in das;in der;wo dem|That's the hotel we stayed in.|wohnen in + Dativ, das Hotel → in dem
mc|Er hat alles vergessen, [was] ich ihm gesagt habe.|das;dass;welches|He forgot everything I told him.|nach alles → was
mc|Wie heißt die Firma, [bei der] du arbeitest?|bei die;bei dem;wo der|What's the name of the company you work for?|bei + Dativ, die Firma → bei der
gap|Kennst du den Film, [den] alle so toll finden?|Relativpronomen|Do you know the film that everyone thinks is so great?|der Film, Akk. → den
gap|Das Auto, [das] vor dem Haus steht, gehört mir.|Relativpronomen|The car that's parked in front of the house is mine.|das Auto, Nom. → das
gap|Die Freundin, mit [der] ich in Urlaub fahre, heißt Mia.|Relativpronomen|The friend I'm going on holiday with is called Mia.|mit + Dativ, feminin → der
gap|Der Mann, [dessen] Auto kaputt ist, wartet auf den Bus.|Relativpronomen, Genitiv|The man whose car is broken is waiting for the bus.|Genitiv maskulin → dessen
tr|Verbinde mit einem Relativsatz.|Ich lese ein Buch. Das Buch ist sehr spannend.|Ich lese ein Buch, das sehr spannend ist.|I'm reading a book that is very exciting.|das Buch, Nom. → das; Verb am Ende
tr|Verbinde mit einem Relativsatz.|Das ist mein Nachbar. Ich helfe ihm oft.|Das ist mein Nachbar, dem ich oft helfe.|That's my neighbour, whom I often help.|helfen + Dativ → dem
pick|Welcher Satz ist richtig?|Das ist das Beste, was ich je gegessen habe.|Das ist das Beste, das ich je gegessen habe.;Das ist das Beste, dass ich je gegessen habe.|nach Superlativ (das Beste) → was
order|Die Stadt, in der ich geboren bin, liegt am Meer.|The town where I was born is by the sea.|Präposition + Relativpronomen, Verb am Ende
`},
{ id: 'b1_passiv', lv: 'B1', t: 'Passiv Präsens und Präteritum', en: 'The passive focuses on the action, not on who does it: werden + past participle. Past: wurde + participle. The agent (if needed) with von + dative.', learn: `
<p><b>Aktiv:</b> Wer tut etwas? <i>Der Mechaniker repariert das Auto.</i><br><b>Passiv:</b> Was passiert? <i>Das Auto <b>wird</b> repariert.</i></p>
<table class="gt"><tr><th>Zeit</th><th>Bildung</th><th>Beispiel</th></tr>
<tr><td>Präsens</td><td>werden + Partizip II</td><td>Das Auto <b>wird</b> repariert.</td></tr>
<tr><td>Präteritum</td><td>wurde + Partizip II</td><td>Das Auto <b>wurde</b> repariert.</td></tr>
<tr><td>Perfekt</td><td>ist + Partizip II + <b>worden</b></td><td>Das Auto <b>ist</b> repariert <b>worden</b>.</td></tr></table>
<p>Das Akkusativobjekt des Aktivsatzes wird zum Subjekt (Nominativ). Der „Täter“ ist oft unwichtig; wenn nötig: <b>von + Dativ</b>: <i>Das Haus wurde <b>von einem berühmten Architekten</b> gebaut.</i></p>
<p>Ohne Subjekt (unpersönliches Passiv): <i>Hier <b>wird</b> nicht geraucht. Am Sonntag wird nicht gearbeitet.</i></p>
<ex>In Österreich wird Deutsch gesprochen.|German is spoken in Austria.</ex>
<ex>Die Brücke wurde 1890 gebaut.|The bridge was built in 1890.</ex>`, ex: `
mc|Das Essen [wird] gerade gekocht.|wurde;werden;ist|The food is being cooked right now.|Präsens: wird + Partizip
mc|Die Briefe [werden] jeden Morgen verteilt.|wird;wurde;werdet|The letters are delivered every morning.|Plural → werden
mc|Amerika [wurde] 1492 von Kolumbus erreicht.|wird;würde;worden|America was reached by Columbus in 1492.|Vergangenheit → wurde
mc|Der Patient wurde sofort [operiert].|operieren;geoperiert;operierte|The patient was operated on immediately.|-ieren: Partizip ohne ge-
mc|Das Bild wurde [von] einem Kind gemalt.|durch;mit;bei|The picture was painted by a child.|Täter → von + Dativ
mc|Hier [wird] nicht geraucht.|werden;ist;wurden|There is no smoking here.|unpersönliches Passiv → wird
gap|In der Schweiz [wird] Französisch gesprochen.|werden, Präsens|French is spoken in Switzerland.|wird + Partizip
gap|Die Fenster werden morgen [geputzt].|putzen|The windows will be cleaned tomorrow.|Partizip II am Ende
gap|Das Museum [wurde] im 19. Jahrhundert gebaut.|werden, Präteritum|The museum was built in the 19th century.|Vergangenheit → wurde
gap|Die Gäste wurden herzlich [begrüßt].|begrüßen|The guests were warmly welcomed.|be- → kein ge-
gap|Mein Fahrrad ist gestohlen [worden].|werden, Perfekt Passiv|My bike has been stolen.|Perfekt Passiv: ist … worden
tr|Schreib den Satz im Passiv (Präsens).|Man repariert die Heizung.|Die Heizung wird repariert.|The heating is being repaired.|Akk.-Objekt → Subjekt
tr|Schreib den Satz im Passiv (Präteritum).|Man verkaufte das Haus.|Das Haus wurde verkauft.|The house was sold.|wurde + Partizip
tr|Schreib den Satz im Passiv (Präsens) mit „von“.|Der Lehrer korrigiert die Tests.|Die Tests werden von dem Lehrer korrigiert. // Die Tests werden vom Lehrer korrigiert.|The tests are corrected by the teacher.|Täter mit von + Dativ
pick|Welcher Satz ist richtig?|Der Brief wurde gestern geschrieben.|Der Brief wurde gestern geschreibt.;Der Brief würde gestern geschrieben.|schreiben → geschrieben; Präteritum: wurde
order|Die Pakete werden morgen geliefert.|The parcels will be delivered tomorrow.|werden Pos. 2, Partizip am Ende
`},
{ id: 'b1_k2', lv: 'B1', t: 'Konjunktiv II: Wünsche, Höflichkeit, Bedingungen', en: 'Subjunctive II for wishes, polite requests, advice and unreal conditions: würde + infinitive; hätte, wäre, könnte, müsste, sollte.', learn: `
<p>Der Konjunktiv II drückt <b>Irreales</b>, <b>Wünsche</b>, <b>Höflichkeit</b> und <b>Ratschläge</b> aus.</p>
<table class="gt"><tr><th></th><th>sein</th><th>haben</th><th>werden</th><th>können</th><th>müssen</th><th>sollen</th></tr>
<tr><td>ich</td><td>wäre</td><td>hätte</td><td>würde</td><td>könnte</td><td>müsste</td><td>sollte</td></tr>
<tr><td>du</td><td>wär(e)st</td><td>hättest</td><td>würdest</td><td>könntest</td><td>müsstest</td><td>solltest</td></tr>
<tr><td>er/sie/es</td><td>wäre</td><td>hätte</td><td>würde</td><td>könnte</td><td>müsste</td><td>sollte</td></tr>
<tr><td>wir</td><td>wären</td><td>hätten</td><td>würden</td><td>könnten</td><td>müssten</td><td>sollten</td></tr></table>
<p>Andere Verben meist mit <b>würde + Infinitiv</b>: <i>Ich würde gern reisen.</i></p>
<ul><li><b>Wunsch:</b> <i>Ich hätte gern mehr Zeit. Wenn ich doch reich wäre!</i></li>
<li><b>Höflich:</b> <i>Könnten Sie mir helfen? Würden Sie bitte das Fenster schließen?</i></li>
<li><b>Rat:</b> <i>Du solltest mehr schlafen. An deiner Stelle würde ich zum Arzt gehen.</i></li>
<li><b>Irreale Bedingung:</b> <i>Wenn ich Zeit hätte, würde ich mitkommen.</i> (Ich habe keine Zeit.)</li></ul>
<ex>Wenn ich du wäre, würde ich das Angebot annehmen.|If I were you, I'd accept the offer.</ex>`, ex: `
mc|Wenn ich Zeit [hätte], würde ich dich besuchen.|habe;hatte;haben würde|If I had time, I'd visit you.|irreale Bedingung → hätte
mc|[Könnten] Sie mir bitte helfen?|Können;Konnten;Kannten|Could you help me, please?|höfliche Bitte → könnten
mc|Du [solltest] weniger arbeiten.|sollst;sollen;solltet|You should work less.|Ratschlag → solltest
mc|Wenn ich reich [wäre], würde ich eine Weltreise machen.|war;bin;würde|If I were rich, I'd travel around the world.|sein → wäre
mc|Ich [würde] gern Spanisch lernen.|werde;wurde;wird|I'd like to learn Spanish.|Wunsch: würde + Infinitiv
mc|An deiner Stelle [würde] ich das nicht machen.|werde;wäre;hätte|If I were you, I wouldn't do that.|Rat: würde + Infinitiv
mc|Ich [hätte] gern ein Kilo Tomaten.|habe;hatte;wäre|I'd like a kilo of tomatoes.|höflich bestellen: hätte gern
gap|[Würden] Sie bitte die Tür schließen?|werden|Would you please close the door?|höflich: würden
gap|Wenn es nicht so kalt [wäre], könnten wir schwimmen gehen.|sein|If it weren't so cold, we could go swimming.|sein → wäre
gap|Er [müsste] eigentlich schon hier sein.|müssen|He should actually be here already.|Vermutung/Erwartung: müsste
gap|Wir [könnten] am Samstag ins Kino gehen.|können|We could go to the cinema on Saturday.|Vorschlag: könnten
gap|Wenn ich doch nur mehr Geld [hätte]!|haben|If only I had more money!|Wunsch → hätte
tr|Mach einen irrealen Bedingungssatz.|Ich habe kein Auto. Ich fahre nicht ans Meer.|Wenn ich ein Auto hätte, würde ich ans Meer fahren.|If I had a car, I'd drive to the seaside.|Wenn + hätte, … würde + Infinitiv
tr|Formuliere höflich mit „könnten“.|Geben Sie mir das Salz!|Könnten Sie mir das Salz geben?|Could you pass me the salt?|höflich: Könnten Sie …?
pick|Welcher Satz ist richtig?|Wenn ich du wäre, würde ich ihn anrufen.|Wenn ich du würde, wäre ich ihn anrufen.;Wenn ich du bin, würde ich ihn anrufen.|Wenn … wäre, … würde
order|Ich würde gern mit dir tanzen.|I'd love to dance with you.|würde Pos. 2, Infinitiv am Ende
`},
{ id: 'b1_zu', lv: 'B1', t: 'Infinitiv mit zu', en: 'After many verbs, nouns and adjectives the infinitive takes zu (Ich habe vor, … zu reisen). Separable verbs: anzurufen. Not after modal verbs.', learn: `
<p>Nach vielen Verben (<b>anfangen, aufhören, beginnen, vergessen, versuchen, vorhaben, planen, hoffen, sich freuen, Lust haben, Zeit haben, es ist wichtig/schwer/schön</b> …) steht der <b>Infinitiv mit zu</b> am Satzende.</p>
<ex>Ich habe vergessen, die Tür abzuschließen.|I forgot to lock the door.</ex>
<ex>Es ist wichtig, regelmäßig Sport zu machen.|It's important to do sport regularly.</ex>
<ex>Hast du Lust, heute Abend ins Kino zu gehen?|Do you fancy going to the cinema tonight?</ex>
<p><b>Trennbare Verben:</b> zu steht zwischen Präfix und Verb: <i>an<b>zu</b>rufen, ein<b>zu</b>kaufen, auf<b>zu</b>stehen</i>.</p>
<p><b>Ohne zu</b> nach: Modalverben, werden, lassen, Bewegungsverben (gehen, fahren), sehen/hören: <i>Ich muss arbeiten. Wir gehen schwimmen.</i></p>
<p>Infinitivsatz und Nebensatz: Bei gleichem Subjekt oft Infinitiv statt dass-Satz: <i>Ich hoffe, dass ich bald komme. → Ich hoffe, bald zu kommen.</i></p>`, ex: `
mc|Ich versuche, mehr Wasser [zu trinken].|trinken;zu trinke;trinken zu|I'm trying to drink more water.|versuchen + zu + Infinitiv
mc|Vergiss nicht, mich [anzurufen]!|zu anrufen;anrufen;anrufen zu|Don't forget to call me!|trennbar: an-zu-rufen
mc|Ich muss heute [arbeiten].|zu arbeiten;arbeiten zu;gearbeitet|I have to work today.|Modalverb → ohne zu
mc|Es ist schwer, eine Wohnung [zu finden].|finden;zu gefunden;findet|It's hard to find a flat.|es ist schwer + zu
mc|Wir haben vor, im Sommer [zu verreisen].|verzureisen;verreisen zu;zu verreist|We're planning to go away in summer.|ver- ist untrennbar → zu verreisen
mc|Er hat aufgehört [zu rauchen].|rauchen;zu raucht;geraucht|He has stopped smoking.|aufhören + zu
gap|Hast du Zeit, mir [zu helfen]?|helfen|Do you have time to help me?|Zeit haben + zu
gap|Es macht Spaß, mit dir [zu reden].|reden|It's fun to talk to you.|es macht Spaß + zu
gap|Ich habe keine Lust, [aufzustehen].|aufstehen|I don't feel like getting up.|trennbar: auf-zu-stehen
gap|Sie beginnt, ihr Zimmer [aufzuräumen].|aufräumen|She starts tidying her room.|trennbar: auf-zu-räumen
gap|Wir gehen heute [schwimmen].|schwimmen|We're going swimming today.|gehen + Infinitiv ohne zu
tr|Schreib einen Infinitivsatz mit „zu“.|Ich hoffe, dass ich die Prüfung bestehe.|Ich hoffe, die Prüfung zu bestehen.|I hope to pass the exam.|gleiches Subjekt → zu + Infinitiv
tr|Verbinde mit „zu“.|Ich habe vergessen. Ich kaufe Milch ein.|Ich habe vergessen, Milch einzukaufen.|I forgot to buy milk.|trennbar: einzukaufen
pick|Welcher Satz ist richtig?|Ich freue mich, dich kennenzulernen.|Ich freue mich, dich zu kennenlernen.;Ich freue mich, dich kennenlernen.|kennenlernen: kennen-zu-lernen
order|Er hat versprochen, pünktlich zu sein.|He promised to be on time.|zu + Infinitiv am Ende
`},
{ id: 'b1_final', lv: 'B1', t: 'Ziel und Zweck: um … zu, damit', en: 'Purpose clauses: um … zu + infinitive when the subject is the same; damit + subordinate clause when the subjects differ.', learn: `
<p>Frage: <b>Wozu? Warum? Mit welchem Ziel?</b></p>
<table class="gt"><tr><th></th><th>Wann?</th><th>Beispiel</th></tr>
<tr><td><b>um … zu</b> + Infinitiv</td><td>Subjekt im Haupt- und Nebensatz ist gleich</td><td>Ich lerne Deutsch, <b>um</b> in Berlin <b>zu</b> studieren.</td></tr>
<tr><td><b>damit</b> + Verb am Ende</td><td>Subjekte sind verschieden (oder: immer möglich)</td><td>Ich spreche langsam, <b>damit</b> du mich verstehst.</td></tr></table>
<p>Nie Modalverb (wollen, möchten) im um-zu- oder damit-Satz: <i>Ich spare, um ein Auto zu kaufen</i> (nicht „um ein Auto kaufen zu wollen“).</p>
<p>Trennbare Verben: <i>um früh auf<b>zu</b>stehen</i>.</p>
<ex>Wir fahren in die Berge, um zu wandern.|We're going to the mountains to go hiking.</ex>
<ex>Die Mutter macht das Licht an, damit das Kind keine Angst hat.|The mother turns on the light so that the child isn't afraid.</ex>`, ex: `
mc|Ich gehe in die Bibliothek, [um] zu lernen.|damit;für;weil|I'm going to the library to study.|gleiches Subjekt → um … zu
mc|Ich erkläre es noch einmal, [damit] alle es verstehen.|um;weil;dass|I'll explain it once more so that everyone understands.|verschiedene Subjekte → damit
mc|Er spart Geld, um ein Auto zu [kaufen].|kauft;gekauft;kaufen will|He's saving money to buy a car.|um … zu + Infinitiv
mc|Sie stellt den Wecker, um früh [aufzustehen].|zu aufstehen;aufstehen;aufsteht|She sets the alarm to get up early.|trennbar: aufzustehen
mc|Wir sprechen leise, damit das Baby nicht [aufwacht].|aufzuwachen;wacht auf;aufwachen|We're speaking quietly so that the baby doesn't wake up.|damit: Verb am Ende
gap|Ich brauche das Geld, [um] eine Reise zu machen.|um/damit|I need the money to go on a trip.|gleiches Subjekt
gap|Gib mir deine Nummer, [damit] ich dich anrufen kann.|um/damit|Give me your number so I can call you.|verschiedene Subjekte
gap|Viele Menschen kommen nach Deutschland, um hier zu [arbeiten].|arbeiten|Many people come to Germany to work here.|Infinitiv nach zu
gap|Ich schreibe mir alles auf, damit ich nichts [vergesse].|vergessen|I write everything down so that I don't forget anything.|damit: Verb am Ende
tr|Verbinde mit „um … zu“.|Ich mache einen Kurs. Ich will besser Deutsch sprechen.|Ich mache einen Kurs, um besser Deutsch zu sprechen.|I'm taking a course to speak better German.|ohne wollen
tr|Verbinde mit „damit“.|Ich gebe dir einen Schlüssel. Du kannst in die Wohnung.|Ich gebe dir einen Schlüssel, damit du in die Wohnung kannst.|I'm giving you a key so you can get into the flat.|verschiedene Subjekte → damit
tr|Verbinde mit „um … zu“.|Er steht früh auf. Er will den Bus nicht verpassen.|Er steht früh auf, um den Bus nicht zu verpassen.|He gets up early so as not to miss the bus.|nicht vor zu + Infinitiv
pick|Welcher Satz ist richtig?|Ich lerne viel, um die Prüfung zu bestehen.|Ich lerne viel, um die Prüfung bestehen zu wollen.;Ich lerne viel, damit die Prüfung zu bestehen.|kein Modalverb im um-zu-Satz
pick|Welcher Satz ist richtig?|Der Lehrer spricht deutlich, damit die Schüler ihn verstehen.|Der Lehrer spricht deutlich, um die Schüler ihn zu verstehen.;Der Lehrer spricht deutlich, damit die Schüler verstehen ihn.|verschiedene Subjekte → damit, Verb am Ende
order|Sie fährt nach Berlin, um ihre Schwester zu besuchen.|She's going to Berlin to visit her sister.|um … zu + Infinitiv am Ende
`},
{ id: 'b1_temp', lv: 'B1', t: 'Temporale Nebensätze: als, wenn, während, bevor, nachdem, seit, bis', en: 'Time clauses: als (single event in the past), wenn (repeated or future), während (at the same time), bevor, nachdem, seit(dem), bis, sobald.', learn: `
<table class="gt"><tr><th>Konjunktion</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td><b>als</b></td><td>einmal in der Vergangenheit (oder eine Zeitspanne)</td><td>Als ich Kind war, wohnten wir in Köln.</td></tr>
<tr><td><b>wenn</b></td><td>immer wenn / jedes Mal (auch Vergangenheit); Zukunft</td><td>Wenn ich Zeit hatte, besuchte ich sie.</td></tr>
<tr><td><b>während</b></td><td>gleichzeitig</td><td>Während ich koche, hört er Musik.</td></tr>
<tr><td><b>bevor</b></td><td>vorher</td><td>Bevor ich schlafe, lese ich.</td></tr>
<tr><td><b>nachdem</b></td><td>nachher (Zeitenwechsel!)</td><td>Nachdem er gegessen hatte, ging er.</td></tr>
<tr><td><b>seit/seitdem</b></td><td>von einem Zeitpunkt bis jetzt</td><td>Seit ich hier wohne, bin ich glücklich.</td></tr>
<tr><td><b>bis</b></td><td>Endpunkt</td><td>Warte, bis ich komme!</td></tr>
<tr><td><b>sobald</b></td><td>direkt nachdem</td><td>Sobald ich Zeit habe, rufe ich an.</td></tr></table>
<p>Merke: <b>als</b> = einmalig in der Vergangenheit; <b>wenn</b> = wiederholt oder Gegenwart/Zukunft.</p>`, ex: `
mc|[Als] ich 18 war, habe ich den Führerschein gemacht.|Wenn;Wann;Während|When I was 18, I got my driving licence.|einmalig in der Vergangenheit → als
mc|[Wenn] ich nach Hause komme, mache ich mir einen Tee.|Als;Wann;Bis|When I get home I make myself a tea.|Gegenwart/wiederholt → wenn
mc|Immer [wenn] es regnete, spielten wir drinnen.|als;wann;während|Whenever it rained, we played inside.|wiederholt in der Vergangenheit → wenn
mc|[Während] die Kinder schlafen, räume ich auf.|Bevor;Bis;Als|While the children are asleep, I tidy up.|gleichzeitig → während
mc|Wasch dir die Hände, [bevor] du isst!|nachdem;bis;seit|Wash your hands before you eat!|vorher → bevor
mc|Warte hier, [bis] ich zurückkomme!|bevor;während;seit|Wait here until I come back!|Endpunkt → bis
mc|[Seit] er in Berlin wohnt, fährt er nur noch Fahrrad.|Bis;Als;Wenn|Since he's been living in Berlin, he only cycles.|von damals bis jetzt → seit
gap|[Sobald] ich etwas höre, sage ich dir Bescheid.|direkt danach|As soon as I hear something, I'll let you know.|sobald
gap|[Als] wir in Rom waren, hat es die ganze Zeit geregnet.|als/wenn|When we were in Rome it rained the whole time.|einmalige Zeitspanne in der Vergangenheit → als
gap|[Nachdem] er die Nachricht gelesen hatte, rief er sofort an.|danach|After he had read the message he called at once.|nachdem + Plusquamperfekt
gap|Ich höre Musik, [während] ich jogge.|gleichzeitig|I listen to music while I jog.|während
tr|Verbinde mit „als“.|Ich kam in Deutschland an. Ich sprach kein Wort Deutsch.|Als ich in Deutschland ankam, sprach ich kein Wort Deutsch.|When I arrived in Germany I didn't speak a word of German.|als + Verb am Ende; Hauptsatz beginnt mit Verb
tr|Verbinde mit „bevor“.|Ich gehe aus dem Haus. Ich mache das Licht aus.|Bevor ich aus dem Haus gehe, mache ich das Licht aus.|Before I leave the house, I turn off the light.|bevor-Satz zuerst → Verb, Subjekt
pick|Welcher Satz ist richtig?|Als ich jung war, habe ich viel Sport gemacht.|Wenn ich jung war, habe ich viel Sport gemacht.;Wann ich jung war, habe ich viel Sport gemacht.|einmalige Zeitspanne in der Vergangenheit → als
order|Bevor du gehst, musst du noch etwas essen.|Before you go, you must eat something.|Nebensatz zuerst → Verb Pos. 2 im Hauptsatz
`},
{ id: 'b1_konz', lv: 'B1', t: 'Gegensatz und Grund: obwohl, trotzdem, weil, deshalb', en: 'obwohl (although) is a subordinating conjunction (verb at the end); trotzdem (nevertheless) is an adverb (verb follows). Likewise weil (subordinate clause) vs. deshalb (adverb).', learn: `
<table class="gt"><tr><th>Bedeutung</th><th>Nebensatz (Verb am Ende)</th><th>Hauptsatz (Adverb, Verb folgt)</th></tr>
<tr><td>Grund</td><td>weil, da</td><td>deshalb, deswegen, daher</td></tr>
<tr><td>Gegensatz/Konzession</td><td><b>obwohl</b></td><td><b>trotzdem</b></td></tr></table>
<ex>Obwohl es regnet, gehen wir spazieren.|Although it's raining, we're going for a walk.</ex>
<ex>Es regnet. Trotzdem gehen wir spazieren.|It's raining. We're going for a walk anyway.</ex>
<ex>Weil ich müde bin, gehe ich ins Bett.|Because I'm tired, I'm going to bed.</ex>
<ex>Ich bin müde, deshalb gehe ich ins Bett.|I'm tired, so I'm going to bed.</ex>
<p><b>da</b> = weil (oft am Satzanfang, bekannter Grund): <i>Da es spät ist, nehmen wir ein Taxi.</i></p>
<p>Präpositionen mit gleicher Bedeutung (Genitiv): <b>wegen</b> (Grund), <b>trotz</b> (Gegensatz): <i>Trotz des Regens gehen wir spazieren.</i></p>`, ex: `
mc|[Obwohl] er krank ist, geht er zur Arbeit.|Trotzdem;Weil;Deshalb|Although he's ill, he's going to work.|Gegensatz, Verb am Ende → obwohl
mc|Er ist krank. [Trotzdem] geht er zur Arbeit.|Obwohl;Weil;Denn|He's ill. He's going to work anyway.|Gegensatz, Verb folgt → trotzdem
mc|Ich nehme einen Regenschirm mit, [weil] es regnen soll.|obwohl;deshalb;trotzdem|I'm taking an umbrella because it's supposed to rain.|Grund, Verb am Ende → weil
mc|Der Zug hatte Verspätung, [deshalb] kam ich zu spät.|weil;obwohl;trotz|The train was delayed, so I was late.|Folge, Verb folgt → deshalb
mc|Sie hat die Prüfung bestanden, obwohl sie wenig gelernt [hat].|hatte gelernt;lernt;gelernt|She passed the exam although she studied little.|Nebensatz: Hilfsverb am Ende
mc|[Trotz] des schlechten Wetters fand das Konzert statt.|Obwohl;Trotzdem;Wegen|Despite the bad weather the concert took place.|Präposition + Genitiv → trotz
gap|Ich kaufe das Handy, [obwohl] es sehr teuer ist.|obwohl/trotzdem|I'm buying the phone although it's very expensive.|Verb am Ende → obwohl
gap|Das Handy ist sehr teuer. [Trotzdem] kaufe ich es.|obwohl/trotzdem|The phone is very expensive. I'm buying it anyway.|Verb folgt → trotzdem
gap|[Da] heute Feiertag ist, sind die Geschäfte geschlossen.|Grund am Satzanfang|Since today is a holiday, the shops are closed.|da = weil
gap|[Wegen] der Baustelle müssen wir einen Umweg fahren.|Präposition|Because of the roadworks we have to take a detour.|wegen + Genitiv
tr|Verbinde mit „obwohl“.|Ich habe viel gegessen. Ich habe noch Hunger.|Obwohl ich viel gegessen habe, habe ich noch Hunger. // Ich habe noch Hunger, obwohl ich viel gegessen habe.|Although I've eaten a lot, I'm still hungry.|obwohl: Verb am Ende
tr|Verbinde mit „trotzdem“.|Er hat wenig Zeit. Er hilft mir.|Er hat wenig Zeit, trotzdem hilft er mir. // Er hat wenig Zeit. Trotzdem hilft er mir.|He has little time; he helps me anyway.|trotzdem + Verb + Subjekt
pick|Welcher Satz ist richtig?|Obwohl ich müde war, bin ich auf die Party gegangen.|Obwohl ich war müde, bin ich auf die Party gegangen.;Trotzdem ich müde war, bin ich auf die Party gegangen.|obwohl + Verb am Ende
order|Obwohl die Wohnung klein ist, ist sie gemütlich.|Although the flat is small, it's cosy.|Nebensatz zuerst → Verb, Subjekt
`},
{ id: 'b1_indir', lv: 'B1', t: 'Indirekte Fragen', en: 'Indirect questions are subordinate clauses: W-question → W-word + verb at the end; yes/no question → ob + verb at the end.', learn: `
<p>Indirekte Fragen sind höflicher. Einleitung z. B.: <i>Können Sie mir sagen, … / Wissen Sie, … / Ich frage mich, … / Ich weiß nicht, …</i></p>
<table class="gt"><tr><th>Direkte Frage</th><th>Indirekte Frage</th></tr>
<tr><td>Wo ist der Bahnhof?</td><td>Können Sie mir sagen, <b>wo</b> der Bahnhof <b>ist</b>?</td></tr>
<tr><td>Wann fährt der Zug ab?</td><td>Wissen Sie, <b>wann</b> der Zug <b>abfährt</b>?</td></tr>
<tr><td>Kommt er morgen?</td><td>Ich weiß nicht, <b>ob</b> er morgen <b>kommt</b>.</td></tr></table>
<p>W-Fragen: das W-Wort bleibt. Ja/Nein-Fragen: <b>ob</b>. In beiden Fällen: <b>Verb am Ende</b>.</p>
<p class="muted small">ob ≠ wenn: <i>Ich weiß nicht, ob er kommt</i> (whether). <i>Wenn er kommt, …</i> (if/when).</p>
<ex>Weißt du, wie spät es ist?|Do you know what time it is?</ex>
<ex>Ich frage mich, ob ich das richtig gemacht habe.|I wonder whether I did that right.</ex>`, ex: `
mc|Können Sie mir sagen, [wo] die Toilette ist?|ob;wenn;dass|Can you tell me where the toilet is?|W-Frage bleibt W-Frage
mc|Ich weiß nicht, [ob] er heute kommt.|wenn;dass;wann ob|I don't know whether he's coming today.|Ja/Nein-Frage → ob
mc|Weißt du, wann der Film [anfängt]?|fängt an;anfangen;an fängt|Do you know when the film starts?|Verb am Ende, trennbar zusammen
mc|Sie fragt, ob wir Zeit [haben].|haben wir;hätten wir;wir haben|She's asking whether we have time.|Verb am Ende
mc|Ich möchte wissen, [wie viel] das kostet.|ob viel;was viel;wie viele|I'd like to know how much that costs.|W-Wort: wie viel
gap|Kannst du mir sagen, wie spät es [ist]?|sein|Can you tell me what time it is?|Verb am Ende
gap|Ich frage mich, [ob] ich die Tür abgeschlossen habe.|ob/wenn|I wonder whether I locked the door.|Ja/Nein → ob
gap|Weißt du, [warum] sie so traurig ist?|W-Wort|Do you know why she's so sad?|Grund → warum
gap|Er hat mich gefragt, woher ich [komme].|kommen|He asked me where I come from.|Verb am Ende
tr|Mach eine indirekte Frage: „Wissen Sie, …“|Wann öffnet die Bank?|Wissen Sie, wann die Bank öffnet?|Do you know when the bank opens?|W-Wort + Verb am Ende
tr|Mach eine indirekte Frage: „Ich weiß nicht, …“|Hat sie einen Freund?|Ich weiß nicht, ob sie einen Freund hat.|I don't know whether she has a boyfriend.|Ja/Nein-Frage → ob
tr|Mach eine indirekte Frage: „Können Sie mir sagen, …“|Wie komme ich zum Bahnhof?|Können Sie mir sagen, wie ich zum Bahnhof komme?|Can you tell me how to get to the station?|Verb am Ende
pick|Welcher Satz ist richtig?|Ich weiß nicht, ob das stimmt.|Ich weiß nicht, wenn das stimmt.;Ich weiß nicht, ob stimmt das.|whether → ob, Verb am Ende
order|Weißt du, wo mein Handy liegt?|Do you know where my phone is?|W-Wort + Verb am Ende
`},
{ id: 'b1_rek', lv: 'B1', t: 'Verben mit Präpositionen, da- und wo-Wörter', en: 'Many verbs have a fixed preposition (warten auf + Akk., sich freuen über/auf). Questions about things use wo(r)+preposition, pronouns use da(r)+preposition; for people: preposition + pronoun.', learn: `
<p>Viele Verben, Adjektive und Nomen haben eine <b>feste Präposition</b> mit festem Kasus. Lerne sie zusammen!</p>
<table class="gt"><tr><th>+ Akkusativ</th><th>+ Dativ</th></tr>
<tr><td>warten auf, sich freuen auf (Zukunft), sich freuen über (Gegenwart), denken an, sich erinnern an, sich interessieren für, sich ärgern über, sprechen über, sich kümmern um, bitten um</td>
<td>teilnehmen an, sprechen mit, träumen von, Angst haben vor, sich verabschieden von, gehören zu, fragen nach, sich beschweren bei, anfangen mit</td></tr></table>
<h4>Fragen und Pronomen</h4>
<table class="gt"><tr><th></th><th>Sache</th><th>Person</th></tr>
<tr><td>Frage</td><td><b>wo(r)</b> + Präp.: <i>Worauf wartest du?</i></td><td>Präp. + wen/wem: <i>Auf wen wartest du?</i></td></tr>
<tr><td>Pronomen</td><td><b>da(r)</b> + Präp.: <i>Ich warte darauf.</i></td><td>Präp. + Pronomen: <i>Ich warte auf ihn.</i></td></tr></table>
<p><b>-r-</b> kommt dazu, wenn die Präposition mit Vokal beginnt: <i>worauf, darüber, woran, darin</i>. Dann: <i>womit, davon, dafür</i>.</p>
<p>da-Wort als Ankündigung eines Satzes: <i>Ich freue mich <b>darauf</b>, dich zu sehen. Er denkt <b>daran</b>, dass …</i></p>`, ex: `
mc|Ich warte [auf] den Bus.|für;an;um|I'm waiting for the bus.|warten auf + Akk
mc|Wir freuen uns [auf] die Ferien.|über;an;für|We're looking forward to the holidays.|Zukunft → sich freuen auf
mc|Sie interessiert sich [für] Kunst.|an;über;mit|She's interested in art.|sich interessieren für
mc|Ich denke oft [an] meine Kindheit.|von;über;für|I often think about my childhood.|denken an + Akk
mc|[Worüber] habt ihr gesprochen? – Über den Urlaub.|Über was;Wofür;Woran|What did you talk about? – About the holiday.|Sache → wo(r) + über
mc|[Mit wem] hast du telefoniert? – Mit meiner Schwester.|Womit;Mit was;Mit wer|Who did you talk to on the phone? – My sister.|Person → mit wem
mc|Der Urlaub? Ich freue mich schon sehr [darauf].|auf ihn;auf es;dafür|The holiday? I'm really looking forward to it.|Sache → da(r) + auf
mc|Mein Opa? Ich denke oft [an ihn].|daran;an es;woran|My grandpa? I often think of him.|Person → Präposition + Pronomen
gap|Hast du Angst [vor] Spinnen?|Präposition|Are you afraid of spiders?|Angst haben vor + Dativ
gap|Kannst du dich [um] die Katze kümmern?|Präposition|Can you look after the cat?|sich kümmern um + Akk
gap|[Worauf] wartest du? – Auf das Paket.|wo- + Präposition|What are you waiting for? – For the parcel.|wo + r + auf
gap|Er hat an dem Kurs [teilgenommen].|teilnehmen|He took part in the course.|teilnehmen an + Dativ
gap|Ich erinnere mich gern [daran], wie wir uns kennengelernt haben.|da- + Präposition|I like remembering how we met.|sich erinnern an → daran
tr|Ersetze „über das Geschenk“ durch ein da-Wort.|Sie freut sich über das Geschenk.|Sie freut sich darüber.|She's pleased about it.|Sache → darüber
tr|Frag nach dem markierten Teil (Sache).|Er träumt von einem eigenen Haus.|Wovon träumt er?|What does he dream of?|Sache → wo + von
pick|Welcher Satz ist richtig?|Ich habe mich über den Lärm beschwert.|Ich habe mich auf den Lärm beschwert.;Ich habe mich über dem Lärm beschwert.|sich beschweren über + Akk
order|Ich freue mich darauf, dich bald zu sehen.|I'm looking forward to seeing you soon.|da-Wort kündigt den zu-Satz an
`},
{ id: 'b1_gen', lv: 'B1', t: 'Genitiv und n-Deklination', en: 'The genitive shows possession (des Mannes, der Frau) and follows prepositions like wegen, während, trotz, statt. Weak (n-)nouns take -(e)n in all cases except the nominative singular.', learn: `
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>
<tr><td>Genitiv</td><td>des / eines Mann<b>es</b></td><td>der / einer Frau</td><td>des / eines Kind<b>es</b></td><td>der Kinder</td></tr></table>
<p>Maskulin und neutral: Nomen + <b>-s</b> oder <b>-es</b> (bei einer Silbe oder -s/-ß/-z oft -es): <i>des Vaters, des Hauses, des Tages</i>.</p>
<p>Namen: <i>Annas Buch, Peters Auto</i> (ohne Apostroph). In der Umgangssprache oft <b>von + Dativ</b>: <i>das Auto von meinem Vater</i>.</p>
<p><b>Präpositionen mit Genitiv:</b> <b>wegen, während, trotz, (an)statt, innerhalb, außerhalb</b>: <i>während des Urlaubs, wegen des Wetters</i>.</p>
<h4>n-Deklination</h4>
<p>Einige maskuline Nomen bekommen in <b>allen Fällen außer Nominativ Singular</b> die Endung <b>-(e)n</b>: Nomen auf -e (der Junge, der Kollege, der Kunde, der Name*), auf -ent, -ant, -ist (der Student, der Praktikant, der Polizist) und einige andere (der Herr → den Herr<b>n</b>, der Mensch, der Nachbar, der Bär).</p>
<ex>Ich habe den Kollegen gefragt.|I asked the colleague.</ex>
<ex>Das ist das Büro des Präsidenten.|That's the president's office.</ex>
<p class="muted small">* der Name, der Gedanke, der Glaube: Genitiv mit -ns: des Namens.</p>`, ex: `
mc|Das ist das Auto [meines] Vaters.|mein;meinem;meinen|That's my father's car.|Genitiv maskulin → meines … -s
mc|Die Farbe [der] Tasche gefällt mir.|die;dem;des|I like the colour of the bag.|Genitiv feminin → der
mc|[Wegen] des Streiks fahren keine Züge.|Trotz;Während;Statt|Because of the strike no trains are running.|Grund → wegen + Genitiv
mc|[Während] des Fluges darf man nicht rauchen.|Wegen;Trotz;Seit|You're not allowed to smoke during the flight.|Zeit → während + Genitiv
mc|Ich habe den [Studenten] nach seinem Namen gefragt.|Student;Studente;Students|I asked the student his name.|n-Deklination: Akk. → Studenten
mc|Kennst du den neuen [Kollegen]?|Kollege;Kolleg;Kolleges|Do you know the new colleague?|n-Deklination: Akk. → Kollegen
mc|Wir gehen [statt] des Kinos ins Theater.|trotz;wegen;während|Instead of the cinema we're going to the theatre.|statt + Genitiv
gap|Am Ende [des] Films haben alle geweint.|Artikel, der Film|At the end of the film everyone cried.|Genitiv maskulin → des … -s
gap|Das ist die Wohnung [meiner] Eltern.|mein-, Plural|That's my parents' flat.|Genitiv Plural → meiner
gap|Trotz [des] Regens gehen wir spazieren.|Artikel, der Regen|Despite the rain we're going for a walk.|trotz + Genitiv
gap|Die Polizistin hilft dem [Jungen].|der Junge|The policewoman helps the boy.|n-Deklination: Dativ → Jungen
gap|Guten Tag, Herr Meier! Ich habe einen Brief für [Herrn] Meier.|Herr|Hello, Mr Meier! I have a letter for Mr Meier.|Herr → Herrn (Akk/Dat/Gen)
tr|Schreib den Satz mit Genitiv.|Das ist das Fahrrad von meinem Bruder.|Das ist das Fahrrad meines Bruders.|That's my brother's bike.|von + Dativ → Genitiv
pick|Welcher Satz ist richtig?|Wir sprechen mit dem Kunden.|Wir sprechen mit dem Kunde.;Wir sprechen mit den Kunde.|n-Deklination: Dativ → Kunden
order|Wegen der Hitze bleiben wir heute zu Hause.|Because of the heat we're staying at home today.|wegen + Genitiv
`}
);
