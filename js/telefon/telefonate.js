// Telefonate. Format:
// # Titel|Niveau|Kategorie|Situation|Name A:m/w|Name B:m/w     (m/w = Stimme)
// A|Deutscher Satz mit [Schlüsselwörtern]|English
// ? Frage|richtige Antwort|falsch|falsch
// ! Notizfeld|richtige Notiz/Alternative – kein / innerhalb einer Notiz (zum Mitschreiben)
// Telefonnummern und andere Ziffernfolgen mit Leerzeichen schreiben (0 1 7 1), dann liest die Stimme jede Ziffer einzeln.
window.TEL_RAW = window.TEL_RAW || [];
TEL_RAW.push(`
# Einen Arzttermin machen|A1|Gesundheit|Herr Costa ist krank und ruft in der Arztpraxis an.|Praxis Dr. Lang:w|Herr Costa:m
A|Praxis Doktor Lang, guten Morgen.|Doctor Lang's surgery, good morning.
B|Guten Morgen, hier ist [Costa]. Ich brauche einen Termin.|Good morning, this is Costa. I need an appointment.
A|Was haben Sie denn?|What's the matter?
B|Ich habe [Husten] und Fieber.|I have a cough and a temperature.
A|Können Sie heute um [elf Uhr] kommen?|Can you come at eleven today?
B|Ja, das geht.|Yes, that works.
A|Waren Sie schon einmal bei uns?|Have you been here before?
B|Nein, ich bin zum [ersten] Mal da.|No, it's my first time.
A|Dann bringen Sie bitte Ihre [Versichertenkarte] mit.|Then please bring your health insurance card.
B|Ja, gern. Wie ist die Adresse?|Yes, of course. What's the address?
A|Gartenstraße [zwölf]. Bis später, Herr Costa.|12 Gartenstraße. See you later, Mr Costa.
B|Danke, bis später. Auf Wiederhören.|Thank you, see you later. Goodbye.
? Warum ruft Herr Costa an?|Er braucht einen Termin.|Er sucht eine Adresse.|Er möchte einen Termin absagen.
? Was hat er?|Husten und Fieber|Bauchschmerzen|Rückenschmerzen
? Was soll er mitbringen?|die Versichertenkarte|ein Rezept|seinen Pass
! Uhrzeit|11/11 Uhr/11:00/elf/elf Uhr
! Hausnummer|12/Gartenstraße 12/zwölf

# Verabredung mit einer Freundin|A1|Privat|Lena ruft ihre Freundin Mia an.|Mia:w|Lena:w
A|Hallo?|Hello?
B|Hallo Mia, hier ist Lena!|Hi Mia, it's Lena!
A|Hi Lena! Wie geht's?|Hi Lena! How are you?
B|Super, danke. Hast du am [Samstag] Zeit?|Great, thanks. Are you free on Saturday?
A|Am Samstag? Ja, aber erst am [Nachmittag].|On Saturday? Yes, but not until the afternoon.
B|Wollen wir ins [Schwimmbad] gehen?|Shall we go to the swimming pool?
A|Gute Idee! Wann treffen wir uns?|Good idea! When shall we meet?
B|Um [halb drei] an der Bushaltestelle?|At half past two at the bus stop?
A|Um drei ist besser. Ich esse noch bei meiner [Oma].|Three is better. I'm having lunch at my grandma's.
B|Okay, dann um [drei]. Bis Samstag!|OK, three then. See you on Saturday!
A|Bis dann, tschüss!|See you then, bye!
? Was wollen die Freundinnen machen?|Sie gehen schwimmen.|Sie gehen ins Kino.|Sie besuchen Oma.
? Wo treffen sie sich?|an der Bushaltestelle|im Schwimmbad|bei Mia
? Wann treffen sie sich?|um drei Uhr|um halb drei|um zwei Uhr
! Tag|Samstag/Sa/am Samstag
! Uhrzeit|15 Uhr/3 Uhr/3/15/drei/drei Uhr/15:00

# Einen Tisch reservieren|A1|Einkaufen & Essen|Frau Novak möchte im Restaurant essen.|Restaurant Adler:m|Frau Novak:w
A|Restaurant Adler, guten Tag.|Restaurant Adler, hello.
B|Guten Tag, ich möchte einen Tisch [reservieren].|Hello, I'd like to reserve a table.
A|Gern. Für wann?|Certainly. For when?
B|Für [Freitagabend], um neunzehn Uhr.|For Friday evening, at seven.
A|Und für wie viele Personen?|And for how many people?
B|Für [vier] Personen. Nein, Moment, für [fünf].|For four people. No, wait, for five.
A|Um neunzehn Uhr ist leider alles voll. Geht auch [zwanzig] Uhr?|Unfortunately we're full at seven. Would eight be OK?
B|Ja, zwanzig Uhr ist gut.|Yes, eight is fine.
A|Auf welchen [Namen], bitte?|In what name, please?
B|Novak. N, O, V, A, K.|Novak. N, O, V, A, K.
A|Danke, Frau Novak. Dann bis Freitag!|Thank you, Ms Novak. See you on Friday!
B|Vielen Dank, auf Wiederhören.|Thank you very much, goodbye.
? Für wie viele Personen ist der Tisch?|für fünf|für vier|für sechs
? Warum geht neunzehn Uhr nicht?|Das Restaurant ist voll.|Das Restaurant ist zu.|Der Koch ist krank.
? Was buchstabiert Frau Novak?|ihren Namen|ihre Straße|ihre E-Mail-Adresse
! Uhrzeit|20 Uhr/20/20:00/zwanzig Uhr/8 Uhr
! Personen|5/fünf

# Falsch verbunden|A1|Privat|Jemand hat die falsche Nummer gewählt.|Frau Seidel:w|Anrufer:m
A|Seidel?|Seidel speaking?
B|Guten Tag, ist da die [Pizzeria] Roma?|Hello, is that Pizzeria Roma?
A|Nein, hier ist Seidel. Sie haben sich [verwählt].|No, this is Seidel. You've got the wrong number.
B|Oh, Entschuldigung! Ist das nicht die [fünf fünf drei zwei]?|Oh, sorry! Isn't that five five three two?
A|Nein, hier ist die fünf fünf [zwei drei].|No, this is five five two three.
B|Ach so! Es tut mir [leid].|Oh, I see! I'm sorry.
A|Kein Problem. Guten Appetit!|No problem. Enjoy your meal!
B|Danke! Auf Wiederhören.|Thanks! Goodbye.
? Wen wollte der Mann anrufen?|eine Pizzeria|einen Freund|Frau Seidel
? Was ist passiert?|Er hat die falsche Nummer gewählt.|Das Telefon ist kaputt.|Die Pizzeria ist geschlossen.
! Nummer von Frau Seidel|5523/55 23

# Ein Paket ist nicht da|A2|Service & Hotline|Frau Yilmaz wartet auf ein Paket und ruft den Paketdienst an.|Paketdienst:m|Frau Yilmaz:w
A|Paketdienst Blitz, mein Name ist Jansen. Was kann ich für Sie tun?|Blitz parcel service, my name is Jansen. What can I do for you?
B|Guten Tag, mein Paket sollte [gestern] kommen, aber es ist nicht da.|Hello, my parcel was supposed to arrive yesterday, but it isn't here.
A|Das tut mir leid. Haben Sie die [Sendungsnummer]?|I'm sorry about that. Do you have the tracking number?
B|Ja, einen Moment. Das ist die 4 7 1 1, dann [0 8 5].|Yes, one moment. It's 4 7 1 1, then 0 8 5.
A|Danke. Ich sehe, der Fahrer war gestern um [vierzehn Uhr] bei Ihnen.|Thank you. I can see the driver was at your place at two o'clock yesterday.
B|Komisch, ich war den ganzen Tag [zu Hause].|Strange, I was at home all day.
A|Vielleicht hat die Klingel nicht funktioniert. Das Paket ist jetzt bei Ihrem [Nachbarn].|Maybe the bell didn't work. The parcel is now with your neighbour.
B|Bei welchem Nachbarn? Ich habe keinen [Zettel] bekommen.|Which neighbour? I didn't get a note.
A|Bei Herrn Krause, im [dritten] Stock.|With Mr Krause, on the third floor.
B|Ach so, dann gehe ich gleich mal hoch. Vielen Dank!|Oh I see, I'll go up right away then. Thank you very much!
A|Gern geschehen. Einen schönen Tag noch!|You're welcome. Have a nice day!
? Wo ist das Paket jetzt?|bei einem Nachbarn|bei der Post|beim Fahrer
? Was hat Frau Yilmaz nicht bekommen?|einen Zettel|eine E-Mail|eine Rechnung
? Wann war der Fahrer da?|gestern um 14 Uhr|heute um 14 Uhr|gestern um 4 Uhr
! Sendungsnummer|4711085/4711 085
! Nachbar|Krause/Herr Krause
! Stock|3/dritter/3. Stock/dritter Stock

# Sich krankmelden|A2|Arbeit|Herr Petrov kann heute nicht arbeiten und ruft seine Chefin an.|Frau Brandt:w|Herr Petrov:m
A|Firma Holz und Form, Brandt am Apparat.|Holz und Form, Brandt speaking.
B|Guten Morgen, Frau Brandt, hier ist Petrov. Ich muss mich leider [krankmelden].|Good morning, Ms Brandt, this is Petrov. I'm afraid I have to call in sick.
A|Oh, guten Morgen. Was ist denn los?|Oh, good morning. What's wrong?
B|Ich habe seit heute Nacht starke [Rückenschmerzen]. Ich kann kaum sitzen.|I've had bad back pain since last night. I can hardly sit.
A|Das klingt nicht gut. Gehen Sie zum [Arzt]?|That doesn't sound good. Are you going to the doctor?
B|Ja, ich habe um [Viertel nach zehn] einen Termin.|Yes, I have an appointment at quarter past ten.
A|Gut. Wissen Sie schon, wie lange Sie [ausfallen]?|Good. Do you know yet how long you'll be off?
B|Noch nicht. Ich rufe Sie nach dem Termin noch einmal [an].|Not yet. I'll call you again after the appointment.
A|In Ordnung. Und was ist mit dem Kunden um [zwölf]?|All right. And what about the customer at twelve?
B|Das kann bitte Herr [Wolf] übernehmen. Die Unterlagen liegen auf meinem Schreibtisch.|Could Mr Wolf take that, please? The documents are on my desk.
A|Gut, ich sage ihm Bescheid. Gute [Besserung]!|Good, I'll let him know. Get well soon!
B|Vielen Dank. Auf Wiederhören.|Thank you very much. Goodbye.
? Was hat Herr Petrov?|Rückenschmerzen|Fieber|Kopfschmerzen
? Wann ruft er wieder an?|nach dem Arzttermin|morgen früh|um zwölf Uhr
? Wer übernimmt den Kunden?|Herr Wolf|Frau Brandt|niemand
! Arzttermin (Uhrzeit)|10:15/10.15/Viertel nach zehn/10 Uhr 15/Viertel nach 10
! Wer übernimmt?|Wolf/Herr Wolf

# Beim Friseur|A2|Termine|Herr Keller möchte zum Friseur.|Salon Schick:w|Herr Keller:m
A|Salon Schick, Sie sprechen mit Nadine.|Salon Schick, this is Nadine.
B|Hallo, ich hätte gern einen Termin zum [Haareschneiden].|Hello, I'd like an appointment for a haircut.
A|Gern. Wann passt es Ihnen denn?|Certainly. When would suit you?
B|Am liebsten [morgen] nach der Arbeit, so gegen fünf.|Preferably tomorrow after work, around five.
A|Morgen sind wir leider komplett [ausgebucht]. Wie wäre es mit [Donnerstag]?|Tomorrow we're fully booked, I'm afraid. How about Thursday?
B|Donnerstag kann ich nur [vormittags].|On Thursday I can only do the morning.
A|Dann hätte ich noch [neun Uhr dreißig] frei.|Then I'd still have nine thirty free.
B|Ja, das passt. Was kostet das ungefähr?|Yes, that suits me. How much does it cost, roughly?
A|Waschen, schneiden, föhnen: [zweiunddreißig] Euro.|Wash, cut and blow-dry: thirty-two euros.
B|Prima. Mein Name ist Keller, mit Doppel-[L].|Great. My name is Keller, with a double L.
A|Alles klar, Herr Keller. Falls Sie nicht kommen können, sagen Sie bitte einen Tag vorher [ab].|All right, Mr Keller. If you can't come, please cancel a day in advance.
B|Mache ich. Bis Donnerstag!|I will. See you on Thursday!
? Warum geht es morgen nicht?|Es ist kein Termin mehr frei.|Der Salon ist geschlossen.|Herr Keller muss arbeiten.
? Was soll Herr Keller tun, wenn er nicht kommen kann?|einen Tag vorher absagen|eine E-Mail schreiben|trotzdem bezahlen
! Tag|Donnerstag/Do/am Donnerstag
! Uhrzeit|9:30/9.30/9 Uhr 30/halb zehn/neun Uhr dreißig
! Preis|32/32 Euro/32 €/zweiunddreißig Euro

# Nachricht auf der Mailbox: Kinderarzt|A2|Anrufbeantworter|Sie hören eine Nachricht auf Ihrem Anrufbeantworter.|Praxis Dr. Sommer:w|Mailbox:m
B|Sie haben [eine] neue Nachricht. Heute, acht Uhr zwölf.|You have one new message. Today, eight twelve.
A|Guten Morgen, Frau Meier, hier ist die Kinderarztpraxis Doktor Sommer.|Good morning, Ms Meier, this is Doctor Sommer's children's surgery.
A|Es geht um den Termin von Ihrem Sohn [Paul] am Mittwoch.|It's about your son Paul's appointment on Wednesday.
A|Frau Doktor Sommer ist leider [krank], deshalb müssen wir den Termin [verschieben].|Unfortunately Doctor Sommer is ill, so we have to postpone the appointment.
A|Wir können Ihnen [Montag], den [sechzehnten], um [acht Uhr zwanzig] anbieten.|We can offer you Monday the sixteenth at eight twenty.
A|Bitte rufen Sie uns kurz zurück, ob das für Sie [passt].|Please call us back briefly to say whether that suits you.
A|Sie erreichen uns täglich bis [zwölf] Uhr unter der 6 6 4, 2 1 [9].|You can reach us daily until twelve on 6 6 4, 2 1 9.
A|Vielen Dank und auf Wiederhören.|Thank you and goodbye.
B|Zum Wiederholen drücken Sie die [Eins], zum Löschen die [Drei].|To repeat, press one; to delete, press three.
? Warum ruft die Praxis an?|Der Termin muss verschoben werden.|Paul hat etwas vergessen.|Die Praxis zieht um.
? Was soll Frau Meier tun?|zurückrufen|am Mittwoch kommen|eine E-Mail schreiben
? Was passiert, wenn man die Drei drückt?|Die Nachricht wird gelöscht.|Die Nachricht wird wiederholt.|Man wird verbunden.
! Neuer Termin: Tag|Montag, 16./Montag 16/16./Montag/Montag, der 16./Mo 16.
! Uhrzeit|8:20/8.20/8 Uhr 20/acht Uhr zwanzig
! Telefonnummer|664219/664 219

# Kurs an der Volkshochschule|A2|Ämter & Schule|Frau Silva möchte einen Deutschkurs machen.|Volkshochschule:m|Frau Silva:w
A|Volkshochschule Neustadt, Anmeldung, Schulz, guten Tag.|Neustadt adult education centre, registration, Schulz, hello.
B|Guten Tag, ich interessiere mich für einen [Deutschkurs].|Hello, I'm interested in a German course.
A|Welches [Niveau] haben Sie denn?|What level are you?
B|Ich habe [A zwei] gemacht und möchte jetzt mit B eins anfangen.|I've done A2 and now I'd like to start B1.
A|Da beginnt der nächste Kurs am [dritten März]. Immer dienstags und [donnerstags].|The next course there starts on the third of March. Always Tuesdays and Thursdays.
B|Und um wie viel Uhr?|And at what time?
A|Von [achtzehn] bis zwanzig Uhr fünfzehn.|From six to a quarter past eight in the evening.
B|Wie viel kostet der Kurs?|How much does the course cost?
A|[Zweihundertvierzig] Euro. Das Buch müssen Sie extra kaufen.|Two hundred and forty euros. You have to buy the book separately.
B|Kann ich mich [telefonisch] anmelden?|Can I register by phone?
A|Nein, bitte online oder [persönlich] bei uns im Büro.|No, please do it online or in person at our office.
B|Gut, dann komme ich morgen vorbei. Danke für die [Auskunft]!|Good, then I'll come by tomorrow. Thanks for the information!
? Welchen Kurs möchte Frau Silva machen?|B1|A2|B2
? Wie kann man sich anmelden?|online oder persönlich|nur telefonisch|per Brief
? Was muss sie extra bezahlen?|das Buch|die Anmeldung|die Prüfung
! Kursbeginn|3. März/3.3./3.3/dritter März/3 März
! Tage|Dienstag und Donnerstag/Di und Do/Di, Do/dienstags und donnerstags/Dienstag, Donnerstag
! Preis|240/240 Euro/240 €

# Zug verpasst|A2|Reisen|Jonas ruft seinen Vater vom Bahnhof an.|Vater:m|Jonas:m
A|Hallo Jonas, seid ihr schon im Zug?|Hi Jonas, are you on the train already?
B|Nein, Papa, wir haben den Zug [verpasst]. Die U-Bahn hatte [Verspätung].|No, Dad, we missed the train. The underground was late.
A|Ach je. Wann fährt denn der [nächste]?|Oh dear. When does the next one leave?
B|In vierzig Minuten, um [sechzehn Uhr fünf]. Aber wir müssen in [Kassel] umsteigen.|In forty minutes, at five past four. But we have to change in Kassel.
A|Und wann kommt ihr dann an?|And when will you arrive then?
B|Um [neunzehn Uhr achtundvierzig]. Kannst du uns abholen?|At seven forty-eight. Can you pick us up?
A|Ja, klar. Ist eure [Fahrkarte] denn noch gültig?|Yes, of course. Is your ticket still valid?
B|Ja, ich habe am Schalter gefragt. Es war ja nicht unsere [Schuld].|Yes, I asked at the counter. It wasn't our fault, after all.
A|Gut. Schreib mir eine Nachricht, wenn ihr im Zug [sitzt].|Good. Send me a message when you're on the train.
B|Mache ich. Sag Mama bitte, dass es [später] wird.|I will. Please tell Mum it'll be later.
A|Ja, ich stelle euch das Essen warm. Bis nachher!|Yes, I'll keep your dinner warm. See you later!
? Warum haben sie den Zug verpasst?|Die U-Bahn war zu spät.|Sie haben verschlafen.|Der Zug ist ausgefallen.
? Wo müssen sie umsteigen?|in Kassel|in Köln|nirgends
? Was muss Jonas nicht tun?|eine neue Fahrkarte kaufen|umsteigen|eine Nachricht schreiben
! Abfahrt|16:05/16.05/16 Uhr 5/sechzehn Uhr fünf
! Ankunft|19:48/19.48/19 Uhr 48

# Taxi bestellen|A2|Reisen|Frau Albers braucht morgen früh ein Taxi.|Taxizentrale:m|Frau Albers:w
A|Taxizentrale, guten Abend.|Taxi dispatch, good evening.
B|Guten Abend, ich brauche [morgen früh] ein Taxi zum [Flughafen].|Good evening, I need a taxi to the airport tomorrow morning.
A|Um wie viel Uhr?|At what time?
B|Um [Viertel vor fünf], bitte.|At quarter to five, please.
A|Und wo sollen wir Sie [abholen]?|And where should we pick you up?
B|In der Lindenallee [siebenundachtzig].|At 87 Lindenallee.
A|Lindenallee achtundsiebzig?|78 Lindenallee?
B|Nein, [siebenundachtzig]. Acht, sieben.|No, eighty-seven. Eight, seven.
A|Ah, entschuldigen Sie. Wie viele Personen sind Sie?|Ah, I beg your pardon. How many people are you?
B|Zwei Erwachsene und ein Kind. Wir brauchen einen [Kindersitz].|Two adults and a child. We need a child seat.
A|Kein Problem. Haben Sie viel [Gepäck]?|No problem. Do you have a lot of luggage?
B|Drei große Koffer.|Three big suitcases.
A|Dann schicke ich Ihnen einen [Kombi]. Ihre Handynummer, bitte?|Then I'll send you an estate car. Your mobile number, please?
B|0 1 6 0, 9 8, 7 6, [5 4].|0 1 6 0, 9 8, 7 6, 5 4.
A|Danke. Das Taxi ist um Viertel vor fünf bei Ihnen. Gute Reise!|Thank you. The taxi will be with you at quarter to five. Have a good trip!
? Was hat der Mann falsch verstanden?|die Hausnummer|die Uhrzeit|den Namen
? Was braucht Frau Albers im Taxi?|einen Kindersitz|einen Rollstuhl|eine Quittung
! Uhrzeit|4:45/4.45/4 Uhr 45/Viertel vor fünf/Viertel vor 5
! Hausnummer|87/Lindenallee 87
! Handynummer|0160987654/0160 987654/0160 98 76 54
`);
TEL_RAW.push(`
# Anruf auf eine Wohnungsanzeige|B1|Wohnen|Herr Demir hat eine Anzeige gelesen und ruft die Vermieterin an.|Frau Lorenz:w|Herr Demir:m
A|Lorenz, guten Tag.|Lorenz, hello.
B|Guten Tag, mein Name ist Demir. Ich rufe [wegen] der Wohnung in der Anzeige an. Ist sie noch [frei]?|Hello, my name is Demir. I'm calling about the flat in the advert. Is it still available?
A|Ja, aber es gibt schon mehrere [Interessenten]. Für wie viele Personen suchen Sie denn?|Yes, but there are already several people interested. How many people are you looking for?
B|Für meine Frau und mich. Wir sind beide [berufstätig]. In der Anzeige steht sechshundertachtzig Euro. Ist das [warm] oder kalt?|For my wife and me. We both work. The advert says 680 euros. Is that with or without heating?
A|Das ist die Kaltmiete. Dazu kommen hundertfünfzig Euro [Nebenkosten], also achthundertdreißig warm.|That's the basic rent. There are 150 euros of additional costs on top, so 830 including heating.
B|Verstehe. Und wie hoch ist die [Kaution]?|I see. And how much is the deposit?
A|[Zwei] Monatsmieten kalt.|Two months' basic rent.
B|Gibt es einen [Aufzug]? Die Wohnung ist ja im vierten Stock.|Is there a lift? The flat is on the fourth floor, after all.
A|Leider nein. Dafür hat sie einen großen [Balkon].|Unfortunately not. But it does have a large balcony.
B|Das klingt gut. Wann könnten wir sie denn [besichtigen]?|That sounds good. When could we view it?
A|Am Samstag zwischen zehn und zwölf. Sagen wir [halb elf]?|On Saturday between ten and twelve. Shall we say half past ten?
B|Sehr gern. Sollen wir etwas mitbringen?|With pleasure. Should we bring anything?
A|Ja, die letzten drei [Gehaltsabrechnungen], bitte.|Yes, your last three payslips, please.
B|Machen wir. Vielen Dank, bis Samstag.|We'll do that. Thank you, see you on Saturday.
? Was bedeutet „kalt“ hier?|ohne Nebenkosten|ohne Heizung in der Wohnung|im Winter
? Was hat die Wohnung nicht?|einen Aufzug|einen Balkon|Nebenkosten
? Was sollen die Demirs mitbringen?|Gehaltsabrechnungen|die Kaution|ihre Pässe
! Warmmiete|830/830 Euro/830 €
! Kaution|zwei Monatsmieten/2 Monatsmieten/1360/1360 Euro/2 Kaltmieten
! Besichtigung: Uhrzeit|10:30/10.30/halb elf/10 Uhr 30

# Das Internet funktioniert nicht|B1|Service & Hotline|Frau Hoffmann ruft die Hotline ihres Internetanbieters an.|Hotline:m|Frau Hoffmann:w
A|Herzlich willkommen bei Netzplus. Zu Schulungszwecken kann dieses Gespräch [aufgezeichnet] werden. Mein Name ist Tim Baumann.|Welcome to Netzplus. This call may be recorded for training purposes. My name is Tim Baumann.
B|Hoffmann, guten Tag. Mein Internet geht seit [vorgestern] nicht mehr.|Hoffmann, hello. My internet hasn't worked since the day before yesterday.
A|Das tut mir leid. Nennen Sie mir bitte zuerst Ihre [Kundennummer].|I'm sorry about that. First, please give me your customer number.
B|Moment, die steht auf der Rechnung. 8 8 0, 3 1 [6].|One moment, it's on the bill. 8 8 0, 3 1 6.
A|Danke. Und zur Sicherheit noch Ihr [Geburtsdatum]?|Thank you. And your date of birth for security?
B|Der vierzehnte Juli [neunzehnhundertneunundsiebzig].|The fourteenth of July 1979.
A|Vielen Dank. Leuchtet an Ihrem Router ein [rotes] Licht?|Thank you very much. Is there a red light on your router?
B|Ja, es [blinkt] die ganze Zeit.|Yes, it's flashing all the time.
A|Haben Sie schon versucht, das Gerät neu zu [starten]?|Have you already tried restarting the device?
B|Schon [dreimal]! Das hat nichts gebracht.|Three times already! It didn't help.
A|Gut, dann schicke ich Ihnen einen [Techniker]. Geht es am Mittwoch zwischen acht und [dreizehn] Uhr?|Right, then I'll send you a technician. Would Wednesday between eight and one work?
B|So lange muss ich warten? Ich arbeite im [Homeoffice]!|I have to wait that long? I work from home!
A|Ich verstehe Ihren Ärger. Als Ausgleich schreiben wir Ihnen [zwanzig] Euro gut.|I understand your annoyance. As compensation we'll credit you twenty euros.
B|Na gut. Dann eben am Mittwoch.|Oh well. Wednesday it is, then.
? Seit wann geht das Internet nicht?|seit zwei Tagen|seit gestern|seit einer Woche
? Was hat Frau Hoffmann schon gemacht?|Sie hat den Router neu gestartet.|Sie hat den Router ausgetauscht.|Sie hat einen Techniker gerufen.
? Was bekommt sie als Ausgleich?|eine Gutschrift|einen neuen Router|einen Gratismonat
! Kundennummer|880316/880 316
! Techniker kommt am|Mittwoch/Mi/am Mittwoch
! Zeitraum|8 bis 13 Uhr/8-13/8–13 Uhr/8-13 Uhr/zwischen 8 und 13 Uhr/8 - 13 Uhr

# Automatische Ansage der Krankenkasse|B1|Anrufbeantworter|Sie rufen bei der Krankenkasse an und hören zuerst eine Ansage.|Ansage:w|Herr Nowak:m
A|Willkommen bei der Vita Krankenkasse. Damit wir Ihnen schnell helfen können, wählen Sie bitte aus [folgenden] Möglichkeiten.|Welcome to Vita health insurance. So that we can help you quickly, please choose from the following options.
A|Für Fragen zu Ihrer [Mitgliedschaft] drücken Sie die Eins.|For questions about your membership press one.
A|Für Krankengeld und [Krankmeldungen] drücken Sie die Zwei.|For sick pay and sick notes press two.
A|Wenn Sie eine neue [Karte] benötigen, drücken Sie die Drei.|If you need a new card, press three.
A|Für alle anderen [Anliegen] bleiben Sie bitte in der Leitung.|For all other enquiries please hold the line.
A|Zurzeit sind leider alle Mitarbeiter im [Gespräch]. Ihre voraussichtliche Wartezeit beträgt [sieben] Minuten.|All our staff are busy at the moment. Your estimated waiting time is seven minutes.
A|Möchten Sie [zurückgerufen] werden? Dann drücken Sie jetzt die Raute-Taste.|Would you like to be called back? Then press the hash key now.
A|Vielen Dank. Wir rufen Sie innerhalb der nächsten [zwei Stunden] zurück.|Thank you. We'll call you back within the next two hours.
A|Unsere Servicezeiten sind montags bis freitags von [sieben] bis [neunzehn] Uhr. Auf Wiederhören.|Our service hours are Monday to Friday from seven to seven. Goodbye.
? Sie haben Ihre Karte verloren. Was drücken Sie?|die Drei|die Eins|die Zwei
? Wie lange muss man ungefähr warten?|sieben Minuten|zwei Stunden|siebzehn Minuten
? Was passiert, wenn man die Raute-Taste drückt?|Man wird zurückgerufen.|Das Gespräch endet ohne Hilfe.|Man hört die Ansage noch einmal.
! Servicezeiten|7 bis 19 Uhr/7-19/7–19 Uhr/7-19 Uhr/Mo-Fr 7-19 Uhr/7 - 19 Uhr
! Taste für Krankmeldungen|2/zwei/die Zwei

# Einladung zum Vorstellungsgespräch|B1|Arbeit|Frau Popescu hat sich beworben. Die Personalabteilung ruft sie an.|Frau Popescu:w|Herr Franke:m
A|Popescu?|Popescu speaking?
B|Guten Tag, Frau Popescu, Franke hier, von der Firma Medico. Sie haben sich bei uns als Buchhalterin [beworben].|Hello, Ms Popescu, this is Franke from Medico. You applied to us as an accountant.
A|Ja, genau. Guten Tag, Herr Franke.|Yes, that's right. Hello, Mr Franke.
B|Ihre [Unterlagen] haben uns sehr gut gefallen. Wir würden Sie gern persönlich [kennenlernen].|We were very impressed by your documents. We'd like to meet you in person.
A|Das freut mich sehr!|I'm very pleased to hear that!
B|Hätten Sie nächste Woche Zeit? Vielleicht am Dienstag, den [achtundzwanzigsten], um [vierzehn Uhr]?|Would you have time next week? Perhaps on Tuesday the twenty-eighth at two?
A|Dienstagnachmittag ist schwierig, da [arbeite] ich noch. Ginge es auch am Vormittag?|Tuesday afternoon is difficult, I'm still working then. Would the morning be possible too?
B|Moment … ja, um [zehn Uhr] wäre auch möglich.|One moment … yes, ten o'clock would be possible too.
A|Perfekt. Wo genau muss ich hin?|Perfect. Where exactly do I have to go?
B|In die Hafenstraße fünf. Melden Sie sich bitte unten am [Empfang].|To 5 Hafenstraße. Please report to reception downstairs.
A|Soll ich noch etwas [vorbereiten]?|Should I prepare anything?
B|Bringen Sie bitte Ihre Zeugnisse im [Original] mit. Das Gespräch dauert etwa eine [Dreiviertelstunde].|Please bring your original certificates. The interview will take about three quarters of an hour.
A|Alles klar. Vielen Dank für die Einladung, bis Dienstag!|All right. Thank you for the invitation, see you on Tuesday!
? Warum passt der Nachmittag nicht?|Frau Popescu muss arbeiten.|Herr Franke hat keine Zeit.|Das Büro ist geschlossen.
? Was soll sie mitbringen?|ihre Zeugnisse im Original|einen Lebenslauf|ein Foto
? Wie lange dauert das Gespräch?|45 Minuten|eine Stunde|eine Viertelstunde
! Datum|28./28/Dienstag, 28./Dienstag 28./Dienstag, der 28.
! Uhrzeit|10/10 Uhr/10:00/zehn Uhr
! Adresse|Hafenstraße 5/Hafenstr. 5

# Termin beim Bürgeramt|B1|Ämter & Schule|Herr Rossi ist umgezogen und muss sich anmelden.|Bürgeramt:w|Herr Rossi:m
A|Bürgeramt Mitte, Vogel, guten Tag.|Mitte citizens' office, Vogel, hello.
B|Guten Tag, Rossi mein Name. Ich bin umgezogen und muss mich [ummelden]. Online finde ich keinen freien Termin.|Hello, my name's Rossi. I've moved and need to change my registration. I can't find a free appointment online.
A|Seit wann wohnen Sie denn in der neuen [Wohnung]?|How long have you been living in the new flat?
B|Seit dem [ersten] dieses Monats. Ich habe gehört, man hat nur [zwei Wochen] Zeit.|Since the first of this month. I heard you only have two weeks.
A|Das stimmt, aber wenn Sie den Termin rechtzeitig [vereinbaren], ist das kein Problem. Ich kann Ihnen den [neunzehnten] um acht Uhr fünfzehn geben.|That's right, but if you arrange the appointment in time, it's not a problem. I can give you the nineteenth at eight fifteen.
B|Ja, den nehme ich. Welche [Dokumente] brauche ich?|Yes, I'll take it. What documents do I need?
A|Ihren Ausweis oder Reisepass und die [Bestätigung] vom Vermieter. Ganz wichtig, ohne die geht es nicht.|Your ID card or passport and the confirmation from your landlord. Very important, it won't work without it.
B|Den Mietvertrag auch?|The tenancy agreement too?
A|Nein, der Mietvertrag [reicht] nicht, Sie brauchen das extra Formular. Das können Sie [herunterladen].|No, the tenancy agreement isn't enough, you need the separate form. You can download it.
B|Und kostet das etwas?|And does it cost anything?
A|Nein, das ist [kostenlos]. Ihre Terminnummer ist die B [zweihundertvier].|No, it's free. Your appointment number is B two hundred and four.
B|B zweihundertvier, notiert. Vielen Dank für Ihre Hilfe!|B two hundred and four, noted. Thank you very much for your help!
? Warum ruft Herr Rossi an?|Er braucht einen Termin zum Ummelden.|Er sucht eine neue Wohnung.|Er hat seinen Ausweis verloren.
? Was reicht nicht aus?|der Mietvertrag|der Reisepass|das Formular vom Vermieter
? Was kostet die Ummeldung?|nichts|20 Euro|204 Euro
! Termin: Tag|19./19/am 19.
! Uhrzeit|8:15/8.15/8 Uhr 15/acht Uhr fünfzehn/Viertel nach acht
! Terminnummer|B204/B 204

# Die Heizung ist kaputt|B1|Wohnen|Frau Kaya ruft die Hausverwaltung an, weil ihre Heizung nicht funktioniert.|Hausverwaltung:m|Frau Kaya:w
A|Hausverwaltung Reuter, guten Tag.|Reuter property management, hello.
B|Guten Tag, Kaya, Bergstraße neun, [zweiter] Stock links. Meine Heizung wird nicht mehr [warm].|Hello, Kaya, 9 Bergstraße, second floor left. My heating no longer gets warm.
A|Seit wann denn?|Since when?
B|Seit Sonntagabend. In der Wohnung sind nur noch [fünfzehn] Grad, und ich habe ein [Baby]!|Since Sunday evening. It's only fifteen degrees in the flat, and I have a baby!
A|Oh, das ist natürlich dringend. Sind [alle] Heizkörper kalt oder nur einer?|Oh, that's urgent, of course. Are all the radiators cold or just one?
B|Alle. Aber warmes [Wasser] habe ich noch.|All of them. But I still have hot water.
A|Haben die [Nachbarn] das gleiche Problem?|Do the neighbours have the same problem?
B|Nein, ich habe schon [nachgefragt]. Bei denen ist alles in Ordnung.|No, I've already asked. Everything's fine at theirs.
A|Gut, dann rufe ich sofort den [Heizungsbauer] an. Sind Sie heute Nachmittag zu Hause?|Right, then I'll call the heating engineer immediately. Will you be at home this afternoon?
B|Ab [fünfzehn] Uhr, vorher bin ich beim Kinderarzt.|From three; before that I'm at the paediatrician's.
A|Der Monteur ruft Sie eine halbe Stunde [vorher] an. Unter welcher Nummer sind Sie [erreichbar]?|The fitter will call you half an hour beforehand. What number can you be reached on?
B|Am besten auf dem Handy: 0 1 5 2, 3 3 4, [4 0].|Best on my mobile: 0 1 5 2, 3 3 4, 4 0.
A|Alles klar. Und falls es heute nicht klappt, bringen wir Ihnen einen [Heizlüfter].|All right. And if it doesn't work out today, we'll bring you a fan heater.
B|Vielen Dank, das ist sehr nett.|Thank you very much, that's very kind.
? Warum ist es so dringend?|Frau Kaya hat ein Baby.|Sie hat kein warmes Wasser.|Das ganze Haus ist kalt.
? Wann ist Frau Kaya zu Hause?|ab 15 Uhr|den ganzen Tag|bis 15 Uhr
? Was bekommt sie, wenn der Monteur nicht kommt?|einen Heizlüfter|eine Mietminderung|ein Hotelzimmer
! Adresse|Bergstraße 9/Bergstr. 9
! Temperatur|15/15 Grad/15°/15 °C
! Handynummer|015233440/0152 33440/0152 334 40

# Online bestellte Schuhe reklamieren|B1|Einkaufen & Essen|Herr Lindner hat die falschen Schuhe bekommen.|Kundenservice:w|Herr Lindner:m
A|Schuhwelt Kundenservice, Sie sprechen mit Frau Engel.|Schuhwelt customer service, this is Ms Engel.
B|Lindner, guten Tag. Ich habe bei Ihnen Schuhe bestellt, aber Sie haben mir die falsche [Größe] geschickt.|Lindner, hello. I ordered shoes from you, but you sent me the wrong size.
A|Oh, das tut mir leid. Wie lautet denn Ihre [Bestellnummer]?|Oh, I'm sorry. What's your order number?
B|S W, 5 0 2, [7 7].|S W, 5 0 2, 7 7.
A|Ich sehe es. Sie hatten Größe [dreiundvierzig] bestellt, richtig?|I can see it. You ordered size forty-three, right?
B|Genau, und gekommen ist [vierunddreißig]. Das sind ja Kinderschuhe!|Exactly, and what came was thirty-four. Those are children's shoes!
A|Da wurden wohl die Zahlen [vertauscht]. Möchten Sie einen [Umtausch] oder Ihr Geld zurück?|The numbers were probably mixed up. Would you like an exchange or your money back?
B|Lieber einen Umtausch, wenn die Schuhe noch [lieferbar] sind.|I'd rather have an exchange, if the shoes are still available.
A|In Schwarz leider nicht mehr, aber in [Dunkelbraun] schon.|Not in black any more, I'm afraid, but in dark brown they are.
B|Hm, dann hätte ich doch lieber das [Geld] zurück.|Hm, then I'd rather have the money back after all.
A|Kein Problem. Ich schicke Ihnen ein [Rücksendeetikett] per E-Mail. Das Porto [übernehmen] wir natürlich.|No problem. I'll email you a return label. We'll cover the postage, of course.
B|Und wie lange dauert die Erstattung?|And how long does the refund take?
A|Etwa fünf bis [sieben] Werktage, nachdem die Ware bei uns [eingegangen] ist.|About five to seven working days after we've received the goods.
? Was war das Problem?|Die Größe war falsch.|Die Farbe war falsch.|Die Schuhe waren kaputt.
? Wofür entscheidet sich Herr Lindner?|Er will sein Geld zurück.|Er nimmt braune Schuhe.|Er behält die Schuhe.
? Wer bezahlt das Porto?|die Firma|Herr Lindner|beide zusammen
! Bestellnummer|SW50277/SW 50277/SW 502 77
! Bestellte Größe|43/dreiundvierzig
! Dauer der Erstattung|5 bis 7 Werktage/5-7 Werktage/5-7/5–7 Werktage/5-7 Tage/5 bis 7 Tage

# Anruf aus der Schule|B1|Ämter & Schule|Die Schule ruft die Mutter von Emil an.|Frau Arslan:w|Sekretariat:w
A|Arslan?|Arslan speaking?
B|Guten Tag, Frau Arslan, hier ist das Sekretariat der Goethe-Schule. Bitte [erschrecken] Sie nicht, es ist nichts Schlimmes.|Hello, Ms Arslan, this is the Goethe School office. Please don't be alarmed, it's nothing serious.
A|Ist etwas mit Emil?|Is something wrong with Emil?
B|Er ist in der Pause [hingefallen] und hat sich am [Knie] verletzt.|He fell over during break and hurt his knee.
A|Oh nein! Ist es schlimm?|Oh no! Is it bad?
B|Es [blutet] nicht mehr, aber es ist ziemlich [geschwollen]. Es wäre gut, wenn Sie ihn [abholen] könnten.|It's no longer bleeding, but it's quite swollen. It would be good if you could pick him up.
A|Ich bin noch bei der Arbeit. Ich kann in etwa [vierzig] Minuten da sein.|I'm still at work. I can be there in about forty minutes.
B|Das reicht völlig. Er sitzt hier bei uns und [kühlt] das Knie.|That's perfectly fine. He's sitting here with us, cooling his knee.
A|Sollte ich mit ihm zum Arzt gehen?|Should I take him to the doctor?
B|Zur [Sicherheit] ja. Und sagen Sie dort bitte, dass es ein [Schulunfall] war, wegen der Versicherung.|To be on the safe side, yes. And please tell them it was an accident at school, because of the insurance.
A|In Ordnung. In welchem [Raum] finde ich Sie?|All right. Which room will I find you in?
B|Im Erdgeschoss, Zimmer [null sieben], gleich neben dem Eingang.|On the ground floor, room zero seven, right next to the entrance.
A|Danke, ich fahre sofort los. Sagen Sie Emil, dass ich [unterwegs] bin.|Thank you, I'm setting off right away. Tell Emil I'm on my way.
? Was ist Emil passiert?|Er ist gefallen.|Er hat Fieber.|Er hat sich gestritten.
? Was soll die Mutter beim Arzt sagen?|dass es ein Schulunfall war|dass Emil Schmerzen hatte|dass sie keine Versicherung hat
? Wo findet sie das Sekretariat?|im Erdgeschoss|im ersten Stock|neben der Turnhalle
! Verletzung|Knie/am Knie/Knie geschwollen/Knie verletzt
! Zimmer|07/7/Zimmer 07/Zimmer 7
! Ankunft in (Minuten)|40/40 Minuten/vierzig

# Nachricht auf der Mailbox: Autowerkstatt|B1|Anrufbeantworter|Die Werkstatt hat Ihr Auto geprüft und hinterlässt eine Nachricht.|Werkstatt Huber:m|Mailbox:w
B|Nachricht von heute, [elf Uhr siebenunddreißig].|Message from today, eleven thirty-seven.
A|Ja, Grüß Gott, Huber hier von der Autowerkstatt. Es geht um Ihren [Wagen].|Yes, hello, this is Huber from the garage. It's about your car.
A|Also, die Inspektion ist [fertig], aber wir haben noch etwas gefunden.|So, the service is done, but we've found something else.
A|Die vorderen [Bremsen] sind ziemlich abgenutzt. Die müssten wir [austauschen].|The front brakes are rather worn. We'd need to replace them.
A|Das würde [zusätzlich] zweihundertachtzig Euro kosten, inklusive Einbau.|That would cost an additional two hundred and eighty euros, including fitting.
A|Wenn Sie das möchten, ist das Auto erst [morgen] Nachmittag fertig, sonst können Sie es heute bis [achtzehn] Uhr abholen.|If you want that, the car won't be ready until tomorrow afternoon; otherwise you can pick it up by six today.
A|Ich würde Ihnen aber [dringend] dazu raten, mit den Bremsen ist nicht zu spaßen.|But I'd strongly advise it, brakes are no joke.
A|Rufen Sie mich bitte bis [fünfzehn] Uhr zurück, damit ich die Teile noch [bestellen] kann. Servus!|Please call me back by three so I can still order the parts. Bye!
? Was muss ausgetauscht werden?|die Bremsen|die Reifen|der Motor
? Wann ist das Auto fertig, wenn alles gemacht wird?|morgen Nachmittag|heute um 18 Uhr|heute um 15 Uhr
? Was rät der Mechaniker?|die Bremsen zu wechseln|ein neues Auto zu kaufen|bis zum Sommer zu warten
! Zusatzkosten|280/280 Euro/280 €
! Zurückrufen bis|15 Uhr/15/15:00/fünfzehn Uhr/3 Uhr
`);
TEL_RAW.push(`
# Schaden bei der Versicherung melden|B2|Service & Hotline|Frau Winter hat einen Wasserschaden in der Küche.|Versicherung:m|Frau Winter:w
A|Nord-Versicherung, Schadensabteilung, Kessler, guten Tag.|Nord Insurance, claims department, Kessler, hello.
B|Guten Tag, Winter mein Name. Ich möchte einen [Wasserschaden] melden.|Hello, my name's Winter. I'd like to report water damage.
A|Schildern Sie mir bitte kurz, was [passiert] ist.|Please briefly describe what happened.
B|Gestern Abend ist der Schlauch meiner Spülmaschine [geplatzt], während ich einkaufen war. Als ich zurückkam, stand die ganze Küche unter Wasser.|Yesterday evening the hose of my dishwasher burst while I was out shopping. When I came back, the whole kitchen was under water.
A|Haben Sie das Wasser sofort [abgestellt]?|Did you turn the water off immediately?
B|Ja, natürlich. Aber das Parkett hat sich schon [verzogen], und bei meinem Nachbarn [tropft] es von der Decke.|Yes, of course. But the parquet has already warped, and water is dripping from my neighbour's ceiling.
A|Dann sind zwei Versicherungen [betroffen]: Ihre Hausratversicherung und die [Haftpflicht] für den Schaden beim Nachbarn. Haben Sie beide bei uns?|Then two policies are affected: your contents insurance and the liability insurance for the neighbour's damage. Do you have both with us?
B|Ich glaube schon. Die [Vertragsnummer] lautet H R, 7 0 4, 1 [9].|I think so. The policy number is H R, 7 0 4, 1 9.
A|Richtig, beides ist vorhanden. Allerdings haben Sie eine [Selbstbeteiligung] von hundertfünfzig Euro.|Correct, you have both. However, you have an excess of one hundred and fifty euros.
B|Das ist in Ordnung. Wie geht es jetzt weiter?|That's fine. What happens next?
A|Machen Sie bitte Fotos von allen Schäden und werfen Sie nichts [weg]. Ein [Gutachter] wird sich binnen drei Tagen bei Ihnen melden.|Please take photos of all the damage and don't throw anything away. An assessor will contact you within three days.
B|Darf ich schon mit dem [Trocknen] anfangen?|May I already start drying things out?
A|Ja, dazu sind Sie sogar [verpflichtet]. Heben Sie bitte alle Belege auf.|Yes, in fact you're obliged to. Please keep all the receipts.
B|Gut. Könnten Sie mir das bitte noch [schriftlich] bestätigen?|Good. Could you please confirm that in writing?
A|Selbstverständlich, die E-Mail geht heute noch raus.|Of course, the email will go out today.
? Was war die Ursache des Schadens?|ein geplatzter Schlauch|ein offenes Fenster|ein Rohrbruch beim Nachbarn
? Was soll Frau Winter nicht tun?|kaputte Dinge wegwerfen|Fotos machen|die Wohnung trocknen
? Warum braucht sie auch die Haftpflicht?|Die Wohnung des Nachbarn ist beschädigt.|Die Spülmaschine ist alt.|Sie hat das Wasser nicht abgestellt.
! Vertragsnummer|HR70419/HR 70419/HR 704 19
! Selbstbeteiligung|150/150 Euro/150 €
! Gutachter meldet sich binnen|3 Tagen/drei Tagen/3 Tage/3

# Liefertermin mit einem Kunden verhandeln|B2|Arbeit|Die Lieferung kommt später. Frau Stein ruft einen wichtigen Kunden an.|Herr Ahrens:m|Frau Stein:w
A|Ahrens, Einkauf.|Ahrens, purchasing.
B|Guten Tag, Herr Ahrens, Stein von der Firma Bürotec. Ich melde mich [bezüglich] Ihrer Bestellung vom elften.|Hello, Mr Ahrens, Stein from Bürotec. I'm calling regarding your order of the eleventh.
A|Ah, die achtzig [Schreibtische]. Die kommen doch am Freitag, oder?|Ah, the eighty desks. They're coming on Friday, aren't they?
B|Genau darum geht es leider. Unser Lieferant hat [Engpässe], deshalb verzögert sich die Lieferung um etwa [zehn Tage].|That's exactly what it's about, I'm afraid. Our supplier has shortages, so the delivery is delayed by about ten days.
A|Das ist jetzt aber sehr [ärgerlich]. Am Montag ziehen sechzig Mitarbeiter ins neue Büro [ein]!|That's really very annoying. Sixty employees are moving into the new office on Monday!
B|Das ist mir bewusst, und ich möchte mich dafür [entschuldigen]. Ich hätte einen [Vorschlag]: Wir liefern am Freitag fünfzig Stück, den Rest in der Woche darauf.|I'm aware of that and I'd like to apologise. I have a suggestion: we deliver fifty on Friday and the rest the following week.
A|Fünfzig reichen nicht. Was ist mit den übrigen [zehn] Leuten?|Fifty isn't enough. What about the remaining ten people?
B|Für die könnten wir Ihnen [leihweise] Tische aus unserer Ausstellung zur Verfügung stellen, natürlich [kostenlos].|For them we could lend you desks from our showroom, free of charge of course.
A|Hm, das wäre eine Lösung. Und wie sieht es mit einem [Preisnachlass] aus?|Hm, that would be a solution. And how about a discount?
B|Ich kann Ihnen [fünf] Prozent auf die Teillieferung anbieten.|I can offer you five per cent on the partial delivery.
A|Machen Sie [acht] daraus, dann sind wir im Geschäft.|Make it eight and we have a deal.
B|Da muss ich kurz Rücksprache halten, aber ich denke, das lässt sich [einrichten].|I'll have to check briefly, but I think that can be arranged.
A|Gut. Schicken Sie mir das bitte bis [heute Abend] schriftlich.|Good. Please send me that in writing by this evening.
? Warum verspätet sich die Lieferung?|Der Lieferant hat Engpässe.|Der Lkw ist kaputt.|Herr Ahrens hat zu spät bestellt.
? Wie wird das Problem für die zehn Leute gelöst?|Sie bekommen geliehene Tische.|Sie arbeiten von zu Hause.|Sie ziehen später ein.
? Was möchte Herr Ahrens zusätzlich?|einen Rabatt|mehr Tische|einen neuen Lieferanten
! Stückzahl am Freitag|50/fünfzig
! Verzögerung|10 Tage/zehn Tage/10/ca. 10 Tage
! Geforderter Rabatt|8 %/8%/8/8 Prozent/acht Prozent

# Einen Vertrag kündigen|B2|Service & Hotline|Herr Moser will seinen Fitnessvertrag kündigen, aber man möchte ihn behalten.|Fitnessstudio:w|Herr Moser:m
A|Fit und Fun, Mitgliederservice, hallo!|Fit and Fun, member services, hello!
B|Guten Tag, Moser. Ich habe vor drei Wochen meine [Kündigung] geschickt und noch keine [Bestätigung] bekommen.|Hello, Moser. I sent my cancellation three weeks ago and still haven't received any confirmation.
A|Einen Augenblick … Ja, die liegt uns vor. Darf ich fragen, [warum] Sie uns verlassen möchten?|One moment … Yes, we have it. May I ask why you want to leave us?
B|Ich ziehe um, und in der neuen Stadt haben Sie keine [Filiale].|I'm moving, and you don't have a branch in the new town.
A|Das ist schade. Wir könnten Ihren Vertrag aber auch [ruhen] lassen, dann zahlen Sie nur fünf Euro im Monat.|That's a pity. But we could also put your contract on hold, then you'd only pay five euros a month.
B|Nein danke, das kommt für mich nicht in [Frage].|No thank you, that's out of the question for me.
A|Verstehe. Laut Vertrag beträgt die Kündigungsfrist allerdings [drei Monate], Ihr Vertrag endet also am [einunddreißigsten Oktober].|I see. According to the contract, however, the notice period is three months, so your contract ends on the thirty-first of October.
B|Moment, bei einem Umzug gibt es doch ein [Sonderkündigungsrecht]!|Wait, but there's a special right of termination if you move!
A|Das gilt bei uns leider nicht [automatisch]. Sie können aber die Meldebescheinigung einreichen, dann [prüfen] wir das.|Unfortunately that doesn't apply automatically with us. But you can submit your registration certificate and we'll check.
B|Gut, die schicke ich Ihnen. Und ich bestehe auf einer [schriftlichen] Bestätigung.|Fine, I'll send it to you. And I insist on written confirmation.
A|Die bekommen Sie in den nächsten Tagen per Post. Kann ich [sonst] noch etwas für Sie tun?|You'll receive it by post in the next few days. Is there anything else I can do for you?
B|Nein, das war alles. Auf Wiederhören.|No, that was all. Goodbye.
? Warum kündigt Herr Moser?|Er zieht um.|Es ist ihm zu teuer.|Er ist krank.
? Welches Angebot lehnt er ab?|den Vertrag ruhen zu lassen|einen Monat gratis|eine andere Filiale
? Was soll er einreichen?|die Meldebescheinigung|ein ärztliches Attest|den Mietvertrag
! Kündigungsfrist|3 Monate/drei Monate
! Vertragsende|31. Oktober/31.10./31.10/31 Oktober

# Rückruf vom Arzt: Laborergebnisse|B2|Gesundheit|Frau Dr. Wendt bespricht die Blutwerte mit Herrn Jung.|Herr Jung:m|Dr. Wendt:w
A|Jung?|Jung speaking?
B|Guten Tag, Herr Jung, Wendt hier. Ihre [Blutwerte] sind da. Haben Sie kurz Zeit?|Hello, Mr Jung, Wendt here. Your blood results are in. Do you have a moment?
A|Ja, natürlich. Ist etwas nicht in [Ordnung]?|Yes, of course. Is something wrong?
B|Im Großen und Ganzen sieht es gut aus. Nur Ihr [Cholesterin] ist leicht [erhöht], und Ihnen fehlt Vitamin [D].|On the whole it looks good. Only your cholesterol is slightly raised, and you lack vitamin D.
A|Deshalb bin ich also ständig so [müde]?|So that's why I'm constantly so tired?
B|Das kann durchaus damit [zusammenhängen]. Ich verschreibe Ihnen ein Präparat. Davon nehmen Sie bitte [einmal] pro Woche eine Kapsel, am besten zum Essen.|It may well be connected. I'll prescribe you a supplement. Please take one capsule once a week, ideally with food.
A|Einmal pro Woche, nicht täglich?|Once a week, not daily?
B|Richtig, die sind hoch [dosiert]. Wegen des Cholesterins möchte ich es erst einmal ohne [Medikamente] versuchen: weniger Fett, mehr Bewegung.|That's right, they're high-dose. As for the cholesterol, I'd like to try without medication first: less fat, more exercise.
A|Verstanden. Und wann muss ich wieder zur [Kontrolle]?|Understood. And when do I need to come back for a check-up?
B|In [drei Monaten]. Kommen Sie dann bitte [nüchtern], also ohne Frühstück.|In three months. Please come on an empty stomach then, that is, without breakfast.
A|Muss ich das Rezept [abholen]?|Do I have to collect the prescription?
B|Nein, das ist ein E-Rezept. Sie gehen einfach mit Ihrer [Karte] in die Apotheke.|No, it's an e-prescription. You simply go to the pharmacy with your card.
A|Prima, vielen Dank für den Anruf, Frau Doktor.|Great, thank you for calling, Doctor.
? Was fehlt Herrn Jung?|Vitamin D|Eisen|Cholesterin
? Wie soll er das Cholesterin senken?|mit weniger Fett und mehr Bewegung|mit Tabletten|mit einer Kapsel pro Woche
? Was bedeutet „nüchtern“ hier?|ohne etwas gegessen zu haben|ohne Medikamente|ohne Begleitung
! Kapsel nehmen|1x pro Woche/einmal pro Woche/1 x pro Woche/1 pro Woche/einmal in der Woche
! Nächste Kontrolle|in 3 Monaten/3 Monate/in drei Monaten/drei Monate

# Verdächtiger Anruf von der „Bank“|B2|Service & Hotline|Vorsicht, Betrug! Frau Scholz bekommt einen merkwürdigen Anruf.|Frau Scholz:w|Anrufer:m
A|Scholz, guten Tag.|Scholz, hello.
B|Guten Tag, hier ist die Sicherheitsabteilung Ihrer Bank. Auf Ihrem Konto gab es eine [verdächtige] Überweisung.|Hello, this is the security department of your bank. There has been a suspicious transfer on your account.
A|Wie bitte? Was für eine Überweisung?|Pardon? What kind of transfer?
B|Über [neunhundertachtzig] Euro ins Ausland. Wir müssen das [sofort] stoppen. Dafür brauche ich Ihre PIN und eine [TAN].|Nine hundred and eighty euros abroad. We have to stop it at once. For that I need your PIN and a TAN.
A|Moment mal. Meine Bank hat mir [ausdrücklich] gesagt, dass sie niemals am Telefon danach fragt.|Wait a minute. My bank told me explicitly that they never ask for that on the phone.
B|Das ist ein [Notfall], Frau Scholz. Wenn Sie jetzt nicht [handeln], ist Ihr Geld weg!|This is an emergency, Ms Scholz. If you don't act now, your money will be gone!
A|Wie war noch mal Ihr [Name]? Und aus welcher Filiale rufen Sie an?|What was your name again? And which branch are you calling from?
B|Das tut jetzt nichts zur [Sache]. Wir verlieren wertvolle Zeit!|That's irrelevant now. We're losing valuable time!
A|Wissen Sie was? Ich [lege] jetzt auf und rufe meine Bank selbst an.|You know what? I'm hanging up now and calling my bank myself.
B|Das würde ich Ihnen nicht [raten] …|I wouldn't advise that …
A|Und danach die [Polizei]. Auf Wiederhören!|And then the police. Goodbye!
? Was will der Anrufer haben?|die PIN und eine TAN|die Adresse|ein neues Konto
? Woran merkt Frau Scholz, dass etwas nicht stimmt?|Banken fragen nie am Telefon nach der PIN.|Sie hat gar kein Konto.|Der Mann spricht Englisch.
? Was macht sie am Ende?|Sie legt auf.|Sie nennt die TAN.|Sie geht zur Filiale.
! Angebliche Summe|980/980 Euro/980 €

# Telefonkonferenz verschieben|B2|Arbeit|Zwei Kollegen stimmen sich kurzfristig ab.|Markus:m|Sandra:w
A|Markus Thiel?|Markus Thiel speaking?
B|Hi Markus, Sandra hier. Du, es geht um die [Besprechung] um zwei. Hast du kurz eine Minute?|Hi Markus, Sandra here. Listen, it's about the meeting at two. Do you have a minute?
A|Klar, schieß los.|Sure, fire away.
B|Der Kunde hat gerade [abgesagt]. Er steckt am Flughafen fest und will es auf [morgen] verlegen.|The client has just cancelled. He's stuck at the airport and wants to move it to tomorrow.
A|Morgen? Da bin ich den ganzen Vormittag [unterwegs]. Vor [halb zwei] wird das nichts.|Tomorrow? I'm out all morning. It won't work before half past one.
B|Das habe ich mir schon gedacht. Er hätte zwischen [vierzehn] und sechzehn Uhr Zeit.|I thought so. He'd be free between two and four.
A|Dann lieber gleich um zwei, um drei muss ich die Kleine von der [Kita] holen.|Then preferably right at two; at three I have to pick my little one up from nursery.
B|Passt. Kannst du bis dahin noch die [Zahlen] vom letzten Quartal aktualisieren?|That works. Can you update the figures for the last quarter by then?
A|Die sind so gut wie fertig. Ich schicke sie dir heute bis [Feierabend].|They're as good as done. I'll send them to you by the end of the day.
B|Super. Und Markus, [erwähn] bitte nicht die Sache mit dem Budget, das ist noch nicht [offiziell].|Great. And Markus, please don't mention the budget thing, it's not official yet.
A|Schon klar, meine Lippen sind [versiegelt].|Of course, my lips are sealed.
B|Du bist ein Schatz. Ich schicke gleich die neue [Einladung] rum. Bis dann!|You're a star. I'll send round the new invitation right away. See you!
? Warum wird die Besprechung verschoben?|Der Kunde sitzt am Flughafen fest.|Markus ist krank.|Die Zahlen fehlen.
? Warum möchte Markus nicht später als 14 Uhr?|Er muss sein Kind abholen.|Er hat einen Arzttermin.|Er hat Feierabend.
? Worüber soll Markus nicht sprechen?|über das Budget|über die Zahlen|über den Kunden
! Neue Uhrzeit (morgen)|14 Uhr/14/14:00/zwei Uhr/2 Uhr
! Schicken bis heute|Feierabend/bis Feierabend

# Eine unklare Rechnung|B2|Gesundheit|Frau Busch versteht ihre Zahnarztrechnung nicht.|Abrechnung:m|Frau Busch:w
A|Zahnzentrum am Markt, Abrechnung, Sie sprechen mit Herrn Thoma.|Dental centre on the market square, billing, this is Mr Thoma.
B|Busch, guten Tag. Ich habe heute Ihre Rechnung bekommen und bin ehrlich gesagt etwas [irritiert].|Busch, hello. I received your invoice today and to be honest I'm rather puzzled.
A|Um welchen [Betrag] geht es denn?|What amount is it about?
B|Um [vierhundertzwölf] Euro. Im [Kostenvoranschlag] standen aber nur dreihundertvierzig.|Four hundred and twelve euros. But the estimate only said three hundred and forty.
A|Haben Sie die [Rechnungsnummer] zur Hand?|Do you have the invoice number to hand?
B|Ja, 2 0 2 6, Schrägstrich, [1 1 8].|Yes, 2 0 2 6, slash, 1 1 8.
A|Ah ja. Während der Behandlung war eine zweite [Füllung] nötig, deshalb die [Differenz].|Ah yes. A second filling was necessary during the treatment, hence the difference.
B|Davon hat mir aber niemand etwas gesagt! Hätte man mich nicht vorher [informieren] müssen?|But nobody told me about that! Shouldn't I have been informed beforehand?
A|Eigentlich schon, da haben Sie völlig recht. Ich [kläre] das mit der Ärztin.|Actually, yes, you're quite right. I'll clarify it with the dentist.
B|Und muss ich bis dahin bezahlen? Auf der Rechnung steht eine [Frist] von vierzehn Tagen.|And do I have to pay until then? The invoice gives a deadline of fourteen days.
A|Nein, ich setze die Rechnung so lange [aus]. Sie hören spätestens am [Donnerstag] von mir.|No, I'll suspend the invoice in the meantime. You'll hear from me by Thursday at the latest.
B|Das ist sehr [entgegenkommend], vielen Dank.|That's very accommodating, thank you very much.
? Warum ist die Rechnung höher?|Es gab eine zweite Füllung.|Es gibt eine Mahngebühr.|Die Praxis hat sich verrechnet.
? Was ärgert Frau Busch?|Niemand hat sie vorher informiert.|Sie hatte Schmerzen.|Die Rechnung kam zu spät.
? Muss sie jetzt bezahlen?|Nein, erst nach der Klärung.|Ja, innerhalb von 14 Tagen.|Ja, sofort.
! Rechnungsbetrag|412/412 Euro/412 €
! Betrag im Kostenvoranschlag|340/340 Euro/340 €
! Rechnungsnummer|2026-118
! Rückmeldung bis|Donnerstag/Do/spätestens Donnerstag

# Kritisches Gespräch mit dem Vermieter|C1|Wohnen|Herr Falk hat eine Mieterhöhung erhalten und widerspricht.|Herr Dietrich:m|Herr Falk:m
A|Dietrich Immobilien.|Dietrich Real Estate.
B|Falk, guten Tag. Es geht um die [Mieterhöhung], die Sie mir angekündigt haben.|Falk, hello. It's about the rent increase you announced.
A|Ja, zum ersten April. Ist daran etwas [unklar]?|Yes, as of the first of April. Is anything unclear about it?
B|Unklar nicht, aber meines Erachtens [unzulässig]. Sie haben die Miete erst vor [elf Monaten] angehoben.|Not unclear, but in my view not permissible. You raised the rent only eleven months ago.
A|Die letzte Erhöhung war doch eine [Anpassung] der Nebenkosten.|But the last increase was an adjustment of the additional costs.
B|Eben nicht. Ich habe das Schreiben vor mir liegen, da ist ausdrücklich von der [Kaltmiete] die Rede.|It wasn't, actually. I have the letter in front of me, and it explicitly refers to the basic rent.
A|Nun, die Vergleichsmieten in Ihrem Viertel sind erheblich [gestiegen].|Well, comparable rents in your area have risen considerably.
B|Das mag sein, ändert aber nichts an der gesetzlichen [Sperrfrist]. Ich habe mich beim [Mieterverein] beraten lassen.|That may be, but it doesn't change the statutory waiting period. I've taken advice from the tenants' association.
A|Ich bin sicher, dass wir eine [einvernehmliche] Lösung finden. Was schlagen Sie vor?|I'm sure we'll find an amicable solution. What do you suggest?
B|Ziehen Sie das Schreiben [zurück]. Über eine moderate Erhöhung im Herbst ließe sich [reden], vorausgesetzt, die Fenster werden endlich [saniert].|Withdraw the letter. We could talk about a moderate increase in autumn, provided the windows are finally renovated.
A|Die Fenster stehen ohnehin auf der Liste. Geben Sie mir bis [Monatsende] Zeit, das intern abzustimmen.|The windows are on the list anyway. Give me until the end of the month to coordinate that internally.
B|Einverstanden. Bis dahin betrachte ich die Erhöhung als [gegenstandslos].|Agreed. Until then I'll regard the increase as void.
A|Das halte ich so fest. Sie bekommen von mir eine schriftliche [Rückmeldung].|I'll make a note of that. You'll receive a written reply from me.
? Warum hält Herr Falk die Erhöhung für unzulässig?|Die letzte liegt erst elf Monate zurück.|Sie ist zu hoch.|Sie kam nicht schriftlich.
? Unter welcher Bedingung wäre er zu einer Erhöhung bereit?|wenn die Fenster erneuert werden|wenn die Nebenkosten sinken|wenn die Nachbarn zustimmen
? Was bedeutet „gegenstandslos“ hier?|nicht gültig|nicht verständlich|nicht bezahlbar
! Erhöhung sollte gelten ab|1. April/1.4./1.4/1 April
! Rückmeldung bis|Monatsende/Ende des Monats/bis Monatsende

# Interview am Telefon: Radiosendung|C1|Arbeit|Eine Moderatorin spricht live mit einem Schlafforscher.|Moderatorin:w|Dr. Hahn:m
A|Am Telefon begrüße ich den Schlafforscher Doktor Hahn. Herr Hahn, schlafen wir Deutschen zu [wenig]?|On the phone I welcome sleep researcher Dr Hahn. Mr Hahn, do we Germans sleep too little?
B|Im [Durchschnitt] ja. Jeder Dritte kommt auf weniger als [sechs] Stunden, und das bleibt nicht ohne Folgen.|On average, yes. One in three gets less than six hours, and that has consequences.
A|An welche Folgen denken Sie da [konkret]?|What specific consequences do you have in mind?
B|Kurzfristig leidet die [Konzentration], langfristig steigt das Risiko für Herz-Kreislauf-[Erkrankungen].|In the short term concentration suffers; in the long term the risk of cardiovascular disease rises.
A|Viele schwören ja darauf, am Wochenende [vorzuschlafen] oder nachzuholen. Bringt das etwas?|Many people swear by sleeping ahead or catching up at the weekend. Does that help?
B|Nur [bedingt]. Wer am Sonntag bis mittags schläft, verschiebt seine innere [Uhr]. Wir nennen das sozialen Jetlag.|Only to a limited extent. Anyone who sleeps until noon on Sunday shifts their body clock. We call that social jet lag.
A|Was halten Sie von Schlaf-[Apps]?|What do you think of sleep apps?
B|Ich sehe sie mit einer gewissen [Skepsis]. Manche Menschen schlafen gerade deshalb schlechter, weil sie sich ständig [kontrollieren].|I view them with a certain scepticism. Some people sleep worse precisely because they're constantly monitoring themselves.
A|Ihr wichtigster Rat zum Schluss?|Your most important piece of advice to finish?
B|Stehen Sie jeden Tag zur [gleichen] Zeit auf, auch am Wochenende. Das ist wirksamer als jedes [Mittel] aus der Apotheke.|Get up at the same time every day, even at the weekend. That's more effective than any remedy from the pharmacy.
A|Herr Doktor Hahn, herzlichen Dank für das Gespräch.|Dr Hahn, thank you very much for talking to us.
? Was versteht man unter „sozialem Jetlag“?|Die innere Uhr verschiebt sich durch langes Schlafen am Wochenende.|Man ist nach einer Reise müde.|Man trifft zu viele Leute am Abend.
? Warum ist Dr. Hahn skeptisch gegenüber Schlaf-Apps?|Die ständige Kontrolle kann den Schlaf verschlechtern.|Sie sind zu teuer.|Sie messen nur am Wochenende.
? Was ist sein wichtigster Rat?|immer zur gleichen Zeit aufstehen|früher ins Bett gehen|Medikamente nehmen
! Anteil mit unter 6 Stunden Schlaf|jeder Dritte/ein Drittel/33 %/jeder 3.

# Reklamation mit Eskalation|C1|Service & Hotline|Frau Dr. Reimann wurde schon mehrmals vertröstet und verlangt die Teamleitung.|Frau Dr. Reimann:w|Teamleiter Brück:m
A|Guten Tag, Reimann. Ich rufe jetzt zum [vierten] Mal in derselben Angelegenheit an.|Hello, Reimann. This is the fourth time I'm calling about the same matter.
B|Brück, ich leite das Team. Mein Kollege hat mir den Fall gerade [übergeben]. Das ist natürlich mehr als [unerfreulich].|Brück, I'm the team leader. My colleague has just handed me the case. That is of course more than unpleasant.
A|Man hat mir dreimal einen Rückruf [zugesichert], und dreimal ist nichts passiert. Ich fühle mich, ehrlich gesagt, [hingehalten].|I was promised a call back three times, and three times nothing happened. Frankly, I feel I'm being strung along.
B|Das kann ich [nachvollziehen]. Erlauben Sie mir, kurz zusammenzufassen: Ihre Küche wurde am [neunten] geliefert, aber die Arbeitsplatte ist [zerkratzt].|I can understand that. Allow me to summarise briefly: your kitchen was delivered on the ninth, but the worktop is scratched.
A|Und zwei Schranktüren fehlen. Das steht in jeder meiner [E-Mails].|And two cupboard doors are missing. That's in every one of my emails.
B|Sie haben recht, das wurde hier [übersehen]. Ich schlage vor, dass wir beides [umgehend] nachliefern.|You're right, that was overlooked here. I suggest that we deliver both immediately.
A|„Umgehend“ höre ich seit fünf Wochen. Ich setze Ihnen jetzt eine [Frist] bis zum [zwanzigsten], andernfalls trete ich vom Vertrag [zurück].|I've been hearing "immediately" for five weeks. I'm now giving you until the twentieth, otherwise I'll withdraw from the contract.
B|Das ist Ihr gutes Recht. Ich kann Ihnen den [achtzehnten] fest zusagen und erstatte Ihnen zudem [zehn] Prozent des Kaufpreises.|That is your right. I can firmly promise you the eighteenth and will also refund ten per cent of the purchase price.
A|Das ist immerhin ein Angebot. Ich bitte aber um eine Bestätigung mit Ihrem [Namen] und Ihrer Durchwahl.|That's an offer at least. But I'd like confirmation with your name and extension.
B|Selbstverständlich. Meine Durchwahl ist die [vier sechs null]. Sie sprechen ab jetzt nur noch mit mir.|Of course. My extension is four six zero. From now on you'll deal only with me.
A|Gut. Ich hoffe, dass wir die Sache damit zum [Abschluss] bringen.|Good. I hope that brings the matter to a close.
? Was ärgert Frau Dr. Reimann am meisten?|Man hat sie mehrmals nicht zurückgerufen.|Die Küche war zu teuer.|Der Kollege war unhöflich.
? Was fehlt noch?|zwei Schranktüren|die ganze Arbeitsplatte|der Vertrag
? Was droht sie an?|vom Vertrag zurückzutreten|zur Presse zu gehen|die Küche selbst zu reparieren
! Zugesagter Liefertermin|18./18/am 18.
! Erstattung|10 %/10%/10/10 Prozent/zehn Prozent
! Durchwahl|460/4 6 0
`);
// Typische Sätze am Telefon: Satz|Bedeutung (EN)|Niveau. "#" = Gruppe
window.TEL_PHRASES = `
# Sich melden
Müller am Apparat.|Müller speaking.|A2
Firma Bauer, Sie sprechen mit Frau Klein.|Bauer company, this is Ms Klein.|A2
Was kann ich für Sie tun?|What can I do for you?|A2
Mit wem spreche ich?|Who am I speaking to?|A2
Wie war noch mal Ihr Name?|What was your name again?|B1
Worum geht es?|What is it about?|B1

# Verbinden & warten
Einen Moment, ich verbinde Sie.|One moment, I'll put you through.|B1
Bitte bleiben Sie dran.|Please hold.|B1
Bleiben Sie bitte in der Leitung.|Please stay on the line.|B1
Da ist gerade besetzt.|The line is busy right now.|B1
Frau Roth ist gerade in einer Besprechung.|Ms Roth is in a meeting right now.|B1
Herr Maier ist heute nicht im Haus.|Mr Maier isn't in today.|B1
Da muss ich Sie weiterverbinden, dafür bin ich nicht zuständig.|I'll have to transfer you, I'm not responsible for that.|B2
Haben Sie die Durchwahl?|Do you have the extension number?|B2

# Nachricht & Rückruf
Möchten Sie eine Nachricht hinterlassen?|Would you like to leave a message?|B1
Kann ich ihr etwas ausrichten?|Can I give her a message?|B1
Er ruft Sie so schnell wie möglich zurück.|He'll call you back as soon as possible.|A2
Unter welcher Nummer sind Sie erreichbar?|What number can you be reached on?|B1
Versuchen Sie es bitte später noch einmal.|Please try again later.|A2
Hinterlassen Sie bitte eine Nachricht nach dem Signalton.|Please leave a message after the tone.|B1
Der gewünschte Gesprächspartner ist zurzeit nicht erreichbar.|The person you have called is currently unavailable.|B2
Kein Anschluss unter dieser Nummer.|This number is not in service.|B1

# Schlecht verstanden
Können Sie das bitte wiederholen?|Could you repeat that, please?|A1
Können Sie bitte etwas lauter sprechen?|Could you speak up a little, please?|A2
Die Verbindung ist sehr schlecht.|The connection is very bad.|A2
Sie waren gerade kurz weg.|You cut out for a moment.|B1
Könnten Sie mir das bitte buchstabieren?|Could you spell that for me, please?|A2
Habe ich das richtig notiert: Dienstag um neun?|Did I write that down correctly: Tuesday at nine?|B1
Sagten Sie vierzehn oder vierzig?|Did you say fourteen or forty?|A2
Entschuldigung, das ging mir zu schnell.|Sorry, that was too fast for me.|A2

# Hotline & Ansagen
Alle Mitarbeiter sind zurzeit im Gespräch.|All our staff are busy at the moment.|B1
Ihre Wartezeit beträgt etwa fünf Minuten.|Your waiting time is about five minutes.|B1
Dieses Gespräch kann zu Schulungszwecken aufgezeichnet werden.|This call may be recorded for training purposes.|B2
Drücken Sie bitte die Raute-Taste.|Please press the hash key.|B1
Halten Sie bitte Ihre Kundennummer bereit.|Please have your customer number ready.|B1
Zur Sicherheit brauche ich noch Ihr Geburtsdatum.|For security I still need your date of birth.|B1
Ich lege Sie kurz in die Warteschleife.|I'll put you on hold for a moment.|B2
Wären Sie bereit, an einer kurzen Umfrage teilzunehmen?|Would you be willing to take part in a short survey?|B2

# Das Gespräch beenden
Kann ich sonst noch etwas für Sie tun?|Is there anything else I can do for you?|B1
Vielen Dank für Ihren Anruf.|Thank you for calling.|A2
Ich melde mich wieder bei Ihnen.|I'll get back to you.|B1
Dann verbleiben wir so.|Let's leave it at that, then.|B2
Einen schönen Tag noch, auf Wiederhören!|Have a nice day, goodbye!|A2
`;
