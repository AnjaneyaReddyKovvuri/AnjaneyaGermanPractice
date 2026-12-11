// Grammatik-Kurs A2. Format of lessons and exercise lines: see the comment above GK in js/app.js.
window.GK = window.GK || [];
GK.push(
{ id: 'a2_perf_haben', lv: 'A2', t: 'Perfekt mit haben', en: 'The perfect tense (spoken past): haben in position 2 + past participle at the end. Regular: ge-…-t, irregular: ge-…-en.', learn: `
<p>Im gesprochenen Deutsch erzählt man Vergangenes meist im <b>Perfekt</b>: <b>haben/sein</b> (Position 2) + <b>Partizip II</b> (am Ende). Die meisten Verben bilden das Perfekt mit <b>haben</b>.</p>
<table class="gt"><tr><th>Typ</th><th>Bildung</th><th>Beispiele</th></tr>
<tr><td>regelmäßig</td><td>ge- + Stamm + -t</td><td>machen → gemacht, kaufen → gekauft, arbeiten → gearbeit<b>e</b>t</td></tr>
<tr><td>unregelmäßig</td><td>ge- + (neuer Vokal) + -en</td><td>sehen → gesehen, essen → gegessen, trinken → getrunken, schreiben → geschrieben, nehmen → genommen</td></tr>
<tr><td>gemischt</td><td>ge- + neuer Vokal + -t</td><td>bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst</td></tr></table>
<ex>Ich habe gestern Pizza gegessen.|I ate pizza yesterday.</ex>
<ex>Hast du schon die Hausaufgaben gemacht?|Have you done your homework yet?</ex>
<ex>Wir haben den ganzen Tag gearbeitet.|We worked all day.</ex>
<p class="muted small">Auf Deutsch gibt es keinen Unterschied wie „I ate / I have eaten“ – beides heißt meist <i>ich habe gegessen</i>.</p>`, ex: `
mc|Ich habe gestern einen Film [gesehen].|gesieht;gesehnt;sehen|I watched a film yesterday.|sehen → gesehen (unregelmäßig)
mc|Wir haben viel [gelacht].|gelachen;lachten;gelacht hat|We laughed a lot.|regelmäßig: ge-…-t
mc|Was hast du zum Frühstück [gegessen]?|geesst;gegesst;geessen|What did you have for breakfast?|essen → gegessen
mc|Er hat mir eine E-Mail [geschrieben].|geschreibt;geschrieben hat;geschriebt|He wrote me an email.|schreiben → geschrieben
mc|Sie hat den ganzen Tag [gearbeitet].|gearbeitt;gearbeiten;arbeitet|She worked all day.|Stamm auf -t: gearbeitet
mc|Ich habe an dich [gedacht].|gedenkt;gedachten;gedenken|I thought of you.|denken → gedacht (gemischt)
mc|[Hast] du gut geschlafen?|Bist;Hat;Habt|Did you sleep well?|haben, du → hast
gap|Wir haben im Restaurant Wein [getrunken].|trinken|We drank wine in the restaurant.|trinken → getrunken
gap|Hast du schon Brot [gekauft]?|kaufen|Have you bought bread yet?|kaufen → gekauft
gap|Ich habe den Schlüssel nicht [gefunden].|finden|I didn't find the key.|finden → gefunden
gap|Sie hat mir ein Geschenk [gebracht].|bringen|She brought me a present.|bringen → gebracht
gap|Habt ihr das [gewusst]?|wissen|Did you (all) know that?|wissen → gewusst
gap|Er hat ein Taxi [genommen].|nehmen|He took a taxi.|nehmen → genommen
tr|Schreib den Satz im Perfekt.|Ich koche Spaghetti.|Ich habe Spaghetti gekocht.|I cooked spaghetti.|haben Pos. 2, Partizip am Ende
tr|Schreib den Satz im Perfekt.|Wir spielen Karten.|Wir haben Karten gespielt.|We played cards.|haben + gespielt
order|Gestern habe ich mit meiner Mutter telefoniert.|Yesterday I talked to my mother on the phone.|Partizip II ans Ende
pick|Welcher Satz ist richtig?|Ich habe das Buch gelesen.|Ich habe gelesen das Buch.;Ich habe das Buch gelest.|lesen → gelesen, am Ende
`},
{ id: 'a2_perf_sein', lv: 'A2', t: 'Perfekt mit sein · Partizip trennbar & untrennbar', en: 'Verbs of movement and change of state take sein. Separable verbs: an-ge-rufen; inseparable and -ieren verbs have no ge-.', learn: `
<p>Mit <b>sein</b> bilden das Perfekt: Verben der <b>Bewegung</b> von A nach B (gehen, fahren, fliegen, kommen, laufen …), der <b>Zustandsänderung</b> (aufstehen, einschlafen, aufwachen, sterben, werden, wachsen) und <b>sein, bleiben, passieren</b>.</p>
<ex>Ich bin nach Berlin gefahren.|I went to Berlin.</ex>
<ex>Er ist um sechs Uhr aufgestanden.|He got up at six.</ex>
<ex>Was ist passiert?|What happened?</ex>
<h4>Besondere Partizipien</h4>
<table class="gt"><tr><th>Verbtyp</th><th>Regel</th><th>Beispiele</th></tr>
<tr><td>trennbar</td><td>Präfix + <b>ge</b> + Verb</td><td>einkaufen → ein<b>ge</b>kauft, anrufen → an<b>ge</b>rufen, aufstehen → auf<b>ge</b>standen</td></tr>
<tr><td>untrennbar (be-, er-, ver-, ent-, emp-, ge-, zer-, miss-)</td><td><b>kein</b> ge-</td><td>bezahlen → bezahlt, verstehen → verstanden, erzählen → erzählt</td></tr>
<tr><td>-ieren</td><td><b>kein</b> ge-</td><td>studieren → studiert, telefonieren → telefoniert, passieren → passiert</td></tr></table>`, ex: `
mc|Wir [sind] ans Meer gefahren.|haben;hat;ist|We went to the seaside.|Bewegung → sein
mc|Ich [bin] gestern früh eingeschlafen.|habe;hat;ist|I fell asleep early yesterday.|Zustandsänderung → sein
mc|Er [hat] lange geschlafen.|ist;sind;bist|He slept for a long time.|schlafen: keine Änderung → haben
mc|Sie ist zu Hause [geblieben].|gebleibt;gebliebt;bleiben|She stayed at home.|bleiben → geblieben (mit sein)
mc|Ich habe meine Mutter [angerufen].|geanrufen;angeruft;anrufen|I called my mother.|trennbar: an-ge-rufen
mc|Hast du die Rechnung [bezahlt]?|gebezahlt;bezahlen;bezahlte|Did you pay the bill?|be- → kein ge-
mc|Er hat in Wien [studiert].|gestudiert;studieren;studiert hat|He studied in Vienna.|-ieren → kein ge-
gap|Wann [bist] du aufgestanden?|sein oder haben?|When did you get up?|aufstehen → sein
gap|Wir sind mit dem Zug [gekommen].|kommen|We came by train.|kommen → gekommen
gap|Was ist [passiert]?|passieren|What happened?|-ieren → passiert
gap|Ich habe den Text nicht [verstanden].|verstehen|I didn't understand the text.|ver- → kein ge-
gap|Wir haben im Supermarkt [eingekauft].|einkaufen|We did the shopping at the supermarket.|ein-ge-kauft
gap|Das Kind ist sehr schnell [gewachsen].|wachsen|The child grew very fast.|wachsen → gewachsen (sein)
tr|Schreib den Satz im Perfekt.|Ich fliege nach Rom.|Ich bin nach Rom geflogen.|I flew to Rome.|Bewegung → sein
tr|Schreib den Satz im Perfekt.|Er räumt sein Zimmer auf.|Er hat sein Zimmer aufgeräumt.|He tidied his room.|trennbar: auf-ge-räumt
pick|Welcher Satz ist richtig?|Sie ist Ärztin geworden.|Sie hat Ärztin geworden.;Sie ist Ärztin gewordet.|werden → ist geworden
order|Am Wochenende sind wir in die Berge gefahren.|At the weekend we went to the mountains.|sein Pos. 2, Partizip am Ende
`},
{ id: 'a2_praet', lv: 'A2', t: 'Präteritum: sein, haben, Modalverben', en: 'Even in spoken German, sein, haben and the modal verbs are usually used in the simple past: war, hatte, konnte, musste …', learn: `
<p>Bei <b>sein, haben</b> und den <b>Modalverben</b> benutzt man auch beim Sprechen meist das Präteritum.</p>
<table class="gt"><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td><td>wolltest</td><td>durftest</td></tr>
<tr><td>er/sie/es</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>konntet</td><td>musstet</td><td>wolltet</td><td>durftet</td></tr>
<tr><td>sie/Sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td></tr></table>
<p>Modalverben: <b>kein Umlaut</b> im Präteritum (können → konnte). <b>sollen → sollte</b>, <b>mögen → mochte</b>. „möchten“ hat kein Präteritum – man nimmt <b>wollte</b>.</p>
<ex>Gestern war ich krank und hatte Fieber.|Yesterday I was ill and had a fever.</ex>
<ex>Als Kind konnte ich nicht schwimmen.|As a child I couldn't swim.</ex>`, ex: `
mc|Gestern [war] ich im Kino.|bin;hatte;wurde|Yesterday I was at the cinema.|sein → war
mc|Wir [hatten] keine Zeit.|waren;hattet;habten|We had no time.|haben → hatten
mc|[Warst] du schon mal in Paris?|Wart;Waren;Wurdest|Have you ever been to Paris?|du → warst
mc|Ich [musste] gestern lange arbeiten.|müsste;muss;musstet|I had to work late yesterday.|müssen → musste (kein Umlaut)
mc|Als Kind [konnte] er sehr gut singen.|könnte;kann;konntet|As a child he could sing very well.|können → konnte
mc|Wir [wollten] ins Kino gehen, aber es regnete.|möchten;wolltet;wollen|We wanted to go to the cinema, but it was raining.|Wunsch in der Vergangenheit → wollten
mc|Früher [durfte] man im Zug rauchen.|darf;dürfte;durften|You used to be allowed to smoke on trains.|dürfen → durfte
gap|Ihr [wart] gestern nicht da.|sein|You weren't there yesterday.|ihr → wart
gap|Sie [hatte] Kopfschmerzen.|haben|She had a headache.|sie → hatte
gap|Ich [sollte] den Arzt anrufen.|sollen|I was supposed to call the doctor.|sollen → sollte
gap|Als Kind [mochte] ich keinen Spinat.|mögen|As a child I didn't like spinach.|mögen → mochte
gap|Wo [warst] du so lange?|sein|Where were you for so long?|du → warst
tr|Schreib den Satz im Präteritum.|Ich bin müde.|Ich war müde.|I was tired.|sein → war
tr|Schreib den Satz im Präteritum.|Wir können nicht kommen.|Wir konnten nicht kommen.|We couldn't come.|können → konnten
pick|Welcher Satz ist richtig?|Er wollte Pilot werden.|Er möchtete Pilot werden.;Er wollt Pilot werden.|möchten hat kein Präteritum → wollte
order|Letzte Woche hatte ich keine Zeit.|Last week I had no time.|Zeit Pos. 1, Verb Pos. 2
`},
{ id: 'a2_dativ', lv: 'A2', t: 'Dativ: Artikel und Verben mit Dativ', en: 'The dative marks the indirect object (to whom?). Articles: dem, der, dem, den (+n). Some verbs always take the dative: helfen, danken, gefallen, gehören, schmecken.', learn: `
<p>Der <b>Dativ</b> antwortet auf die Frage <b>Wem?</b> – oft die Person, die etwas bekommt.</p>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>
<tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Dativ</td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den / – + n</b></td></tr></table>
<p>Im Dativ Plural bekommt das Nomen ein <b>-n</b> (außer auf -s): <i>mit den Kinder<b>n</b>, den Freunde<b>n</b></i>.</p>
<p><b>Verben mit Dativ + Akkusativ</b>: geben, schenken, zeigen, bringen, schicken, erklären, empfehlen: <i>Ich schenke <b>meiner Mutter</b> (Dat) <b>Blumen</b> (Akk).</i></p>
<p><b>Verben nur mit Dativ</b>: helfen, danken, antworten, gefallen, gehören, gratulieren, passen, schmecken, fehlen.</p>
<ex>Ich helfe dem Mann.|I'm helping the man.</ex>
<ex>Das Kleid gefällt meiner Schwester.|My sister likes the dress.</ex>
<ex>Er gibt den Kindern Schokolade.|He gives the children chocolate.</ex>`, ex: `
mc|Ich gebe [dem] Lehrer das Heft.|den;der;des|I'm giving the teacher the exercise book.|der Lehrer, Dativ → dem
mc|Sie hilft [der] Nachbarin.|die;dem;den|She helps the neighbour.|die Nachbarin, Dativ → der
mc|Das Fahrrad gehört [dem] Kind.|das;den;der|The bike belongs to the child.|das Kind, Dativ → dem
mc|Wir schenken [unseren] Eltern eine Reise.|unsere;unserer;unserem|We're giving our parents a trip.|Plural Dativ → -en
mc|Er erklärt den [Kindern] die Aufgabe.|Kinder;Kinds;Kind|He explains the task to the children.|Dativ Plural → -n
mc|Wie gefällt [dir] die Wohnung?|du;dich;dein|How do you like the flat?|gefallen + Dativ
mc|Ich danke [Ihnen] für Ihre Hilfe.|Sie;Ihr;Ihre|Thank you for your help.|danken + Dativ: Sie → Ihnen
gap|Ich schreibe [meiner] Freundin eine Karte.|mein-, die Freundin|I'm writing a card to my girlfriend.|feminin Dativ → -er
gap|Kannst du [einem] Kollegen helfen?|ein-, der Kollege|Can you help a colleague?|helfen + Dativ, maskulin → einem
gap|Die Suppe schmeckt [dem] Gast nicht.|d-, der Gast|The guest doesn't like the soup.|schmecken + Dativ
gap|Wir gratulieren [der] Chefin zum Geburtstag.|d-, die Chefin|We congratulate the boss on her birthday.|gratulieren + Dativ
gap|Ich zeige den [Freunden] die Stadt.|Freund, Plural|I'm showing my friends the city.|Dativ Plural → Freunden
pick|Welcher Satz ist richtig?|Ich helfe meinem Bruder.|Ich helfe meinen Bruder.;Ich helfe mein Bruder.|helfen + Dativ
pick|Welcher Satz ist richtig?|Er bringt der Oma Blumen.|Er bringt die Oma Blumen.;Er bringt den Oma Blumen.|Person = Dativ, Sache = Akkusativ
tr|Schreib mit „die Kinder“.|Ich lese dem Kind eine Geschichte vor.|Ich lese den Kindern eine Geschichte vor.|I'm reading a story to the children.|Dativ Plural: den Kindern
order|Der Kellner empfiehlt dem Gast den Fisch.|The waiter recommends the fish to the guest.|Dativ vor Akkusativ (bei Nomen)
`},
{ id: 'a2_pron', lv: 'A2', t: 'Personalpronomen im Akkusativ und Dativ', en: 'Pronouns change in the accusative (mich, dich, ihn …) and dative (mir, dir, ihm …). Word order: pronoun before noun; two pronouns: accusative before dative.', learn: `
<table class="gt"><tr><th>Nom.</th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
<tr><td>Akk.</td><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie/Sie</td></tr>
<tr><td>Dat.</td><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen/Ihnen</td></tr></table>
<h4>Wortstellung im Mittelfeld</h4>
<p>Zwei Nomen: <b>Dativ vor Akkusativ</b> – <i>Ich gebe dem Kind den Ball.</i><br>Pronomen vor Nomen – <i>Ich gebe ihm den Ball. Ich gebe ihn dem Kind.</i><br>Zwei Pronomen: <b>Akkusativ vor Dativ</b> – <i>Ich gebe ihn ihm.</i></p>
<ex>Kannst du mir helfen?|Can you help me?</ex>
<ex>Das Buch? Ich schenke es dir.|The book? I'm giving it to you.</ex>
<ex>Wie geht es Ihnen?|How are you?</ex>`, ex: `
mc|Kannst du [mir] das Salz geben?|mich;ich;mein|Can you give me the salt?|geben: Person im Dativ → mir
mc|Ich rufe [dich] morgen an.|dir;du;dein|I'll call you tomorrow.|anrufen + Akkusativ
mc|Wo ist Tom? Ich sehe [ihn] nicht.|ihm;er;sein|Where is Tom? I can't see him.|sehen + Akk: er → ihn
mc|Lisa hat Geburtstag. Ich schenke [ihr] ein Buch.|sie;ihm;ihn|It's Lisa's birthday. I'm giving her a book.|schenken: Person im Dativ, sie → ihr
mc|Wie geht es [Ihnen], Herr Lang?|Sie;Ihr;Ihren|How are you, Mr Lang?|es geht + Dativ
mc|Der Pullover passt [ihm] nicht.|ihn;er;sein|The jumper doesn't fit him.|passen + Dativ
mc|Kinder, ich habe [euch] etwas mitgebracht.|ihr;eure;euer|Children, I've brought you something.|ihr → euch (Dativ)
gap|Das Auto gehört [uns].|wir|The car belongs to us.|gehören + Dativ
gap|Ich liebe [dich].|du|I love you.|lieben + Akkusativ
gap|Die Jacke gefällt [mir] gut.|ich|I like the jacket a lot.|gefallen + Dativ
gap|Hilf [ihr] doch!|sie (Singular)|Help her!|helfen + Dativ
gap|Wir besuchen [euch] am Sonntag.|ihr|We'll visit you on Sunday.|besuchen + Akkusativ
tr|Ersetze das Nomen „den Brief“ durch ein Pronomen.|Ich gebe dir den Brief.|Ich gebe ihn dir.|I'm giving it to you.|zwei Pronomen: Akkusativ vor Dativ
tr|Ersetze „dem Mann“ durch ein Pronomen.|Ich zeige dem Mann den Weg.|Ich zeige ihm den Weg.|I'm showing him the way.|der Mann, Dativ → ihm
pick|Welcher Satz ist richtig?|Ich schenke es ihr.|Ich schenke ihr es.;Ich schenke sie es.|zwei Pronomen: Akkusativ (es) vor Dativ (ihr)
order|Erklärst du es mir noch einmal?|Will you explain it to me once more?|Akkusativpronomen vor Dativpronomen
`},
{ id: 'a2_prep_dat', lv: 'A2', t: 'Präpositionen mit Dativ', en: 'aus, bei, mit, nach, seit, von, zu, gegenüber always take the dative. Contractions: zum, zur, beim, vom.', learn: `
<p>Diese Präpositionen haben <b>immer Dativ</b>: <b>aus, bei, mit, nach, seit, von, zu, gegenüber</b>. (Merksatz: „Aus-bei-mit-nach-seit-von-zu fährst immer mit dem Dativ du.“)</p>
<table class="gt"><tr><th>Präp.</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td>aus</td><td>Herkunft, Material, aus einem Raum heraus</td><td>Ich komme aus der Türkei.</td></tr>
<tr><td>bei</td><td>bei Personen, Firmen, in der Nähe</td><td>Ich wohne bei meinen Eltern. Er arbeitet bei Siemens.</td></tr>
<tr><td>mit</td><td>zusammen mit, Verkehrsmittel</td><td>Ich fahre mit dem Bus.</td></tr>
<tr><td>nach</td><td>Städte/Länder ohne Artikel, nach Hause, zeitlich</td><td>nach Berlin, nach dem Essen</td></tr>
<tr><td>seit</td><td>seit + Zeitraum/Zeitpunkt (bis heute)</td><td>seit einem Jahr</td></tr>
<tr><td>von</td><td>woher (Person, Ort), Besitz, von … bis</td><td>Ich komme vom Arzt.</td></tr>
<tr><td>zu</td><td>wohin (Personen, Gebäude, Ereignisse), zu Hause</td><td>Ich gehe zum Arzt / zur Post.</td></tr></table>
<p>Kontraktionen: <b>zu dem = zum, zu der = zur, bei dem = beim, von dem = vom</b>.</p>
<ex>Nach dem Unterricht gehe ich zum Bäcker.|After class I go to the baker's.</ex>
<ex>Wir fahren mit der U-Bahn zur Arbeit.|We go to work by underground.</ex>`, ex: `
mc|Ich fahre mit [dem] Fahrrad.|das;den;der|I go by bike.|mit + Dativ, das → dem
mc|Er kommt [aus] Brasilien.|von;nach;bei|He comes from Brazil.|Herkunftsland → aus
mc|Ich gehe heute [zum] Zahnarzt.|zur;nach;beim|I'm going to the dentist today.|Person → zu, zu dem = zum
mc|Wir fliegen morgen [nach] Spanien.|zu;in;bei|We're flying to Spain tomorrow.|Land ohne Artikel → nach
mc|Sie arbeitet [bei] einer Bank.|mit;zu;von|She works at a bank.|Firma → bei
mc|Nach [der] Arbeit gehe ich einkaufen.|die;dem;den|After work I go shopping.|nach + Dativ, die → der
mc|Ich wohne [seit] drei Monaten hier.|ab;vor;für|I've been living here for three months.|bis heute → seit + Dativ
gap|Wie komme ich [zur] Post?|zu + die|How do I get to the post office?|zu der = zur
gap|Ich komme gerade [vom] Arzt.|von + dem|I've just come from the doctor's.|von dem = vom
gap|Wir essen heute [bei] meiner Oma.|Präposition|We're eating at my grandma's today.|bei Personen
gap|Ich treffe mich mit [meinen] Freunden.|mein-, Plural|I'm meeting my friends.|mit + Dativ Plural → meinen
gap|Die Apotheke ist gegenüber [dem] Bahnhof.|d-, der Bahnhof|The pharmacy is opposite the station.|gegenüber + Dativ
pick|Welcher Satz ist richtig?|Ich gehe jetzt nach Hause.|Ich gehe jetzt zu Hause.;Ich gehe jetzt zum Hause.|Richtung → nach Hause; Ort → zu Hause
pick|Welcher Satz ist richtig?|Das Geschenk ist von meinem Vater.|Das Geschenk ist von mein Vater.;Das Geschenk ist von meinen Vater.|von + Dativ
order|Seit einem Jahr lerne ich Deutsch.|I've been learning German for a year.|seit + Dativ
`},
{ id: 'a2_prep_akk', lv: 'A2', t: 'Präpositionen mit Akkusativ', en: 'durch, für, gegen, ohne, um (and bis, entlang) always take the accusative.', learn: `
<p>Diese Präpositionen haben <b>immer Akkusativ</b>: <b>durch, für, gegen, ohne, um</b> (+ bis, entlang nachgestellt). Merkwort: <b>DOGFU</b>.</p>
<table class="gt"><tr><th>Präp.</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td>durch</td><td>von einer Seite zur anderen; Mittel</td><td>Wir gehen durch den Park.</td></tr>
<tr><td>für</td><td>Empfänger, Zweck, Zeitraum</td><td>Das Geschenk ist für dich. Ich bin für eine Woche hier.</td></tr>
<tr><td>gegen</td><td>Kontakt, Opposition, ungefähre Uhrzeit</td><td>Er fährt gegen den Baum. Ich bin gegen den Plan. Gegen 8 Uhr.</td></tr>
<tr><td>ohne</td><td>nicht mit (oft ohne Artikel)</td><td>Ich trinke Kaffee ohne Zucker.</td></tr>
<tr><td>um</td><td>Uhrzeit; um etwas herum</td><td>Wir laufen um den See.</td></tr>
<tr><td>bis</td><td>Endpunkt (meist ohne Artikel)</td><td>bis Montag, bis nächste Woche</td></tr></table>
<p>Kontraktionen: <b>durch das = durchs, für das = fürs, um das = ums</b>.</p>
<ex>Ich habe ein Geschenk für meinen Bruder.|I have a present for my brother.</ex>
<ex>Ohne dich ist es langweilig.|It's boring without you.</ex>`, ex: `
mc|Das Geschenk ist für [meinen] Vater.|meinem;mein;meines|The present is for my father.|für + Akkusativ, maskulin → meinen
mc|Wir gehen durch [den] Wald.|dem;der;des|We're walking through the forest.|durch + Akkusativ
mc|Er kommt heute ohne [seine] Frau.|seiner;seinem;seinen|He's coming without his wife today.|ohne + Akkusativ, feminin → seine
mc|Wir sitzen um [den] Tisch.|dem;der;die|We're sitting around the table.|um + Akkusativ
mc|Ich bin gegen [diesen] Vorschlag.|diesem;dieser;dieses|I'm against this proposal.|gegen + Akkusativ
mc|Danke [für] die Einladung!|von;mit;zu|Thanks for the invitation!|danke für + Akk
mc|Ohne [dich] gehe ich nicht.|dir;du;dein|I'm not going without you.|ohne + Akk: dich
gap|Ich kaufe Blumen für [meine] Mutter.|mein-, die Mutter|I'm buying flowers for my mother.|für + Akk, feminin → meine
gap|Das Auto fuhr gegen [einen] Baum.|ein-, der Baum|The car crashed into a tree.|gegen + Akk → einen
gap|Wir machen einen Spaziergang um [den] See.|d-, der See|We're going for a walk around the lake.|um + Akk → den
gap|Ich fahre nicht gern durch [die] Stadt.|d-, die Stadt|I don't like driving through town.|durch + Akk
gap|Er arbeitet [für] eine große Firma.|Präposition|He works for a big company.|für + Akk
pick|Welcher Satz ist richtig?|Ich trinke Tee ohne Zucker.|Ich trinke Tee ohne den Zucker mit.;Ich trinke Tee ohne Zuckers.|ohne: oft ohne Artikel
pick|Welcher Satz ist richtig?|Der Brief ist für Sie.|Der Brief ist für Ihnen.;Der Brief ist für Ihr.|für + Akk: Sie
order|Das Angebot gilt bis nächsten Freitag.|The offer is valid until next Friday.|bis + Zeitangabe (Akkusativ)
`},
{ id: 'a2_wechsel', lv: 'A2', t: 'Wechselpräpositionen: Wo? (Dativ) – Wohin? (Akkusativ)', en: 'in, an, auf, über, unter, vor, hinter, neben, zwischen: location (wo?) → dative, direction (wohin?) → accusative. stellen/stehen, legen/liegen, hängen.', learn: `
<p>Die neun Wechselpräpositionen: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>.</p>
<table class="gt"><tr><th>Frage</th><th>Kasus</th><th>Verben</th><th>Beispiel</th></tr>
<tr><td><b>Wo?</b> (Ort, keine Bewegung zum Ziel)</td><td>Dativ</td><td>stehen, liegen, sitzen, hängen (war dort), sein, wohnen</td><td>Das Buch liegt auf <b>dem</b> Tisch.</td></tr>
<tr><td><b>Wohin?</b> (Richtung, Ziel)</td><td>Akkusativ</td><td>stellen, legen, setzen, hängen (macht man), gehen, fahren</td><td>Ich lege das Buch auf <b>den</b> Tisch.</td></tr></table>
<p>Kontraktionen: <b>in dem = im, an dem = am, in das = ins, an das = ans</b>.</p>
<p><b>in</b> = in einem Raum/Gebäude/Land mit Artikel; <b>an</b> = vertikale Fläche, Rand, Wasser (an der Wand, am Meer); <b>auf</b> = horizontale Fläche, öffentliche Gebäude/Veranstaltungen (auf dem Tisch, auf der Post, auf eine Party).</p>
<ex>Ich hänge das Bild an die Wand. – Das Bild hängt an der Wand.|I hang the picture on the wall. – The picture is hanging on the wall.</ex>
<ex>Wir gehen ins Kino. – Wir sind im Kino.|We're going to the cinema. – We're at the cinema.</ex>`, ex: `
mc|Die Katze liegt auf [dem] Sofa.|das;den;der|The cat is lying on the sofa.|Wo? → Dativ
mc|Ich lege die Zeitung auf [den] Tisch.|dem;der;des|I put the newspaper on the table.|Wohin? → Akkusativ
mc|Wir gehen heute Abend [ins] Theater.|im;in;am|We're going to the theatre tonight.|Wohin? in das = ins
mc|Das Bild hängt an [der] Wand.|die;den;dem|The picture hangs on the wall.|Wo? die Wand → der
mc|Stell die Flasche in [den] Kühlschrank!|dem;der;die|Put the bottle in the fridge!|stellen = Wohin? → Akk
mc|Der Hund schläft unter [dem] Bett.|das;den;des|The dog is sleeping under the bed.|Wo? → Dativ
mc|Er [setzt] sich neben mich.|sitzt;setzen;sitzen|He sits down next to me.|Bewegung: sich setzen (wohin)
mc|Das Glas [steht] auf dem Tisch.|stellt;legt;setzt|The glass is on the table.|Position (wo): stehen
gap|Im Sommer fahren wir [ans] Meer.|an + das|In summer we go to the seaside.|Wohin? an das = ans
gap|Wir wohnen [im] dritten Stock.|in + dem|We live on the third floor.|Wo? in dem = im
gap|Häng die Jacke an [die] Garderobe!|d-, die Garderobe|Hang the jacket on the coat rack!|Wohin? → Akk
gap|Die Lampe hängt über [dem] Esstisch.|d-, der Esstisch|The lamp hangs above the dining table.|Wo? → Dativ
gap|Der Bus hält zwischen [der] Post und dem Rathaus.|d-, die Post|The bus stops between the post office and the town hall.|Wo? → Dativ
tr|Schreib den Satz mit „liegen“ (Wo?).|Ich lege das Handy auf den Schreibtisch.|Das Handy liegt auf dem Schreibtisch.|The phone is on the desk.|liegen → Dativ
pick|Welcher Satz ist richtig?|Sie stellt die Vase auf den Tisch.|Sie stellt die Vase auf dem Tisch.;Sie steht die Vase auf den Tisch.|stellen (Wohin?) + Akk
order|Morgen fahren wir in die Stadt.|Tomorrow we're going into town.|Wohin? → Akkusativ
`},
{ id: 'a2_refl', lv: 'A2', t: 'Reflexive Verben', en: 'Reflexive verbs use a reflexive pronoun (mich, dich, sich …). If there is another accusative object, the reflexive pronoun is dative (mir, dir …).', learn: `
<p>Bei reflexiven Verben bezieht sich das Pronomen auf das Subjekt: <i>Ich wasche <b>mich</b>.</i> Viele Verben sind immer reflexiv: <b>sich freuen, sich beeilen, sich erholen, sich verlieben, sich interessieren, sich ärgern, sich treffen, sich fühlen, sich setzen, sich vorstellen</b>.</p>
<table class="gt"><tr><th></th><th>Akkusativ</th><th>Dativ</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr><tr><td>er/sie/es</td><td>sich</td><td>sich</td></tr>
<tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie/Sie</td><td>sich</td><td>sich</td></tr></table>
<p>Gibt es noch ein <b>Akkusativobjekt</b>, steht das Reflexivpronomen im <b>Dativ</b>: <i>Ich wasche <b>mir</b> die Hände. Ich kaufe <b>mir</b> ein Auto. Ich putze <b>mir</b> die Zähne.</i></p>
<p>Position: direkt nach dem konjugierten Verb (oder nach dem Subjekt bei Inversion): <i>Heute fühle ich mich gut.</i></p>
<ex>Ich freue mich auf das Wochenende.|I'm looking forward to the weekend.</ex>
<ex>Beeil dich!|Hurry up!</ex>`, ex: `
mc|Ich ärgere [mich] über den Lärm.|mir;sich;mein|I'm annoyed about the noise.|ich → mich (Akk)
mc|Du musst [dich] beeilen!|dir;sich;du|You must hurry!|du → dich
mc|Er interessiert [sich] für Fußball.|ihn;ihm;er|He's interested in football.|er → sich
mc|Wir treffen [uns] um acht.|euch;sich;wir|We're meeting at eight.|wir → uns
mc|Ich putze [mir] die Zähne.|mich;mein;sich|I'm brushing my teeth.|+ Akkusativobjekt → Dativ: mir
mc|Hast du [dir] die Hände gewaschen?|dich;sich;deine|Have you washed your hands?|+ Akkusativobjekt (die Hände) → dir
mc|Setzen Sie [sich] bitte!|Ihnen;Sie;euch|Please sit down!|Sie → sich
gap|Freut ihr [euch] auf die Ferien?|ihr|Are you looking forward to the holidays?|ihr → euch
gap|Sie hat [sich] in ihren Kollegen verliebt.|sie (Singular)|She fell in love with her colleague.|sie → sich
gap|Ich wünsche [mir] ein Fahrrad.|ich, Dativ|I'd like a bike.|sich etwas wünschen → Dativ
gap|Wie fühlst du [dich] heute?|du|How are you feeling today?|du → dich
gap|Darf ich [mich] vorstellen? Ich heiße Tim.|ich|May I introduce myself? My name is Tim.|ich → mich
tr|Schreib den Satz mit „ich“.|Er kämmt sich die Haare.|Ich kämme mir die Haare.|I'm combing my hair.|+ Akkusativobjekt → mir
pick|Welcher Satz ist richtig?|Heute erhole ich mich.|Heute erhole mich ich.;Heute ich erhole mich.|Verb Pos. 2, Subjekt, dann Reflexivpronomen
order|Wir haben uns gut erholt.|We had a good rest.|Reflexivpronomen nach dem Hilfsverb
`},
{ id: 'a2_komp', lv: 'A2', t: 'Komparativ und Superlativ', en: 'Comparative: -er + als (bigger than); equality: so … wie. Superlative: am -sten / der, die, das -ste. Many short adjectives take an umlaut; irregular: gut, viel, gern, hoch, nah.', learn: `
<table class="gt"><tr><th>Grundform</th><th>Komparativ</th><th>Superlativ</th></tr>
<tr><td>schnell</td><td>schneller</td><td>am schnellsten</td></tr>
<tr><td>alt (¨)</td><td>älter</td><td>am ält<b>e</b>sten</td></tr>
<tr><td>groß</td><td>größer</td><td>am größten</td></tr>
<tr><td><b>gut</b></td><td><b>besser</b></td><td><b>am besten</b></td></tr>
<tr><td><b>viel</b></td><td><b>mehr</b></td><td><b>am meisten</b></td></tr>
<tr><td><b>gern</b></td><td><b>lieber</b></td><td><b>am liebsten</b></td></tr>
<tr><td><b>hoch</b></td><td><b>höher</b></td><td>am höchsten</td></tr>
<tr><td><b>nah</b></td><td>näher</td><td><b>am nächsten</b></td></tr></table>
<p>Vergleich: <b>Komparativ + als</b> (ungleich) – <b>so + Grundform + wie</b> (gleich).</p>
<ex>Mein Bruder ist älter als ich.|My brother is older than me.</ex>
<ex>Der Film ist so gut wie das Buch.|The film is as good as the book.</ex>
<ex>Ich trinke lieber Tee als Kaffee, aber am liebsten trinke ich Wasser.|I prefer tea to coffee, but most of all I like drinking water.</ex>
<p>Auf -d, -t, -s, -ß, -z: Superlativ mit <b>-esten</b> (am ältesten, am kürzesten). Vor einem Nomen: <i>der schnellste Zug, das beste Essen</i>.</p>`, ex: `
mc|Berlin ist größer [als] München.|wie;so;dann|Berlin is bigger than Munich.|Komparativ + als
mc|Lisa ist so groß [wie] ihre Mutter.|als;so;wie als|Lisa is as tall as her mother.|so … wie
mc|Dieser Kuchen ist [besser] als der andere.|guter;güter;mehr gut|This cake is better than the other one.|gut → besser
mc|Ich trinke [lieber] Tee als Kaffee.|gerner;mehr gern;besser|I prefer tea to coffee.|gern → lieber
mc|Wer hat [am meisten] gegessen?|am viel;am mehrsten;am vielsten|Who ate the most?|viel → am meisten
mc|Der Mount Everest ist der [höchste] Berg der Welt.|hochste;höhste;hohste|Mount Everest is the highest mountain in the world.|hoch → höchst-
mc|Im Winter sind die Tage [kürzer].|kurzer;mehr kurz;kurzerer|In winter the days are shorter.|kurz → kürzer
gap|Mein Opa ist [älter] als meine Oma.|alt|My grandpa is older than my grandma.|alt → älter
gap|Im Sommer ist es [am wärmsten].|warm, Superlativ|It's warmest in summer.|warm → am wärmsten
gap|Mit dem Zug ist es [schneller] als mit dem Bus.|schnell|It's faster by train than by bus.|schnell → schneller
gap|Ich esse [am liebsten] Pizza.|gern, Superlativ|I like pizza best.|gern → am liebsten
gap|Heute habe ich [mehr] Zeit als gestern.|viel|Today I have more time than yesterday.|viel → mehr
pick|Welcher Satz ist richtig?|Sie spricht besser Deutsch als ich.|Sie spricht besser Deutsch wie ich.;Sie spricht gut Deutsch als ich.|Komparativ + als
tr|Vergleiche mit „als“.|Das Hotel ist teuer. Die Pension ist nicht so teuer.|Das Hotel ist teurer als die Pension.|The hotel is more expensive than the guesthouse.|teuer → teurer (e fällt weg)
order|Das ist der schönste Tag meines Lebens.|This is the most beautiful day of my life.|Superlativ vor Nomen: der schönste
`},
{ id: 'a2_neben', lv: 'A2', t: 'Nebensätze mit weil, dass, wenn', en: 'In subordinate clauses (weil, dass, wenn) the conjugated verb goes to the end. If the subordinate clause comes first, the main clause starts with the verb.', learn: `
<p><b>weil</b> = Grund (because), <b>dass</b> = Inhalt (that), <b>wenn</b> = Bedingung oder Zeit (if/when, wiederholt oder Zukunft).</p>
<p>Im Nebensatz steht das <b>konjugierte Verb am Ende</b>. Vor dem Nebensatz steht ein Komma.</p>
<table class="gt"><tr><th>Hauptsatz</th><th>Nebensatz</th></tr>
<tr><td>Ich bleibe zu Hause,</td><td>weil ich krank <b>bin</b>.</td></tr>
<tr><td>Ich glaube,</td><td>dass er morgen <b>kommt</b>.</td></tr>
<tr><td>Ich rufe dich an,</td><td>wenn ich Zeit <b>habe</b>.</td></tr></table>
<p>Trennbare Verben bleiben zusammen: <i>…, weil ich früh <b>aufstehe</b>.</i> Modalverb/Hilfsverb ganz am Ende: <i>…, weil ich arbeiten <b>muss</b> / weil ich lange gearbeitet <b>habe</b>.</i></p>
<p><b>Nebensatz zuerst</b> → Hauptsatz beginnt mit dem Verb: <i>Wenn ich Zeit habe, <b>rufe</b> ich dich an.</i></p>
<ex>Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.|I'm learning German because I'd like to work in Germany.</ex>
<ex>Wenn es regnet, bleiben wir zu Hause.|If it rains, we'll stay at home.</ex>`, ex: `
order|Ich komme nicht, weil ich krank bin.|I'm not coming because I'm ill.|Verb am Ende des Nebensatzes
order|Ich hoffe, dass du bald gesund wirst.|I hope you get well soon.|dass: Verb am Ende
order|Wenn ich Zeit habe, besuche ich dich.|When I have time, I'll visit you.|Nebensatz zuerst → Hauptsatz beginnt mit Verb
mc|Er ist müde, [weil] er schlecht geschlafen hat.|dass;wenn;denn|He's tired because he slept badly.|Grund → weil
mc|Ich weiß, [dass] du recht hast.|weil;wenn;ob|I know that you're right.|Inhalt → dass
mc|[Wenn] das Wetter gut ist, gehen wir schwimmen.|Weil;Dass;Denn|If the weather is good, we'll go swimming.|Bedingung → wenn
mc|Ich bleibe zu Hause, weil ich arbeiten [muss].|muss arbeiten;musste arbeiten;arbeite muss|I'm staying at home because I have to work.|Modalverb ganz am Ende
mc|Sie sagt, dass sie morgen [anruft].|ruft an;an ruft;anrufen|She says she'll call tomorrow.|trennbares Verb im Nebensatz: zusammen
tr|Verbinde mit „weil“.|Ich gehe zum Arzt. Ich habe Kopfschmerzen.|Ich gehe zum Arzt, weil ich Kopfschmerzen habe.|I'm going to the doctor because I have a headache.|Verb ans Ende
tr|Verbinde mit „dass“.|Ich glaube. Das Konzert beginnt um acht.|Ich glaube, dass das Konzert um acht beginnt.|I think the concert starts at eight.|Verb ans Ende
tr|Verbinde mit „wenn“ (Nebensatz zuerst).|Du hast Hunger. Du kannst ein Brot essen.|Wenn du Hunger hast, kannst du ein Brot essen.|If you're hungry, you can eat a sandwich.|Nebensatz zuerst → Verb, Subjekt
pick|Welcher Satz ist richtig?|Ich lerne viel, weil ich die Prüfung bestehen will.|Ich lerne viel, weil ich will die Prüfung bestehen.;Ich lerne viel, weil will ich die Prüfung bestehen.|Modalverb ans Ende
pick|Welcher Satz ist richtig?|Wenn es regnet, nehme ich den Bus.|Wenn es regnet, ich nehme den Bus.;Wenn regnet es, nehme ich den Bus.|Nebensatz Pos. 1 → Verb Pos. 2
gap|Es ist schön, dass du hier [bist].|sein|It's nice that you're here.|Verb am Ende: bist
gap|Ich bin froh, weil ich die Prüfung bestanden [habe].|haben|I'm happy because I passed the exam.|Hilfsverb ganz am Ende
`},
{ id: 'a2_konj', lv: 'A2', t: 'und, aber, oder, denn, sondern · deshalb, trotzdem', en: 'und, aber, oder, denn, sondern connect main clauses without changing word order (position 0). deshalb, trotzdem, dann are adverbs: they take position 1 and the verb follows.', learn: `
<p><b>Position 0</b> – die Wortstellung bleibt normal: <b>und, aber, oder, denn, sondern</b> (Merkwort: ADUSO).</p>
<ex>Ich habe Hunger, aber ich habe kein Geld.|I'm hungry but I have no money.</ex>
<ex>Ich bleibe zu Hause, denn ich bin krank.|I'm staying at home, because I'm ill.</ex>
<p><b>sondern</b> korrigiert nach einer Negation: <i>Er kommt nicht heute, sondern morgen.</i></p>
<p><b>Position 1</b> – Adverbien wie <b>deshalb/deswegen</b> (Folge), <b>trotzdem</b> (Gegensatz), <b>dann, danach</b> (Zeit), <b>sonst</b>: danach kommt das <b>Verb</b>, dann das Subjekt.</p>
<ex>Ich bin krank, deshalb bleibe ich zu Hause.|I'm ill, so I'm staying at home.</ex>
<ex>Es regnet, trotzdem gehen wir spazieren.|It's raining; we're going for a walk anyway.</ex>
<table class="gt"><tr><th>Pos. 0</th><th>Pos. 1</th><th>Pos. 2</th><th></th></tr>
<tr><td>denn</td><td>ich</td><td>bin</td><td>krank.</td></tr>
<tr><td></td><td>deshalb</td><td>bleibe</td><td>ich zu Hause.</td></tr></table>`, ex: `
mc|Ich möchte kommen, [aber] ich habe keine Zeit.|denn;oder;sondern|I'd like to come but I don't have time.|Gegensatz → aber
mc|Er geht nicht ins Büro, [sondern] arbeitet zu Hause.|aber;oder;denn|He doesn't go to the office but works from home.|Korrektur nach Negation → sondern
mc|Wir nehmen ein Taxi, [denn] es ist schon spät.|deshalb;sondern;oder|We're taking a taxi because it's already late.|Grund, Pos. 0 → denn
mc|Trinkst du Tee [oder] Kaffee?|aber;sondern;denn|Do you drink tea or coffee?|Alternative → oder
mc|Ich habe verschlafen, [deshalb] bin ich zu spät gekommen.|denn;aber;sondern|I overslept, so I was late.|Folge → deshalb + Verb
mc|Er ist krank, trotzdem [geht er] zur Arbeit.|er geht;geht;er gehen|He's ill, but he's going to work anyway.|trotzdem Pos. 1 → Verb, Subjekt
order|Es ist kalt, deshalb ziehe ich eine Jacke an.|It's cold, so I'm putting on a jacket.|deshalb + Verb + Subjekt
order|Ich lerne Deutsch, denn ich will in Wien studieren.|I'm learning German because I want to study in Vienna.|denn: normale Wortstellung
tr|Verbinde mit „deshalb“.|Ich habe keinen Hunger. Ich esse nichts.|Ich habe keinen Hunger, deshalb esse ich nichts.|I'm not hungry, so I'm not eating anything.|deshalb + Verb + Subjekt
tr|Verbinde mit „trotzdem“.|Das Wetter ist schlecht. Wir machen einen Ausflug.|Das Wetter ist schlecht, trotzdem machen wir einen Ausflug.|The weather is bad; we're going on a trip anyway.|trotzdem + Verb + Subjekt
tr|Verbinde mit „denn“.|Sie ist glücklich. Sie hat Urlaub.|Sie ist glücklich, denn sie hat Urlaub.|She's happy because she's on holiday.|denn: Position 0
pick|Welcher Satz ist richtig?|Ich bin müde, deshalb gehe ich ins Bett.|Ich bin müde, deshalb ich gehe ins Bett.;Ich bin müde, denn gehe ich ins Bett.|deshalb → Verb direkt danach
pick|Welcher Satz ist richtig?|Das ist nicht mein Auto, sondern das Auto meiner Schwester.|Das ist nicht mein Auto, aber das Auto meiner Schwester.;Das ist nicht mein Auto, oder das Auto meiner Schwester.|nach „nicht“ korrigieren → sondern
gap|Zuerst frühstücke ich, [dann] gehe ich zur Arbeit.|zeitliche Reihenfolge|First I have breakfast, then I go to work.|dann (Pos. 1) + Verb
`},
{ id: 'a2_adj', lv: 'A2', t: 'Adjektivendungen im Nominativ und Akkusativ', en: 'Adjectives before a noun take endings. After der/die/das: mostly -e (masculine accusative -en). After ein/kein/mein: the adjective shows the gender: -er, -e, -es.', learn: `
<p>Steht das Adjektiv <b>nach</b> dem Nomen (mit sein), hat es keine Endung: <i>Der Tisch ist neu.</i> Steht es <b>vor</b> dem Nomen, braucht es eine Endung.</p>
<h4>Nach der, die, das (bestimmter Artikel)</h4>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>
<tr><td>Nom.</td><td>der neu<b>e</b> Tisch</td><td>die neu<b>e</b> Lampe</td><td>das neu<b>e</b> Bett</td><td>die neu<b>en</b> Stühle</td></tr>
<tr><td>Akk.</td><td>den neu<b>en</b> Tisch</td><td>die neu<b>e</b> Lampe</td><td>das neu<b>e</b> Bett</td><td>die neu<b>en</b> Stühle</td></tr></table>
<h4>Nach ein, kein, mein … (unbestimmter Artikel)</h4>
<table class="gt"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl (kein/mein)</th></tr>
<tr><td>Nom.</td><td>ein neu<b>er</b> Tisch</td><td>eine neu<b>e</b> Lampe</td><td>ein neu<b>es</b> Bett</td><td>keine neu<b>en</b> Stühle</td></tr>
<tr><td>Akk.</td><td>einen neu<b>en</b> Tisch</td><td>eine neu<b>e</b> Lampe</td><td>ein neu<b>es</b> Bett</td><td>keine neu<b>en</b> Stühle</td></tr></table>
<p>Tipp: Wenn der Artikel das Genus nicht zeigt (ein = m/n), zeigt es das Adjektiv: ein neu<b>er</b> (der), ein neu<b>es</b> (das).</p>
<ex>Ich suche eine große Wohnung mit einem kleinen Garten.|I'm looking for a big flat with a small garden.</ex>
<ex>Der rote Pullover gefällt mir.|I like the red jumper.</ex>
<p class="muted small">Alle Fälle (auch Dativ und Genitiv) und Adjektive ohne Artikel lernst du in B1.</p>`, ex: `
mc|Der [alte] Mann wohnt allein.|alter;alten;altes|The old man lives alone.|nach der, Nom. → -e
mc|Ich kaufe den [blauen] Rock.|blaue;blauer;blaues|I'm buying the blue skirt.|den, Akk. maskulin → -en
mc|Das ist ein [schönes] Haus.|schöne;schöner;schönen|That's a beautiful house.|ein + neutral → -es
mc|Er hat einen [neuen] Job.|neuer;neue;neues|He has a new job.|einen → -en
mc|Sie trägt eine [weiße] Bluse.|weißen;weißer;weißes|She's wearing a white blouse.|eine, feminin → -e
mc|Das ist mein [bester] Freund.|beste;besten;bestes|That's my best friend.|mein + maskulin Nom. → -er
mc|Die [kleinen] Kinder spielen.|kleine;kleiner;kleines|The little children are playing.|Plural nach die → -en
gap|Wir haben ein [großes] Problem.|groß|We have a big problem.|ein + neutral → -es
gap|Ich nehme das [rote] Kleid.|rot|I'll take the red dress.|das, Akk. neutral → -e
gap|Dort steht ein [teurer] Wagen.|teuer|There's an expensive car over there.|ein + maskulin Nom. → -er (teuer → teurer)
gap|Hast du keine [warmen] Schuhe?|warm|Don't you have any warm shoes?|keine + Plural → -en
gap|Sie liest den [neuen] Roman.|neu|She's reading the new novel.|den → -en
pick|Welcher Satz ist richtig?|Ich trinke einen heißen Tee.|Ich trinke einen heißer Tee.;Ich trinke einen heiße Tee.|einen → -en
tr|Schreib den Satz mit „ein“.|Das ist der neue Computer.|Das ist ein neuer Computer.|That's a new computer.|ein + maskulin → -er
order|Wir suchen eine ruhige Wohnung.|We're looking for a quiet flat.|eine + feminin → -e
`}
);
