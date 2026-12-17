// Präpositionen nach Kategorien. "# Gruppe|Erklärung", danach je Verwendung eine Zeile:
// Präposition|Kasus|Funktion|Bedeutung (EN)|Niveau|Beispielsatz|Example (EN)|falsche Präpositionen (Komma)|Hinweis (optional)
// Kasus: Akk, Dat, Gen (oder "Gen/Dat", wenn beide Fälle üblich sind).
// Funktion: Z Zeit · O Ort (Wo?) · R Richtung (Wohin?) · H Herkunft (Woher?) · G Grund · K Gegengrund · M Art & Mittel · P Zweck ·
//           E Ersatz/Ausnahme/Gegensatz · Q Quelle · B Thema & Haltung · S weitere Bedeutung · F feste Verbindung (Adjektiv/Nomen + Präposition)
// Im Satz steht die Präposition in [eckigen] Klammern, die Form, an der man den Kasus sieht, in {geschweiften}: Wir gehen [durch] {den} Park.
// Auch richtige Alternativen nach "/": [wegen/aufgrund]. Zweiteilig: [von] Montag [bis] Freitag – falsche Antworten dann "ab … um".
// {Formen} nur markieren, wenn eine andere Form im Satz wirklich falsch wäre (nicht z. B. "während der Ferien": umgangssprachlich auch Dativ).
window.PRAEP_RAW = window.PRAEP_RAW || [];
PRAEP_RAW.push(`
# Mit Akkusativ|Immer mit dem 4. Fall: durch, für, gegen, ohne, um, bis (und gehoben: wider). Merkwort: DOGFU + bis.
durch|Akk|R|through (place)|A2|Wir gehen [durch] {den} Park.|We walk through the park.|mit,aus,für
durch|Akk|M|through, by (means)|B1|[Durch] {das} tägliche Üben wird dein Deutsch besser.|Your German improves through daily practice.|Ohne,Für,Gegen
durch|Akk|S|by (passive: cause)|B1|Das Haus wurde [durch] {einen} Brand zerstört.|The house was destroyed by a fire.|von,bei,für|Passiv: Ursache oder Mittel → durch + Akkusativ, handelnde Person → von + Dativ.
für|Akk|P|for (recipient)|A1|Das Geschenk ist [für] {meine} Mutter.|The present is for my mother.|zu,um,durch
für|Akk|Z|for (planned period)|B1|Wir fahren [für] {eine} Woche nach Italien.|We're going to Italy for a week.|seit,vor,in|für = geplante Dauer. Was schon begonnen hat: seit einer Woche.
für|Akk|B|in favour of|B1|Ich bin [für] {den} Vorschlag.|I'm in favour of the proposal.|mit,ohne,bei
für|Akk|S|for (price)|A2|Sie hat das Fahrrad [für] 80 Euro gekauft.|She bought the bike for 80 euros.|mit,durch,von
gegen|Akk|B|against (opinion)|A2|Viele Leute sind [gegen] {den} Bau der Autobahn.|Many people are against building the motorway.|mit,um,durch
gegen|Akk|R|into, against (contact)|B1|Das Auto ist [gegen] {einen} Baum gefahren.|The car drove into a tree.|durch,für,ohne
gegen|Akk|Z|around, about (time)|A2|Ich bin [gegen] acht Uhr zu Hause.|I'll be home around eight.|im,am,seit|gegen acht = ungefähr, um acht = genau.
gegen|Akk|S|for (an illness)|A2|Hast du etwas [gegen] Kopfschmerzen?|Do you have something for a headache?|für,ohne,um|Englisch „for a headache“, deutsch gegen: Das Mittel kämpft gegen die Schmerzen.
ohne|Akk|M|without (a thing)|A1|Ich trinke Kaffee [ohne] Milch.|I drink coffee without milk.|mit,für,gegen|Meist ohne unbestimmten Artikel: ohne Auto, ohne Zucker.
ohne|Akk|S|without (a person)|A2|[Ohne] {meinen} Bruder gehe ich nicht ins Kino.|I won't go to the cinema without my brother.|Mit,Außer,Bei
um|Akk|O|around (in a circle)|A2|Wir sitzen [um] {den} Tisch.|We're sitting around the table.|auf,an,für|Oft mit herum: um den Tisch herum.
um|Akk|O|round (the corner)|A2|Die Bäckerei ist gleich [um] {die} Ecke.|The bakery is just round the corner.|an,in,durch
um|Akk|Z|at (clock time)|A1|Der Film beginnt [um] 20 Uhr.|The film starts at 8 pm.|am,im,in
um|Akk|S|by (difference)|B2|Die Preise sind [um] zehn Prozent gestiegen.|Prices have risen by ten per cent.|auf,für,mit|um = Unterschied (+10 %), auf = neuer Wert: auf 50 Euro gestiegen.
bis|Akk|Z|until|A1|Der Laden ist [bis] 18 Uhr geöffnet.|The shop is open until 6 pm.|um,seit,gegen
bis|Akk|Z|by (deadline)|B1|Bitte antworten Sie [bis] {nächsten} Freitag.|Please reply by next Friday.|seit,in,um
bis|Akk|R|as far as|A2|Der Zug fährt nur [bis] Köln.|The train only goes as far as Cologne.|durch,aus,ab|Vor Artikeln braucht bis eine zweite Präposition, die den Kasus bestimmt: bis zum Bahnhof, bis in die Nacht.
wider|Akk|E|against, contrary to (elevated)|C2|Er hat [wider/gegen] besseres Wissen gelogen.|He lied against his better knowledge.|um,für,durch|Nur noch in festen Wendungen: wider Erwarten, wider Willen. Nicht verwechseln mit wieder (again).

# Mit Dativ|Immer mit dem 3. Fall: aus, bei, mit, nach, seit, von, zu, gegenüber, ab, außer (und gehoben: samt, nebst, nahe, fern).
aus|Dat|H|from (origin)|A1|Ich komme [aus] {der} Türkei.|I come from Turkey.|von,in,nach|Herkunft (Stadt, Land) → aus. Ausgangspunkt oder Person → von.
aus|Dat|H|out of|A2|Sie nimmt die Milch [aus] {dem} Kühlschrank.|She takes the milk out of the fridge.|von,bei,zu
aus|Dat|M|made of|A2|Der Tisch ist [aus] Holz.|The table is made of wood.|von,mit,in
bei|Dat|O|at (someone's place)|A1|Ich wohne noch [bei] {meinen} Eltern.|I still live at my parents' place.|zu,aus,nach
bei|Dat|O|at, for (employer)|A2|Er arbeitet [bei/in] {einer} Bank.|He works at a bank.|mit,zu,aus
bei|Dat|O|near (a town)|B1|Potsdam liegt [bei/nahe] Berlin.|Potsdam is near Berlin.|zu,nach,in
bei|Dat|S|in (weather, conditions)|B1|[Bei] {schlechtem} Wetter bleiben wir zu Hause.|In bad weather we stay at home.|Mit,In,Zu|bei = wenn: bei Regen = wenn es regnet.
mit|Dat|M|by (transport)|A1|Ich fahre [mit] {dem} Bus zur Arbeit.|I go to work by bus.|von,bei,aus|Aber: zu Fuß.
mit|Dat|M|with (tool)|A2|Wir essen die Suppe [mit] {einem} Löffel.|We eat the soup with a spoon.|bei,von,aus
mit|Dat|S|with (company)|A1|Ich gehe [mit] {meiner} Freundin ins Kino.|I'm going to the cinema with my girlfriend.|bei,zu,von
nach|Dat|R|to (cities, countries)|A1|Wir fliegen im Sommer [nach] Spanien.|We're flying to Spain in summer.|zu,in,bei|Länder mit Artikel: in die Schweiz, in die Türkei, in die USA.
nach|Dat|R|home (direction)|A1|Ich gehe jetzt [nach] Hause.|I'm going home now.|zu,in,bei|Wohin? nach Hause · Wo? zu Hause.
von|Dat|H|from (a person)|A1|Ich habe eine Nachricht [von] {meinem} Chef bekommen.|I got a message from my boss.|aus,bei,zu
von|Dat|H|from (starting point)|A2|Ich komme gerade [vom] Arzt.|I've just come from the doctor's.|zum,beim,im
von|Dat|S|of (possession, spoken)|A2|Das ist das Auto [von] {meinem} Vater.|That's my father's car.|aus,bei,zu|Schriftlich eleganter mit Genitiv: das Auto meines Vaters.
von|Dat|S|by (passive: person)|B1|Der Roman wurde [von] {einer} jungen Autorin geschrieben.|The novel was written by a young author.|bei,mit,aus
zu|Dat|R|to (people)|A1|Ich gehe heute [zu] {meiner} Oma.|I'm going to my grandma's today.|nach,bei,aus
zu|Dat|R|to (places)|A2|Wie komme ich [zum] Bahnhof?|How do I get to the station?|beim,vom,am
zu|Dat|P|for (purpose)|B1|Ich brauche ein Messer [zum] Schneiden.|I need a knife for cutting.|vom,im,am|zum + Infinitiv als Nomen: zum Essen, zum Lesen.
gegenüber|Dat|O|opposite|B1|Das Café liegt [gegenüber] {dem} Rathaus.|The café is opposite the town hall.|aus,mit,zu|Auch nachgestellt: dem Rathaus gegenüber. Bei Pronomen immer: mir gegenüber.
ab|Dat|H|from (departure point)|B1|Der Flug geht [ab/von] Frankfurt.|The flight leaves from Frankfurt.|in,nach,bei
außer|Dat|E|except (for)|B1|[Außer] {meinem} Bruder waren alle da.|Everyone was there except my brother.|Von,Bei,Aus
nahe|Dat|O|close to|B2|Das Hotel liegt [nahe/bei] {dem} Flughafen.|The hotel is close to the airport.|aus,mit,von
samt|Dat|S|together with|C1|Er verkaufte das Haus [samt/mitsamt/mit] {dem} gesamten Inventar.|He sold the house together with all its contents.|von,bei,zu
nebst|Dat|S|along with (elevated)|C2|Sie erschien [nebst/samt/mitsamt/mit] {ihrem} Gatten zum Empfang.|She appeared at the reception along with her husband.|außer,aus,bei
fern|Dat|O|far from (elevated)|C2|[Fern] {der} Heimat fühlte er sich einsam.|Far from home he felt lonely.|Samt,Nebst,Zu

# Wechselpräpositionen|Neun Präpositionen mit zwei Fällen: an, auf, hinter, in, neben, über, unter, vor, zwischen. Wo? (Position) → Dativ · Wohin? (Ziel) → Akkusativ.
in|Akk|R|into|A2|Ich stelle die Milch [in] {den} Kühlschrank.|I put the milk in the fridge.|an,aus,zu
in|Dat|O|in (a room)|A1|Die Kinder spielen [in] {ihrem} Zimmer.|The children are playing in their room.|aus,an,zu
in|Akk|R|to (cinema, theatre)|A1|Heute Abend gehen wir [ins] Kino.|Tonight we're going to the cinema.|im,am,nach|ins = in das (Wohin?)
in|Dat|O|in (inside a thing)|A1|Die Milch ist [im] Kühlschrank.|The milk is in the fridge.|am,ins,zum|im = in dem (Wo?)
an|Akk|R|on, onto (vertical)|A2|Ich hänge das Bild [an] {die} Wand.|I hang the picture on the wall.|auf,in,zu|an = senkrecht (Wand), auf = waagerecht (Tisch).
an|Dat|O|on (vertical)|A2|Das Bild hängt [an] {der} Wand.|The picture is hanging on the wall.|auf,in,bei
an|Akk|R|to (the seaside)|A2|Im Sommer fahren wir [ans] Meer.|In summer we go to the seaside.|am,im,nach
an|Dat|O|by (water)|A2|Das Hotel liegt direkt [am] See.|The hotel is right by the lake.|im,ans,zum
auf|Akk|R|onto|A2|Ich lege das Buch [auf] {den} Tisch.|I put the book on the table.|an,in,zu
auf|Dat|O|on (horizontal)|A2|Das Buch liegt [auf] {dem} Tisch.|The book is lying on the table.|an,in,zu
hinter|Akk|R|behind (moving there)|B1|Stell das Fahrrad bitte [hinter] {das} Haus.|Please put the bike behind the house.|zwischen,aus,bei
hinter|Dat|O|behind|A2|[Hinter] {dem} Haus ist ein großer Garten.|Behind the house there's a big garden.|Vor,Zwischen,Durch
neben|Akk|R|next to (moving there)|A2|Setz dich doch [neben] {mich}!|Do sit down next to me!|zwischen,bei,aus
neben|Dat|O|next to|A1|[Neben] {dem} Sofa steht eine Lampe.|There's a lamp next to the sofa.|Zwischen,Zu,Nach
über|Akk|R|over|B1|Die Katze springt [über] {den} Zaun.|The cat jumps over the fence.|auf,aus,zwischen
über|Dat|O|above|A2|Die Lampe hängt [über] {dem} Tisch.|The lamp hangs above the table.|unter,zwischen,aus
unter|Akk|R|under (moving there)|B1|Der Ball ist [unter] {das} Auto gerollt.|The ball rolled under the car.|über,zwischen,aus
unter|Dat|O|under|A2|Die Katze schläft [unter] {dem} Bett.|The cat sleeps under the bed.|auf,zwischen,aus
vor|Akk|R|in front of (moving there)|A2|Stell den Stuhl bitte [vor] {das} Fenster.|Please put the chair in front of the window.|hinter,zwischen,aus
vor|Dat|O|in front of|A1|[Vor] {der} Schule steht ein Baum.|There's a tree in front of the school.|Hinter,Zwischen,Nach
zwischen|Akk|R|between (moving there)|B1|Ich stelle den Tisch [zwischen] {die} Stühle.|I put the table between the chairs.|neben,aus,durch
zwischen|Dat|O|between|A2|[Zwischen] {den} Häusern steht ein Baum.|There's a tree between the houses.|Neben,Durch,Aus
über|Akk|B|about (topic)|A2|Wir sprechen [über] {das} neue Projekt.|We're talking about the new project.|von,an,für|Im übertragenen Sinn (ohne Ort) haben auf und über fast immer den Akkusativ.
unter|Dat|S|between, among (people)|B2|Das bleibt bitte [unter] uns.|Please keep that between us.|zwischen,bei,mit

# Temporal: Zeit|Wann? Wie lange? Ab wann? Bis wann? – am Tag, im Monat, um die Uhrzeit. an, in, vor und zwischen haben bei der Zeit den Dativ.
an|Dat|Z|on (day)|A1|[Am] Montag habe ich Deutschkurs.|I have a German class on Monday.|Im,Um,Vom
an|Dat|Z|on (date)|A1|Ich habe [am] 5. Mai Geburtstag.|My birthday is on 5 May.|im,um,zum
an|Dat|Z|in (part of the day)|A1|[Am] Abend sehe ich gern fern.|I like watching TV in the evening.|Im,Um,Zum|am Morgen, am Mittag, am Abend – aber: in der Nacht.
in|Dat|Z|in (season, month)|A1|[Im] Winter ist es hier sehr kalt.|It's very cold here in winter.|Am,Um,Zum
in|Dat|Z|in, at (night)|A1|[In] {der} Nacht hat es geregnet.|It rained in the night.|An,Um,Zu
in|Dat|Z|in (future)|A2|[In] {einer} Woche beginnen die Ferien.|The holidays begin in a week.|Vor,Seit,Um
vor|Dat|Z|ago|A2|[Vor] {einem} Jahr bin ich nach Berlin gezogen.|I moved to Berlin a year ago.|Seit,In,Ab|vor + Vergangenheit = ago. seit + Präsens = bis jetzt.
vor|Dat|Z|before|A1|Wasch dir bitte [vor] {dem} Essen die Hände.|Please wash your hands before the meal.|nach,seit,ab
nach|Dat|Z|after (an event)|A1|[Nach] {dem} Essen trinken wir Kaffee.|After the meal we have coffee.|Vor,Bei,Seit
nach|Dat|Z|after (a period)|B1|[Nach] {einer} Stunde war alles fertig.|After an hour everything was ready.|Seit,Ab,Zu
seit|Dat|Z|for (still going on)|A2|Sie lernt [seit] {einem} Jahr Deutsch.|She has been learning German for a year.|vor,bei,nach|Deutsch: seit + Präsens, Englisch: present perfect.
seit|Dat|Z|since (point in time)|A2|[Seit] Montag bin ich krank.|I've been ill since Monday.|Ab,Vor,Um
ab|Dat|Z|from (starting)|A2|[Ab/Von] Montag habe ich Urlaub.|I'm on holiday from Monday.|Im,Um,Aus
von … bis|Dat|Z|from … to (time)|A1|Ich arbeite [von] Montag [bis] Freitag.|I work from Monday to Friday.|ab … um,seit … zu,aus … nach
von … an|Dat|Z|from … on|B2|[Von] {diesem} Tag [an] war alles anders.|From that day on everything was different.|ab … zu,seit … bis,vor … her
zwischen|Dat|Z|between (times)|A2|Ich komme [zwischen] acht und neun Uhr.|I'll come between eight and nine.|um,von,gegen
bis zu|Dat|Z|until (with article)|B1|Wir warten [bis zum] Ende des Monats.|We'll wait until the end of the month.|seit dem,ab dem,beim|bis + zu + Dativ: Der Kasus kommt von der zweiten Präposition.
bei|Dat|Z|while (doing)|B1|[Beim] Kochen höre ich gern Musik.|I like listening to music while cooking.|Im,Vom,Zum
bei|Dat|Z|on, at (an event)|B2|[Bei] {meiner} Ankunft regnete es.|It was raining on my arrival.|Zu,Von,Auf
mit|Dat|Z|at (an age)|B1|[Mit] 18 Jahren darf man Auto fahren.|You're allowed to drive at 18.|In,An,Auf
zu|Dat|Z|at (holidays)|A2|[Zu/An] Weihnachten besuchen wir die Großeltern.|At Christmas we visit our grandparents.|In,Um,Bei|In Süddeutschland auch: an Weihnachten.
zu|Dat|Z|at (the beginning)|B1|[Zu/Am] Beginn des Kurses kannte ich niemanden.|At the beginning of the course I knew nobody.|Im,Um,Auf
über|Akk|Z|over (a period)|B1|[Über] {das} Wochenende fahren wir weg.|We're going away over the weekend.|In,Um,Seit|Ausnahme: über hat auch bei der Zeit den Akkusativ.
um … herum|Akk|Z|around (a date)|B2|[Um] Ostern [herum] ist hier viel los.|There's a lot going on here around Easter.|an … zu,in … her,ab … an
auf|Akk|Z|to (night from … to)|B2|Es passierte in der Nacht von Samstag [auf/zu] Sonntag.|It happened in the night from Saturday to Sunday.|nach,in,um
während|Gen|Z|during|B1|[Während] {des} Unterrichts bitte nicht telefonieren!|Please don't make phone calls during the lesson!|Bei,Seit,In
innerhalb|Gen|Z|within (a period)|B2|Die Ware kann [innerhalb/binnen] {eines} Monats zurückgegeben werden.|The goods can be returned within a month.|seit,nach,ab|Ohne Artikel mit von: innerhalb von zwei Tagen.
außerhalb|Gen|Z|outside (hours)|B2|[Außerhalb] der Öffnungszeiten erreichen Sie uns per E-Mail.|Outside opening hours you can reach us by email.|Während,Innerhalb,Seit
binnen|Dat/Gen|Z|within (formal)|C1|Bitte zahlen Sie [binnen/in] 14 Tagen.|Please pay within 14 days.|seit,ab,vor
zeit|Gen|Z|throughout (one's life)|C2|[Zeit/Während] {seines} Lebens blieb er seiner Heimat treu.|Throughout his life he remained loyal to his homeland.|Wegen,Dank,Mangels|Nur in der Wendung zeit + Genitiv + Lebens, kleingeschrieben.

# Lokal: Ort, Ziel, Herkunft|Wo bist du? Wohin gehst du? Woher kommst du? – beim Arzt, zum Arzt, vom Arzt · in Berlin, nach Berlin, aus Berlin.
in|Dat|O|in (cities, countries)|A1|Wir wohnen [in] Hamburg.|We live in Hamburg.|nach,an,auf
in|Akk|R|to (countries with article)|A2|Wir fahren [in] {die} Schweiz.|We're going to Switzerland.|nach,zu,an
auf|Dat|O|on (an island)|A2|Wir machen Urlaub [auf] Mallorca.|We're on holiday in Majorca.|in,nach,an
auf|Akk|R|to (the market, a party)|B1|Samstags gehe ich [auf] {den} Markt.|On Saturdays I go to the market.|nach,zu,aus
auf|Dat|O|at (a party)|B1|Wir haben uns [auf/bei] {einer} Party kennengelernt.|We met at a party.|an,zu,nach
an|Dat|O|at (university)|B1|Sie studiert [an] {der} Universität Wien.|She studies at the University of Vienna.|auf,zu,nach
an|Dat|O|at (a meeting point)|A2|Wir treffen uns [am/beim] Bahnhof.|We're meeting at the station.|zum,vom,ins
bei|Dat|O|at (the doctor's)|A1|Ich bin gerade [beim] Arzt.|I'm at the doctor's right now.|zum,vom,im
zu|Dat|O|at (home)|A1|Heute bleibe ich [zu] Hause.|I'm staying at home today.|nach,in,bei
von … nach|Dat|R|from … to (places)|A1|Der Zug fährt [von] Berlin [nach] München.|The train goes from Berlin to Munich.|aus … zu,ab … in,bei … bis
von … aus|Dat|O|from (a viewpoint)|B2|[Von] {meinem} Fenster [aus] sehe ich die Berge.|I can see the mountains from my window.|aus … an,bei … her,zu … hin
an … vorbei|Dat|R|past|B1|Wir fahren [an] {der} Schule [vorbei].|We're driving past the school.|bei … entlang,zu … herum,mit … hin
um … herum|Akk|R|around (a place)|B1|Wir sind [um] {den} See [herum] gewandert.|We hiked around the lake.|an … vorbei,durch … aus,für … hin
oberhalb|Gen|O|above|B2|Die Hütte liegt [oberhalb] {des} Dorfes.|The hut is above the village.|unterhalb,innerhalb,wegen
unterhalb|Gen|O|below|B2|[Unterhalb] {der} Burg liegt ein kleiner Parkplatz.|Below the castle there's a small car park.|Oberhalb,Wegen,Während
innerhalb|Gen|O|within, inside|B2|Das Ticket gilt nur [innerhalb] {des} Stadtgebiets.|The ticket is only valid within the city area.|außerhalb,während,trotz
außerhalb|Gen|O|outside|B2|Sie wohnen [außerhalb] {der} Stadt.|They live outside the city.|innerhalb,während,wegen
nördlich|Gen|O|north of|B2|[Nördlich] der Alpen ist es oft kühler.|North of the Alps it's often cooler.|Südlich,Während,Trotz|Ebenso südlich, östlich, westlich. Ohne Artikel mit von: nördlich von Berlin.
jenseits|Gen|O|beyond|C1|[Jenseits] {des} Flusses beginnt der Wald.|The forest begins beyond the river.|Diesseits,Während,Anlässlich
diesseits|Gen|O|on this side of|C1|[Diesseits] {der} Grenze gelten andere Regeln.|Different rules apply on this side of the border.|Jenseits,Mangels,Trotz
beiderseits|Gen|O|on both sides of|C1|[Beiderseits] {des} Rheins wird Wein angebaut.|Wine is grown on both sides of the Rhine.|Innerhalb,Mittels,Trotz
unweit|Gen|O|not far from|C1|[Unweit] {des} Bahnhofs gibt es ein gutes Hotel.|There's a good hotel not far from the station.|Jenseits,Anhand,Mangels
inmitten|Gen|O|in the middle of|C1|[Inmitten] {des} Waldes steht eine alte Kapelle.|An old chapel stands in the middle of the forest.|Oberhalb,Mittels,Seitens
abseits|Gen|O|away from|C1|Das Dorf liegt [abseits/jenseits] {des} Trubels.|The village lies away from the hustle and bustle.|inmitten,mittels,infolge
`);
PRAEP_RAW.push(`
# Kausal & konzessiv: Grund, Gegengrund|Warum? wegen, aufgrund, dank, aus, vor … · Trotz welchem Hindernis? trotz, ungeachtet. Die meisten haben den Genitiv.
wegen|Gen|G|because of|B1|[Wegen/Aufgrund] {des} Regens fällt das Fest aus.|The party is cancelled because of the rain.|Trotz,Während,Statt|Gesprochen oft mit Dativ: wegen dem Regen. Mit Pronomen: wegen mir / meinetwegen.
aufgrund|Gen|G|due to|B2|[Aufgrund/Wegen] {eines} technischen Fehlers verzögert sich der Abflug.|Departure is delayed due to a technical fault.|Trotz,Anstatt,Innerhalb
infolge|Gen|G|as a result of|C1|[Infolge/Wegen/Aufgrund] {des} Sturms fiel der Strom aus.|There was a power cut as a result of the storm.|Trotz,Anhand,Zwecks
dank|Gen/Dat|G|thanks to|B2|[Dank] {deiner} Hilfe habe ich die Prüfung bestanden.|Thanks to your help I passed the exam.|Trotz,Statt,Mangels|Nur bei positiven Gründen. Dativ oder Genitiv, beides ist richtig.
angesichts|Gen|G|in view of|C1|[Angesichts/Wegen/Aufgrund] {der} Krise wurde das Projekt gestoppt.|The project was stopped in view of the crisis.|Trotz,Mithilfe,Anstelle
mangels|Gen|G|for lack of|C1|Er wurde [mangels] {ausreichender} Beweise freigesprochen.|He was acquitted for lack of sufficient evidence.|dank,trotz,anhand
aus|Dat|G|out of (a motive)|B1|Er hat ihr [aus] Liebe geholfen.|He helped her out of love.|vor,von,durch|aus = bewusstes Motiv (aus Liebe, aus Neugier), vor = unkontrollierte Reaktion (vor Angst zittern).
vor|Dat|G|with, for (a physical reaction)|B1|Das Kind zitterte [vor] Angst.|The child was trembling with fear.|aus,mit,von|Ohne Artikel: vor Freude, vor Kälte, vor Wut.
kraft|Gen|G|by virtue of|C2|[Kraft] {seines} Amtes ordnete er die Räumung an.|He ordered the evacuation by virtue of his office.|Trotz,Mangels,Zwecks
trotz|Gen|K|despite|B1|[Trotz] {des} schlechten Wetters gehen wir wandern.|We're going hiking despite the bad weather.|Wegen,Während,Dank
ungeachtet|Gen|K|regardless of|C1|[Ungeachtet/Trotz] {der} Kritik hielt sie an ihrem Plan fest.|She stuck to her plan regardless of the criticism.|Infolge,Anhand,Mithilfe
unbeschadet|Gen|K|notwithstanding|C2|[Unbeschadet/Ungeachtet/Trotz] {seiner} Verdienste muss er zurücktreten.|He must resign notwithstanding his merits.|Dank,Kraft,Mittels

# Modal: Art, Mittel, Umfang|Wie? Womit? Auf welche Weise? – mithilfe, mittels, anhand, per, auf Deutsch, zu Fuß, einschließlich.
zu|Dat|M|on (foot)|A2|Ich gehe [zu] Fuß zur Schule.|I go to school on foot.|mit,nach,auf
zu|Dat|M|as (a group of)|B1|Wir sind [zu] zweit gekommen.|The two of us came together.|mit,in,bei
auf|Akk|M|in (a language)|A1|Wie heißt das [auf] Deutsch?|What's that in German?|in,an,zu|auf Deutsch sagen – aber: ein Text in deutscher Sprache, im Deutschen.
auf|Akk|M|in (this way)|B1|[Auf] {diese} Weise sparst du viel Zeit.|You save a lot of time this way.|In,Bei,Aus
in|Dat|M|in (a state)|B2|Er verließ [in/mit] {großer} Eile das Haus.|He left the house in a great hurry.|an,bei,zu
unter|Dat|M|under (conditions)|B2|[Unter] {diesen} Umständen sage ich lieber ab.|Under these circumstances I'd rather cancel.|In,Auf,An
mithilfe|Gen|M|with the help of|B2|[Mithilfe/Mittels/Anhand] {eines} Wörterbuchs übersetzte sie den Text.|She translated the text with the help of a dictionary.|Trotz,Statt,Während|Auch: mit Hilfe. Vor Namen und ohne Artikel mit von: mithilfe von Apps.
mittels|Gen|M|by means of|C1|Die Tür wird [mittels/mithilfe] {eines} Codes geöffnet.|The door is opened by means of a code.|trotz,anstatt,infolge
anhand|Gen|M|using, on the basis of|C1|Sie erklärte das Problem [anhand/mithilfe/mittels] {eines} Beispiels.|She explained the problem using an example.|infolge,trotz,zwecks
inklusive|Gen|S|including|B1|Die Miete beträgt 800 Euro [inklusive/einschließlich] Nebenkosten.|The rent is 800 euros including utilities.|ohne,trotz,außer
einschließlich|Gen|S|including (formal)|B2|Der Preis gilt [einschließlich/inklusive] {des} Frühstücks.|The price applies including breakfast.|zuzüglich,trotz,während
zuzüglich|Gen|S|plus, in addition to|C1|Die Miete beträgt 800 Euro [zuzüglich] der Heizkosten.|The rent is 800 euros plus heating costs.|einschließlich,abzüglich,trotz
abzüglich|Gen|S|minus, less|C1|Sie bekommen den Betrag [abzüglich] {der} Gebühr.|You'll receive the amount less the fee.|zuzüglich,einschließlich,innerhalb

# Zweck, Ersatz & Gegensatz|Wozu? Für wen? Statt wem? – zwecks, zugunsten, statt, anstelle, entgegen.
zwecks|Gen|P|for the purpose of|C1|[Zwecks] {besserer} Verständigung wurde ein Dolmetscher bestellt.|An interpreter was booked for the purpose of better communication.|Trotz,Mangels,Infolge
zugunsten|Gen|P|in aid of, in favour of|C1|Das Konzert findet [zugunsten] {eines} Kinderheims statt.|The concert is being held in aid of a children's home.|trotz,mangels,anhand
zulasten|Gen|S|at the expense of|C1|Der Stress geht [zulasten] {der} Gesundheit.|The stress comes at the expense of one's health.|zugunsten,anstelle,dank|Auch getrennt: zu Lasten.
anlässlich|Gen|S|on the occasion of|C1|[Anlässlich] {des} Jubiläums gab es ein großes Fest.|There was a big party on the occasion of the anniversary.|Mangels,Trotz,Mittels
statt|Gen|E|instead of|B1|[Statt/Anstatt/Anstelle] {eines} Autos kaufte er ein Fahrrad.|He bought a bike instead of a car.|Wegen,Trotz,Während
anstelle|Gen|E|in place of|B2|[Anstelle/Anstatt/Statt] {des} Chefs kam seine Stellvertreterin.|The boss's deputy came in his place.|Wegen,Seitens,Trotz
entgegen|Dat|E|contrary to|C1|[Entgegen] {allen} Erwartungen gewann die Mannschaft.|The team won contrary to all expectations.|Gemäß,Dank,Nebst

# Quelle & Bezug|Wer sagt das? Worum geht es? – laut, gemäß, bezüglich, hinsichtlich: typisch für Nachrichten, Briefe und Verträge.
laut|Dat/Gen|Q|according to|B2|[Laut/Nach/Gemäß] {dem} Wetterbericht regnet es morgen.|According to the weather forecast it will rain tomorrow.|Trotz,Außer,Von|Oft ohne Artikel: laut Polizei, laut Vertrag.
gemäß|Dat|Q|in accordance with|C1|[Gemäß/Laut/Nach] {dem} Vertrag beträgt die Kündigungsfrist drei Monate.|In accordance with the contract, the notice period is three months.|Entgegen,Samt,Außer
bezüglich|Gen|B|regarding|C1|[Bezüglich/Hinsichtlich/Wegen] {Ihrer} Anfrage melden wir uns morgen.|We'll be in touch tomorrow regarding your enquiry.|Mangels,Trotz,Anstelle
hinsichtlich|Gen|B|with regard to|C1|[Hinsichtlich/Bezüglich] {des} Preises sind wir uns einig.|We agree with regard to the price.|Infolge,Anstelle,Trotz
seitens|Gen|S|on the part of|C2|[Seitens/Vonseiten] {der} Behörde gab es keine Stellungnahme.|There was no statement on the part of the authority.|Mittels,Zwecks,Kraft
vorbehaltlich|Gen|S|subject to|C2|[Vorbehaltlich] {der} Zustimmung des Vorstands tritt der Vertrag in Kraft.|The contract comes into force subject to the board's approval.|Ungeachtet,Seitens,Mangels
eingedenk|Gen|S|mindful of|C2|[Eingedenk] {des} Risikos verzichtete sie auf die Reise.|Mindful of the risk, she did without the trip.|Zwecks,Seitens,Mittels

# Nachgestellt & zweiteilig|Diese Präpositionen stehen hinter dem Nomen (meiner Meinung nach, der Einfachheit halber) oder umschließen es (um … willen).
entlang|Akk|R|along (after the noun)|B1|Wir gehen den Fluss [entlang].|We're walking along the river.|gegenüber,zufolge,halber|Hinter dem Nomen meist Akkusativ, vor dem Nomen Genitiv oder Dativ: entlang des Flusses.
entlang|Gen|O|along (before the noun)|B2|[Entlang/Längs] {des} Weges stehen alte Bäume.|Old trees line the path.|Inmitten,Trotz,Innerhalb
nach|Dat|Q|in (my opinion)|B1|{Meiner} Meinung [nach] ist das zu teuer.|In my opinion that's too expensive.|zu,von,bei
gegenüber|Dat|B|towards (a person)|B2|{Mir} [gegenüber] war er immer höflich.|He was always polite towards me.|zufolge,zuliebe,entlang
zufolge|Dat|Q|according to (after the noun)|C1|{Einer} Studie [zufolge/nach] schlafen wir zu wenig.|According to a study we sleep too little.|halber,zuliebe,gegenüber
zuliebe|Dat|G|for someone's sake|B2|{Seiner} Mutter [zuliebe] blieb er zu Hause.|He stayed at home for his mother's sake.|zufolge,entlang,gemäß
halber|Gen|G|for the sake of (a thing)|C1|{Der} Einfachheit [halber] nehmen wir runde Zahlen.|For the sake of simplicity we'll use round numbers.|zufolge,gegenüber,entlang|Feste Wendungen: der Ordnung halber, der Vollständigkeit halber.
um … willen|Gen|G|for the sake of|C1|[Um] {des} Friedens [willen] gab sie nach.|She gave in for the sake of peace.|von … aus,um … herum,von … an
betreffend|Akk|B|concerning (formal)|C1|Fragen {den} Vertrag [betreffend] beantwortet Frau Kurz.|Ms Kurz will answer questions concerning the contract.|halber,zufolge,zuliebe

# Ohne Artikel & Fremdwörter|Kurze Präpositionen für Preise, Maße und Wege: per, pro, je, à, via. Danach steht meist kein Artikel.
per|Akk|M|by (email, post)|A2|Schicken Sie mir die Unterlagen bitte [per] E-Mail.|Please send me the documents by email.|auf,bei,zu
pro|Akk|S|per|A2|Das Zimmer kostet 90 Euro [pro/je] Nacht.|The room costs 90 euros per night.|für,in,um
je|Akk|S|per, for each|B2|Wir brauchen zwei Karten [je/pro] Person.|We need two tickets per person.|um,zu,an
via|Akk|R|via|B2|Wir fliegen [via/über] Dubai nach Sydney.|We're flying to Sydney via Dubai.|durch,nach,aus
à|Akk|S|at (a price each)|C1|Ich nehme zehn Briefmarken [à/zu/a] 95 Cent.|I'll take ten stamps at 95 cents each.|um,auf,bei

# Mehrteilige Ausdrücke|Nomen + Präposition, die zusammen wie eine Präposition funktionieren: im Laufe, im Namen, in Bezug auf, im Gegensatz zu.
in Bezug auf|Akk|B|with regard to|B2|[In Bezug auf] {den} Termin gibt es noch Fragen.|There are still questions with regard to the appointment.|Im Vergleich zu,Im Gegensatz zu,Aufgrund von
im Gegensatz zu|Dat|E|in contrast to|B2|[Im Gegensatz zu] {ihrem} Bruder ist sie sehr ordentlich.|In contrast to her brother she's very tidy.|In Bezug auf,Auf Grundlage,Anhand von
im Laufe|Gen|Z|in the course of|B2|[Im Laufe] {des} Tages wird es wärmer.|It will get warmer in the course of the day.|Im Falle,Zum Zweck,In Bezug
im Namen|Gen|S|on behalf of|B2|[Im Namen] {der} Firma danke ich Ihnen.|I thank you on behalf of the company.|Im Laufe,Im Falle,Im Zuge
im Falle|Gen|S|in case of|B2|[Im Falle/Im Fall] {eines} Brandes benutzen Sie bitte die Treppe.|In case of fire please use the stairs.|Im Namen,Im Laufe,Im Rahmen
im Rahmen|Gen|S|as part of|C1|[Im Rahmen] {eines} Projekts entstand ein neues Gebäude.|A new building was created as part of a project.|Im Falle,Zu Beginn,Im Namen
mit Ausnahme|Gen|E|with the exception of|C1|[Mit Ausnahme] {des} Montags haben wir täglich geöffnet.|We're open daily with the exception of Monday.|Im Namen,Im Zuge,Auf Kosten
auf Kosten|Gen|S|at the expense of|C1|Er lebt [auf Kosten] {seiner} Eltern.|He lives at his parents' expense.|im Namen,mit Ausnahme,im Laufe

# Adjektiv + Präposition|Viele Adjektive haben eine feste Präposition mit festem Kasus – hier zählt nicht Wo? oder Wohin?, man lernt sie zusammen.
zufrieden mit|Dat|F|satisfied with|A2|Ich bin zufrieden [mit] {meiner} Arbeit.|I'm satisfied with my work.|über,von,für
verheiratet mit|Dat|F|married to|A2|Sie ist [mit] {einem} Spanier verheiratet.|She's married to a Spaniard.|zu,an,von
freundlich zu|Dat|F|friendly to|A2|Der Verkäufer war sehr freundlich [zu] {mir}.|The sales assistant was very friendly to me.|für,an,mit
allergisch gegen|Akk|F|allergic to|A2|Ich bin allergisch [gegen/auf] Nüsse.|I'm allergic to nuts.|für,an,mit
stolz auf|Akk|F|proud of|B1|Sie ist stolz [auf] {ihren} Sohn.|She's proud of her son.|von,an,für
interessiert an|Dat|F|interested in|B1|Wir sind [an] {einer} Zusammenarbeit interessiert.|We're interested in working together.|für,über,in
verliebt in|Akk|F|in love with|B1|Er ist [in] {seine} Nachbarin verliebt.|He's in love with his neighbour.|mit,an,für
wütend auf|Akk|F|angry with|B1|Bist du immer noch wütend [auf] {mich}?|Are you still angry with me?|mit,an,für
bekannt für|Akk|F|known for|B1|Die Stadt ist bekannt [für] {ihren} Dom.|The city is known for its cathedral.|mit,von,auf
begeistert von|Dat|F|enthusiastic about|B1|Wir waren begeistert [von] {der} Aufführung.|We were enthusiastic about the performance.|über,auf,für
neugierig auf|Akk|F|curious about|B1|Ich bin neugierig [auf] {deine} Meinung.|I'm curious about your opinion.|für,an,von
schuld an|Dat|F|to blame for|B1|Er ist selbst schuld [an] {dem} Unfall.|He himself is to blame for the accident.|für,auf,von
abhängig von|Dat|F|dependent on|B2|Der Preis ist abhängig [von] {der} Größe.|The price depends on the size.|an,auf,aus
bereit zu|Dat|F|ready for, willing to|B2|Sie ist [zu] {einem} Kompromiss bereit.|She's willing to compromise.|für,auf,an
reich an|Dat|F|rich in|B2|Orangen sind reich [an] Vitamin C.|Oranges are rich in vitamin C.|mit,von,in

# Nomen + Präposition|Auch Nomen haben feste Präpositionen – oft dieselbe wie das Verb: antworten auf → die Antwort auf.
Angst vor|Dat|F|fear of|A2|Das Kind hat Angst [vor] {dem} Hund.|The child is afraid of the dog.|von,für,über
Lust auf|Akk|F|in the mood for|A2|Hast du Lust [auf] {einen} Kaffee?|Do you fancy a coffee?|für,an,zu
Antwort auf|Akk|F|answer to|A2|Das ist keine Antwort [auf] {meine} Frage.|That's not an answer to my question.|für,zu,an
Interesse an|Dat|F|interest in|B1|Sie hat großes Interesse [an] {der} Stelle.|She's very interested in the job.|für,in,auf|Mit für steht der Akkusativ: Interesse für die Kunst.
Grund für|Akk|F|reason for|B1|Was ist der Grund [für] {die} Verspätung?|What's the reason for the delay?|von,zu,um
Erfahrung mit|Dat|F|experience with|B1|Hast du Erfahrung [mit] Kindern?|Do you have experience with children?|von,an,über
Suche nach|Dat|F|search for|B1|Die Suche [nach] {einer} Wohnung dauert oft lange.|The search for a flat often takes a long time.|für,um,an
Einfluss auf|Akk|F|influence on|B2|Das Wetter hat Einfluss [auf] {die} Laune.|The weather has an influence on one's mood.|an,in,für
Teilnahme an|Dat|F|participation in|B2|Die Teilnahme [an] {der} Sitzung ist freiwillig.|Participation in the meeting is voluntary.|in,zu,von
Verständnis für|Akk|F|understanding for|B2|Er hat kein Verständnis [für] {meine} Situation.|He has no understanding for my situation.|von,zu,an
Recht auf|Akk|F|right to|B2|Jedes Kind hat ein Recht [auf] Bildung.|Every child has a right to education.|für,zu,an
Mangel an|Dat|F|lack of|C1|Es gibt einen Mangel [an] {qualifiziertem} Personal.|There's a lack of qualified staff.|mit,bei,zu
Abneigung gegen|Akk|F|aversion to|C1|Sie hat eine starke Abneigung [gegen] {große} Partys.|She has a strong aversion to big parties.|vor,für,an
`);
