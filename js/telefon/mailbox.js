// Auf die Mailbox sprechen: you hear the announcement, then leave a message after the beep.
// Format:
//   # Titel | Niveau | Wer ist dran (Name:m/w) | Aufgabe (deutsch) | Aufgabe (englisch) | N = Telefonnummer nötig, R = Bitte um Rückruf nötig
//   A Ansage der Mailbox | English
//   ? Punkt, der in der Nachricht vorkommen muss | Suchwörter (Regex, kleingeschrieben, | = oder) | Tipp mit Beispiel
//   ! Musternachricht
// Begrüßung, Name und Verabschiedung prüft die App immer, Nummer und Rückruf bei N/R.
window.MAILBOX_RAW = `
# Arzttermin absagen | A2 | Praxis Dr. Weber:w | Du hast morgen um 10:30 Uhr einen Termin bei Dr. Weber. Du kannst nicht kommen. Sag den Termin ab und bitte um einen neuen Termin. | You have an appointment tomorrow at 10:30. Cancel it and ask for a new one. | NR
A Praxis Dr. Weber, guten Tag. Sie rufen außerhalb unserer Sprechzeiten an. Bitte sprechen Sie Ihren Namen und Ihre Telefonnummer nach dem Signalton. Wir rufen Sie zurück. | Dr. Weber's practice. You are calling outside our opening hours. Please leave your name and number after the tone. We will call you back.
? Welcher Termin | termin | „Ich habe morgen um halb elf einen Termin.“
? Tag oder Uhrzeit | morgen|montag|dienstag|mittwoch|donnerstag|freitag|10|zehn|halb elf | Nenne Tag oder Uhrzeit: „morgen um 10:30 Uhr“.
? Absage | absag|nicht kommen|kann nicht|schaffe .{0,12}nicht|stornier | „Ich muss den Termin leider absagen.“
? Neuer Termin | neue[nrsm]? termin|anderen termin|ersatztermin|verschieb|später | „Ich hätte gern einen neuen Termin.“
! Guten Tag, hier spricht Alex Berger. Ich habe morgen um 10:30 Uhr einen Termin bei Dr. Weber. Leider kann ich nicht kommen, ich muss den Termin absagen. Ich hätte gern einen neuen Termin, am besten nächste Woche. Bitte rufen Sie mich zurück unter 0176 43 85 22 19. Vielen Dank und auf Wiederhören.

# Krank melden | A2 | Frau Schneider (Chefin):w | Du bist krank und kannst heute und morgen nicht arbeiten. Sag deiner Chefin Bescheid und sag, dass du zum Arzt gehst. | You are ill and can't work today and tomorrow. Tell your boss and say you are going to the doctor. |
A Hallo, hier ist die Mailbox von Petra Schneider. Ich bin gerade nicht erreichbar. Hinterlassen Sie mir eine Nachricht, ich melde mich. | Hello, this is Petra Schneider's voicemail. Leave a message and I'll get back to you.
? Krank | krank|fieber|erkältet|grippe|nicht gut|schlecht|bauchschmerzen|kopfschmerzen|halsschmerzen | „Ich bin leider krank.“
? Nicht kommen | nicht (zur arbeit )?kommen|nicht arbeiten|zu hause bleiben|fehle|nicht ins büro|falle .{0,10}aus | „Ich kann heute nicht zur Arbeit kommen.“
? Wie lange | morgen|zwei tage|bis | Sag, wie lange: „heute und wahrscheinlich auch morgen“.
? Arzt | arzt|ärztin|krankschreibung|krankmeldung|attest|praxis | „Ich gehe heute zum Arzt und schicke die Krankmeldung.“
! Hallo Frau Schneider, hier ist Alex Berger. Ich bin leider krank, ich habe Fieber und Halsschmerzen. Ich kann heute und wahrscheinlich auch morgen nicht zur Arbeit kommen. Ich gehe heute Vormittag zum Arzt und schicke Ihnen dann die Krankmeldung. Viele Grüße und bis bald.

# Verabredung verschieben | A2 | Sophie (Freundin):w | Ihr wolltet am Samstag ins Kino gehen. Du kannst am Samstag nicht. Schlag Sonntag vor und bitte Sophie, dich zurückzurufen. | You wanted to go to the cinema on Saturday. Suggest Sunday instead and ask Sophie to call back. | R
A Hi, hier ist Sophie! Ich kann gerade nicht. Sprich mir einfach was drauf, ich ruf zurück! | Hi, it's Sophie! I can't talk right now. Leave a message, I'll call back!
? Kino / Samstag | kino|film|samstag | „Wegen Samstag und dem Kino …“
? Geht nicht | kann .{0,20}nicht|klappt nicht|geht nicht|schaffe .{0,12}nicht|keine zeit | „Ich kann am Samstag leider nicht.“
? Vorschlag Sonntag | sonntag | „Wie wäre es mit Sonntag?“
! Hallo Sophie, hier ist Alex. Du, wegen Samstag und dem Kino: Ich kann am Samstag leider nicht, ich muss arbeiten. Wie wäre es mit Sonntag? Der Film läuft auch um acht Uhr. Ruf mich doch kurz zurück. Bis dann, tschüss!

# Kind krank melden | A2 | Grundschule am Park, Sekretariat:w | Deine Tochter Lena aus der Klasse 3b ist krank. Sie kommt heute nicht in die Schule. Sag auch, dass ihr Turnbeutel noch in der Schule ist. | Your daughter Lena (class 3b) is ill and won't come to school today. Also mention that her gym bag is still at school. |
A Grundschule am Park, Sekretariat. Unser Büro ist zurzeit nicht besetzt. Bitte hinterlassen Sie eine Nachricht. Krankmeldungen bitte mit Name und Klasse des Kindes. | Primary school office. Please leave a message. For sick notes, give the child's name and class.
? Name des Kindes | lena|tochter | „Meine Tochter Lena …“
? Klasse | 3b|3 b|drei b|klasse | „… aus der Klasse 3b“
? Krank, kommt nicht | krank|nicht in die schule|nicht zur schule|zu hause|fieber | „Sie ist krank und kommt heute nicht in die Schule.“
? Turnbeutel | turnbeutel|sportbeutel|sportsachen|turnsachen | „Ihr Turnbeutel ist noch in der Schule.“
! Guten Morgen, hier spricht Alex Berger, die Mutter von Lena aus der Klasse 3b. Lena ist leider krank, sie hat Fieber und kommt heute nicht in die Schule. Ihr Turnbeutel ist übrigens noch in der Schule, vielleicht kann ihn die Lehrerin aufheben. Vielen Dank und auf Wiederhören.

# Heizung kaputt | B1 | Herr Schulz (Vermieter):m | Seit gestern funktioniert in deiner Wohnung (Lindenallee 12, 3. Stock) die Heizung nicht. Bitte den Vermieter, schnell einen Handwerker zu schicken. Gib deine Nummer an. | Your heating has not worked since yesterday. Ask the landlord to send a repair person quickly. Leave your number. | NR
A Guten Tag, Sie sind verbunden mit Hausverwaltung Schulz. Wir sind im Moment nicht erreichbar. In dringenden Fällen hinterlassen Sie bitte Ihre Adresse und Telefonnummer. | Schulz property management. We are not available. In urgent cases, leave your address and phone number.
? Heizung | heizung|heizkörper|warm|kalt | „Die Heizung in meiner Wohnung funktioniert nicht.“
? Seit wann | seit|gestern | „seit gestern Abend“
? Adresse | lindenallee|12|zwölf|stock|wohnung | „Lindenallee 12, dritter Stock“
? Handwerker | handwerker|monteur|techniker|jemand vorbei|vorbeikommen|schicken|reparier | „Können Sie bitte schnell einen Handwerker schicken?“
! Guten Tag Herr Schulz, hier spricht Alex Berger aus der Lindenallee 12, dritter Stock. Seit gestern Abend funktioniert unsere Heizung nicht mehr, alle Heizkörper sind kalt. Könnten Sie bitte so schnell wie möglich einen Handwerker schicken? Sie erreichen mich unter 0176 43 85 22 19. Bitte rufen Sie mich zurück. Vielen Dank, auf Wiederhören.

# Später zum Vorstellungsgespräch | B1 | Frau Hoffmann (Personalabteilung):w | Du hast heute um 14 Uhr ein Vorstellungsgespräch bei der Firma Lindner. Dein Zug hat Verspätung, du kommst etwa 20 Minuten später. Entschuldige dich. | Your job interview is at 2 pm. Your train is late; you will be about 20 minutes late. Apologise. | R
A Firma Lindner, Personalabteilung, Hoffmann. Ich bin gerade im Gespräch. Bitte hinterlassen Sie eine Nachricht, ich rufe so bald wie möglich zurück. | Lindner company, HR, Hoffmann. I'm in a meeting. Please leave a message.
? Vorstellungsgespräch | vorstellungsgespräch|bewerbungsgespräch|gespräch|termin | „Ich habe heute um 14 Uhr ein Vorstellungsgespräch bei Ihnen.“
? Verspätung | verspätung|später|verspäte|zu spät | „Mein Zug hat leider Verspätung.“
? Wie viel später | 20|zwanzig|minuten|halbe stunde|14 20|vierzehn uhr zwanzig | „Ich komme etwa 20 Minuten später.“
? Entschuldigung | entschuldig|tut mir (sehr |wirklich |echt )?leid|bedaure|sorry | „Das tut mir sehr leid.“
! Guten Tag Frau Hoffmann, hier spricht Alex Berger. Ich habe heute um 14 Uhr ein Vorstellungsgespräch bei Ihnen. Mein Zug hat leider Verspätung, ich komme etwa 20 Minuten später. Das tut mir sehr leid. Wenn das ein Problem ist, rufen Sie mich bitte zurück, dann können wir einen neuen Termin vereinbaren. Vielen Dank und bis gleich.

# Besichtigung vereinbaren | B1 | Herr Krüger (Vermieter):m | Du hast eine Anzeige für eine 2-Zimmer-Wohnung im Gartenweg gelesen. Sag, dass du Interesse hast, frag nach einem Besichtigungstermin und sag, wann du erreichbar bist. | You saw an ad for a 2-room flat. Say you are interested, ask for a viewing and say when you can be reached. | NR
A Krüger, guten Tag. Ich bin gerade nicht am Telefon. Wenn Sie wegen der Wohnung anrufen, nennen Sie bitte Ihren Namen und Ihre Nummer. | Krüger. If you're calling about the flat, leave your name and number.
? Anzeige / Wohnung | anzeige|wohnung|inserat | „Ich rufe wegen Ihrer Anzeige für die Wohnung im Gartenweg an.“
? Interesse | interesse|interessiere|gern ansehen|gerne ansehen | „Ich habe großes Interesse.“
? Besichtigung | besichtig|ansehen|anschauen|anzuschauen|vorbeikommen | „Kann ich die Wohnung besichtigen?“
? Wann erreichbar | erreichbar|ab \\d|nach \\d|abends|vormittags|nachmittags|morgens|uhr | „Sie erreichen mich am besten nach 17 Uhr.“
! Guten Tag Herr Krüger, mein Name ist Alex Berger. Ich rufe wegen Ihrer Anzeige für die Zwei-Zimmer-Wohnung im Gartenweg an. Ich habe großes Interesse und würde die Wohnung gern besichtigen. Sie erreichen mich am besten nach 17 Uhr unter 0176 43 85 22 19. Ich freue mich auf Ihren Rückruf. Auf Wiederhören.

# Paket nicht angekommen | B1 | Kundenservice Modehaus Berg:w | Du hast vor einer Woche eine Jacke bestellt (Bestellnummer 48 25 17). Das Paket ist noch nicht da. Bitte um Prüfung und Rückruf. | You ordered a jacket a week ago (order 48 25 17). It hasn't arrived. Ask them to check and call back. | NR
A Willkommen beim Kundenservice von Modehaus Berg. Alle Mitarbeiter sind im Gespräch. Bitte nennen Sie nach dem Signalton Ihre Bestellnummer und Ihr Anliegen. | Welcome to customer service. Please give your order number and your request after the tone.
? Bestellt | bestell|gekauft | „Ich habe vor einer Woche eine Jacke bestellt.“
? Bestellnummer | 48|482517|achtundvierzig|bestellnummer | „Die Bestellnummer ist 48 25 17.“
? Nicht angekommen | nicht angekommen|nicht da|noch nicht|nicht bekommen|nicht erhalten|nicht geliefert|fehlt | „Das Paket ist leider noch nicht angekommen.“
? Bitte prüfen | prüfen|nachsehen|nachschauen|kümmern|klären|schauen sie | „Können Sie bitte nachsehen, wo das Paket ist?“
! Guten Tag, hier spricht Alex Berger. Ich habe vor einer Woche eine Jacke bei Ihnen bestellt, die Bestellnummer ist 48 25 17. Das Paket ist leider noch nicht angekommen. Können Sie bitte nachsehen, wo es ist? Bitte rufen Sie mich zurück unter 0176 43 85 22 19. Vielen Dank, auf Wiederhören.

# Internet geht nicht | B1 | Netzwerk-Störungsstelle:m | Seit Montag hast du kein Internet. Du hast den Router schon neu gestartet. Deine Kundennummer ist 7 30 59 12. Bitte um einen Techniker. | You have had no internet since Monday. You restarted the router. Customer number 7 30 59 12. Ask for a technician. | NR
A Störungsstelle, guten Tag. Leider sind alle Leitungen belegt. Nennen Sie bitte Ihre Kundennummer, eine kurze Beschreibung des Problems und eine Rückrufnummer. | Fault service. All lines are busy. Give your customer number, a short description and a callback number.
? Kein Internet | internet|wlan|verbindung|netz | „Ich habe seit Montag kein Internet.“
? Seit wann | seit|montag | „seit Montag“
? Kundennummer | 7305912|730|kundennummer|sieben drei null | „Meine Kundennummer ist 7 30 59 12.“
? Schon versucht | router|neu gestartet|neustart|ausgeschaltet|aus und wieder an | „Ich habe den Router schon neu gestartet.“
? Techniker | techniker|monteur|jemand vorbei|vorbeikommen|schicken | „Bitte schicken Sie einen Techniker.“
! Guten Tag, hier spricht Alex Berger, meine Kundennummer ist 7 30 59 12. Seit Montag habe ich kein Internet. Ich habe den Router schon mehrmals neu gestartet, aber es funktioniert nicht. Können Sie bitte einen Techniker schicken? Meine Rückrufnummer ist 0176 43 85 22 19. Danke und auf Wiederhören.

# Falsche Abbuchung | B2 | Stadtwerke, Abrechnung:m | Die Stadtwerke haben die Rechnung für März (Rechnungsnummer 2024-118) zweimal abgebucht. Bitte um Rückerstattung des doppelten Betrags von 86,40 Euro. | The utility company charged the March bill (no. 2024-118) twice. Ask for a refund of 86.40 euros. | NR
A Stadtwerke, Abteilung Abrechnung. Unser Kundencenter ist geschlossen. Für Rückfragen zu Ihrer Rechnung hinterlassen Sie bitte Rechnungsnummer und Telefonnummer. | Billing department. Leave your invoice number and phone number.
? Rechnung | rechnung|rechnungsnummer|2024|118 | „Es geht um die Rechnung für März, Nummer 2024-118.“
? Doppelt abgebucht | zweimal|doppelt|zwei mal|zweifach | „Der Betrag wurde zweimal abgebucht.“
? Betrag | 86|sechsundachtzig|euro | „86,40 Euro“
? Rückerstattung | zurück|erstatt|gutschrift|gutschreiben|überweisen | „Bitte erstatten Sie mir den Betrag zurück.“
! Guten Tag, hier spricht Alex Berger. Ich rufe wegen der Rechnung für März an, Rechnungsnummer 2024-118. Der Betrag von 86,40 Euro wurde leider zweimal von meinem Konto abgebucht. Ich bitte Sie, mir den doppelten Betrag zurückzuerstatten. Für Rückfragen erreichen Sie mich unter 0176 43 85 22 19. Vielen Dank, auf Wiederhören.

# Nach der Bewerbung fragen | B2 | Herr Brandt (Personalabteilung):m | Du hast dich vor drei Wochen als Sachbearbeiter beworben und noch nichts gehört. Frag höflich nach dem Stand und biete an, Unterlagen nachzureichen. | You applied three weeks ago and haven't heard anything. Ask politely about the status and offer to send more documents. | NR
A Brandt, Personalabteilung. Ich bin diese Woche nur eingeschränkt erreichbar. Bitte hinterlassen Sie eine Nachricht mit Ihrer Rückrufnummer. | Brandt, HR. Limited availability this week. Please leave a message with your number.
? Bewerbung | bewerbung|beworben | „Ich habe mich vor drei Wochen als Sachbearbeiter beworben.“
? Stelle | sachbearbeiter|stelle|position | „… auf die Stelle als Sachbearbeiter“
? Stand | stand|entschieden|entscheidung|neuigkeiten|wie es aussieht|status|gehört | „Ich wollte fragen, wie der Stand ist.“
? Unterlagen anbieten | unterlagen|nachreichen|schicken|zeugnis|dokumente | „Gern schicke ich Ihnen weitere Unterlagen.“
! Guten Tag Herr Brandt, mein Name ist Alex Berger. Ich habe mich vor drei Wochen auf die Stelle als Sachbearbeiter beworben und wollte höflich nachfragen, wie der aktuelle Stand ist. Falls Sie noch Unterlagen brauchen, schicke ich sie Ihnen gern. Sie erreichen mich unter 0176 43 85 22 19. Ich freue mich auf Ihren Rückruf. Auf Wiederhören.

# Wasserschaden melden | B2 | Versicherung, Schadenabteilung:w | In deiner Küche ist gestern die Waschmaschine ausgelaufen, der Boden ist beschädigt. Deine Versicherungsnummer ist HV 55 31 07. Melde den Schaden und frag, ob ein Gutachter kommt. | Yesterday your washing machine leaked and damaged the kitchen floor. Report the damage and ask whether an assessor will come. | NR
A Willkommen bei der Schadenabteilung. Bitte nennen Sie nach dem Ton Ihre Versicherungsnummer, was passiert ist und wann. Ein Mitarbeiter ruft Sie zurück. | Claims department. Please give your policy number, what happened and when.
? Versicherungsnummer | hv|553107|55|versicherungsnummer|vertragsnummer | „Meine Versicherungsnummer ist HV 55 31 07.“
? Was passiert | waschmaschine|wasser|ausgelaufen|undicht | „Gestern ist meine Waschmaschine ausgelaufen.“
? Schaden | schaden|beschädigt|boden|kaputt | „Der Küchenboden ist beschädigt.“
? Wann | gestern|heute|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag | „gestern Abend“
? Gutachter | gutachter|sachverständig|vorbeikommen|ansehen|besichtig | „Kommt ein Gutachter vorbei?“
! Guten Tag, hier spricht Alex Berger, meine Versicherungsnummer ist HV 55 31 07. Ich möchte einen Wasserschaden melden: Gestern Abend ist in meiner Küche die Waschmaschine ausgelaufen, und der Boden ist jetzt beschädigt. Kommt ein Gutachter vorbei, um sich den Schaden anzusehen? Bitte rufen Sie mich zurück unter 0176 43 85 22 19. Vielen Dank, auf Wiederhören.
`;
