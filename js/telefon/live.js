// Live-Anrufe: the learner speaks or types, the other side reacts. Format:
// # Titel|Niveau|Situation|Name der anderen Person:m/w|Deine Rolle und dein Ziel
// A|Satz der anderen Person|English
// U|Was du sagen sollst (Aufgabe)|Beispielantwort
// + Wörter/oder/Alternativen & und-Bedingung|Reaktion|English|label (optional: springt zu "= label")   – first match wins; "*" accepts any answer
// - Nachfrage, wenn nichts passt|English
// = label
// Numbers may be written as words or digits; "end" as label ends the call.
window.LIVE_RAW = `
# Termin beim Zahnarzt|A2|Du hast Zahnschmerzen und rufst in der Praxis an.|Praxis Dr. Weiß:w|Du brauchst schnell einen Termin. Du kannst nur vormittags.
A|Zahnarztpraxis Doktor Weiß, guten Tag.|Doctor Weiß's dental practice, hello.
U|Grüße und sag, dass du einen Termin brauchst.|Guten Tag, ich brauche bitte einen Termin.
+ termin/kommen/vorbei|Ja, gern. Haben Sie Schmerzen, oder ist es nur zur Kontrolle?|Yes, of course. Are you in pain, or is it just a check-up?
+ schmerz/weh|Oh, das klingt nicht gut. Haben Sie starke Schmerzen?|Oh, that doesn't sound good. Are you in a lot of pain?
- Entschuldigung, möchten Sie einen Termin machen?|Sorry, would you like to make an appointment?
U|Sag, dass du Zahnschmerzen hast.|Ich habe seit gestern starke Zahnschmerzen.
+ kontrolle|Gut, also zur Kontrolle. Dann schauen wir mal nach einem Termin.|Good, so a check-up. Let's look for an appointment then.
+ schmerz/weh/ja/stark|Oje, dann sollten Sie schnell kommen.|Oh dear, then you should come quickly.
- Wie bitte? Haben Sie Schmerzen?|Pardon? Are you in pain?
A|Ich hätte morgen um fünfzehn Uhr noch etwas frei. Passt Ihnen das?|I'd still have something free tomorrow at three. Does that suit you?
U|Das ist nachmittags. Sag, dass du nur vormittags kannst.|Nein, das geht leider nicht. Haben Sie auch vormittags etwas frei?
+ vormittag/früh/morgens|Vormittags … ja, morgen um zehn Uhr zwanzig ist gerade etwas frei geworden.|In the morning … yes, a slot has just opened up tomorrow at ten twenty.
+ nein/nicht/leider/schlecht|Hm, schade. Dann vielleicht vormittags? Morgen um zehn Uhr zwanzig?|Hm, pity. Then perhaps in the morning? Tomorrow at ten twenty?
+ ja/passt/gut/geht|Gut. Ach, Moment, da war doch schon jemand. Geht auch morgen um zehn Uhr zwanzig?|Good. Oh, wait, someone already had that. Would tomorrow at ten twenty work?
- Passt Ihnen fünfzehn Uhr, oder lieber vormittags?|Does three o'clock suit you, or would you prefer the morning?
U|Nimm den Termin an und wiederhole die Uhrzeit.|Ja, morgen um zehn Uhr zwanzig passt gut.
+ zehn/20/zwanzig|Genau, zehn Uhr zwanzig. Wie ist Ihr Name, bitte?|Exactly, ten twenty. What's your name, please?
+ ja/passt/gut/gern/perfekt/nehme|Sehr schön. Und wie ist Ihr Name, bitte?|Very good. And what's your name, please?
- Möchten Sie den Termin um zehn Uhr zwanzig?|Would you like the appointment at ten twenty?
U|Nenne deinen Namen.|Mein Name ist Keller.
+ *|Danke, das habe ich notiert. Bringen Sie bitte Ihre Versichertenkarte mit.|Thank you, I've made a note of that. Please bring your health insurance card.
U|Bedanke dich und verabschiede dich.|Vielen Dank, bis morgen. Auf Wiederhören!
+ dank/wiederhören/tschüss/bis|Gern. Bis morgen und gute Besserung!|You're welcome. See you tomorrow and get well soon!
- Haben Sie noch eine Frage?|Do you have any other questions?

# Pizza bestellen|A2|Du rufst beim Lieferservice an.|Pizzeria Napoli:m|Bestelle eine Pizza und ein Getränk. Du wohnst in der Blumenstraße 5.
A|Pizzeria Napoli, was darf's sein?|Pizzeria Napoli, what would you like?
U|Bestelle eine Pizza.|Ich möchte bitte eine Pizza Margherita bestellen.
+ salami/schinken/margherita/funghi/hawaii/tonno/vegetarisch/pizza|Eine Pizza, gern. Groß oder klein?|One pizza, certainly. Large or small?
- Entschuldigung, welche Pizza möchten Sie?|Sorry, which pizza would you like?
U|Sag, welche Größe du möchtest.|Groß, bitte.
+ groß/normal|Eine große, alles klar. Möchten Sie auch etwas trinken?|A large one, all right. Would you like something to drink, too?
+ klein|Eine kleine, alles klar. Möchten Sie auch etwas trinken?|A small one, all right. Would you like something to drink, too?
- Groß oder klein?|Large or small?
U|Bestelle ein Getränk.|Ja, eine Cola, bitte.
+ nein/nichts|Okay, nichts zu trinken. Dann brauche ich noch Ihre Adresse.|OK, nothing to drink. Then I still need your address.
+ *|Alles klar, kommt dazu. Und wohin sollen wir liefern?|All right, added. And where should we deliver?
U|Nenne deine Adresse: Blumenstraße 5.|In die Blumenstraße fünf.
+ blumen & 5|Blumenstraße fünf, gut. Das dauert heute ungefähr fünfzig Minuten. Ist das in Ordnung?|5 Blumenstraße, good. It'll take about fifty minutes today. Is that all right?
+ blumen|Blumenstraße, und welche Hausnummer? Ach, ich sehe, die fünf, da waren wir schon mal. Das dauert fünfzig Minuten, okay?|Blumenstraße, and which number? Oh, I see, number five, we've been there before. It'll take fifty minutes, OK?
- Wie heißt die Straße, bitte?|What's the street called, please?
U|Frag, wie viel es kostet.|Ja, kein Problem. Wie viel kostet das zusammen?
+ kost/viel/preis/macht/zahl/bezahl|Das macht zusammen siebzehn Euro neunzig. Sie können beim Fahrer bezahlen.|That's seventeen euros ninety altogether. You can pay the driver.
+ ja/okay/gut/ordnung|Gut. Es kostet siebzehn Euro neunzig, bezahlen können Sie beim Fahrer.|Good. It costs seventeen euros ninety, you can pay the driver.
- Haben Sie noch eine Frage?|Do you have another question?
U|Bedanke dich und verabschiede dich.|Super, danke. Tschüss!
+ *|Danke für die Bestellung. Tschüss!|Thank you for your order. Bye!

# Krank melden bei der Arbeit|A2|Du bist krank und rufst deine Chefin an.|Frau Berger:w|Sag, was du hast und wie lange du wahrscheinlich fehlst.
A|Berger, guten Morgen.|Berger, good morning.
U|Grüße, nenne deinen Namen und sag, dass du krank bist.|Guten Morgen, Frau Berger. Ich bin leider krank und kann heute nicht kommen.
+ krank/nicht kommen/geht nicht gut/geht mir nicht/fieber/erkältet/schmerz|Oh, das tut mir leid. Was haben Sie denn?|Oh, I'm sorry. What's wrong?
- Guten Morgen! Was gibt es denn?|Good morning! What is it?
U|Sag, was du hast.|Ich habe Fieber und Husten.
+ *|Dann bleiben Sie bitte im Bett. Gehen Sie heute zum Arzt?|Then please stay in bed. Are you going to the doctor today?
U|Antworte: Gehst du zum Arzt? Wann?|Ja, ich habe um elf Uhr einen Termin.
+ nein/nicht/noch|Wenn es länger als drei Tage dauert, brauchen wir aber eine Krankmeldung.|If it lasts longer than three days, though, we'll need a sick note.
+ ja/termin/uhr/arzt/heute|Gut. Schicken Sie uns dann bitte kurz eine Nachricht.|Good. Please send us a short message afterwards.
- Gehen Sie zum Arzt, ja oder nein?|Are you going to the doctor, yes or no?
A|Was meinen Sie, wie lange fehlen Sie?|How long do you think you'll be off?
U|Sag, wie lange du wahrscheinlich fehlst.|Wahrscheinlich bis Mittwoch.
+ weiß/ahnung/sicher nicht|Kein Problem, melden Sie sich einfach morgen noch einmal.|No problem, just get in touch again tomorrow.
+ *|Gut, das gebe ich so weiter. Und wer kann Ihre Termine übernehmen?|Good, I'll pass that on. And who can take over your appointments?
U|Nenne eine Person, die dich vertritt.|Herr Wagner kann meine Termine übernehmen.
+ *|Alles klar, ich spreche mit ihm. Gute Besserung!|All right, I'll talk to them. Get well soon!
U|Bedanke dich und verabschiede dich.|Vielen Dank, auf Wiederhören!
+ *|Auf Wiederhören!|Goodbye!

# Wohnung besichtigen|B1|Du hast eine Wohnungsanzeige gesehen und rufst den Vermieter an.|Herr Brandt:m|Frag nach der Miete und nach Haustieren (du hast eine Katze). Mach einen Besichtigungstermin.
A|Brandt?|Brandt speaking?
U|Stell dich vor und sag, dass du wegen der Wohnung anrufst.|Guten Tag, ich rufe wegen der Wohnung in der Anzeige an. Ist sie noch frei?
+ wohnung/anzeige/frei/zimmer|Ja, die ist noch frei. Aber es haben schon viele angerufen. Was möchten Sie denn wissen?|Yes, it's still available. But a lot of people have called already. What would you like to know?
- Worum geht es bitte? Um die Wohnung?|What is it about, please? The flat?
U|Frag nach der Miete (warm oder kalt?).|Wie hoch ist die Miete? Ist das warm oder kalt?
+ miete/kost/warm/kalt/teuer/euro/nebenkosten|Siebenhundertzwanzig kalt, mit Nebenkosten sind es achthundertneunzig. Für wie viele Personen ist die Wohnung?|Seven hundred and twenty without heating; with additional costs it's eight hundred and ninety. How many people is the flat for?
- Sie können mich gern nach der Miete fragen.|Feel free to ask me about the rent.
U|Sag, für wie viele Personen.|Nur für mich allein.
+ allein/1/eine/mich/single|Ach, nur für eine Person, das ist gut. Haben Sie Haustiere?|Oh, only for one person, that's good. Do you have any pets?
+ *|Verstehe. Und haben Sie Haustiere?|I see. And do you have any pets?
U|Sag die Wahrheit: Du hast eine Katze. Frag, ob das in Ordnung ist.|Ja, ich habe eine Katze. Ist das ein Problem?
+ katze|Eine Katze, hm. Na ja, solange sie keinen Lärm macht, ist das in Ordnung. Hunde hätte ich nicht genommen.|A cat, hm. Well, as long as it makes no noise, that's fine. I wouldn't have taken dogs.
+ hund|Ein Hund, hm. Das müssen wir dann persönlich besprechen.|A dog, hm. We'd need to discuss that in person.
+ nein/kein|Gut, das macht es einfacher.|Good, that makes it easier.
- Haben Sie Tiere, zum Beispiel einen Hund oder eine Katze?|Do you have any animals, for example a dog or a cat?
A|Wollen Sie sich die Wohnung mal ansehen?|Would you like to have a look at the flat?
U|Sag ja und schlag einen Tag vor.|Ja, sehr gern. Geht es am Donnerstag?
+ montag/dienstag/mittwoch/donnerstag/freitag|Ja, da kann ich ab siebzehn Uhr. Sagen wir halb sechs?|Yes, I'm free from five on that day. Shall we say half past five?
+ samstag/sonntag/wochenende|Am Wochenende bin ich leider nicht da. Geht auch Montag um halb sechs?|I'm away at the weekend, I'm afraid. Would Monday at half past five work?
+ heute/morgen|So schnell geht es nicht. Wie wäre Donnerstag um halb sechs?|It can't be that quick. How about Thursday at half past five?
+ ja/gern/wann|Gut. Wie wäre Donnerstag um halb sechs?|Good. How about Thursday at half past five?
- An welchem Tag hätten Sie Zeit?|Which day would you be free?
U|Bestätige und frag nach der Adresse.|Ja, das passt. Wie ist die genaue Adresse?
+ adresse/wo/straße/hausnummer|Kastanienweg achtzehn, zweiter Stock. Klingeln Sie bei Brandt.|18 Kastanienweg, second floor. Ring at Brandt.
+ ja/passt/gut/gern|Schön. Die Adresse ist Kastanienweg achtzehn, zweiter Stock.|Good. The address is 18 Kastanienweg, second floor.
+ nein/nicht|Schade. Dann schreiben Sie mir bitte eine Mail, wann es Ihnen passt.|Pity. Then please email me when it suits you.
- Passt Ihnen halb sechs?|Does half past five suit you?
U|Bedanke dich und verabschiede dich.|Vielen Dank, dann bis Donnerstag. Auf Wiederhören!
+ *|Bis dann, auf Wiederhören!|See you then, goodbye!

# Internet-Störung melden|B1|Dein Internet geht nicht. Du rufst die Hotline an.|Hotline:w|Beschreibe das Problem. Deine Kundennummer ist 4 7 2 9.
A|Willkommen bei Fixnet, mein Name ist Sommer. Wie kann ich Ihnen helfen?|Welcome to Fixnet, my name is Sommer. How can I help you?
U|Beschreibe dein Problem.|Guten Tag, mein Internet funktioniert seit gestern nicht mehr.
+ internet/wlan/router/verbindung/netz|Oh, das ist ärgerlich. Nennen Sie mir bitte Ihre Kundennummer?|Oh, that's annoying. Could you give me your customer number, please?
- Geht es um Ihr Internet oder um Ihr Telefon?|Is it about your internet or your phone?
U|Nenne deine Kundennummer: 4 7 2 9.|Meine Kundennummer ist vier sieben zwei neun.
+ 4729/4 7 2 9/47 29|Vielen Dank, ich habe Sie gefunden. Seit wann besteht das Problem denn?|Thank you, I've found you. How long have you had the problem?
- Das habe ich leider nicht richtig verstanden. Können Sie die Nummer langsam wiederholen?|I'm afraid I didn't quite catch that. Could you repeat the number slowly?
U|Sag, seit wann es nicht funktioniert.|Seit gestern Abend.
+ seit/gestern/heute/tag/woche/morgen/abend/uhr|Verstehe. Haben Sie den Router schon einmal neu gestartet?|I see. Have you already tried restarting the router?
- Seit wann haben Sie kein Internet?|Since when have you had no internet?
U|Antworte: Hast du den Router neu gestartet?|Ja, schon zweimal, aber das hat nicht geholfen.
+ nein/noch nicht/nicht versucht|Dann ziehen Sie bitte den Stecker, warten Sie zehn Sekunden und stecken Sie ihn wieder ein.|Then please pull out the plug, wait ten seconds and plug it back in.|warten
+ ja/schon/mal/geholfen/gemacht/versucht|Okay, dann muss ein Techniker kommen.|OK, then a technician has to come.|technik
- Haben Sie das Gerät schon aus- und wieder eingeschaltet?|Have you already switched the device off and on again?
= warten
A|Und? Geht es jetzt wieder?|And? Is it working again now?
U|Sag, dass es immer noch nicht geht.|Nein, es geht immer noch nicht.
+ nein/nicht/rot/blinkt|Schade. Dann schicke ich Ihnen einen Techniker.|Pity. Then I'll send you a technician.|technik
+ ja/geht/funktioniert/wieder|Wunderbar! Falls es noch einmal passiert, schicke ich Ihnen einen Techniker.|Wonderful! If it happens again, I'll send you a technician.|tschuess
- Leuchtet das Licht grün oder rot?|Is the light green or red?
= technik
A|Er könnte am Freitag zwischen acht und zwölf kommen. Sind Sie da zu Hause?|He could come on Friday between eight and twelve. Will you be at home then?
U|Du arbeitest am Freitagvormittag. Frag nach einem anderen Termin.|Nein, da muss ich arbeiten. Geht es auch am Nachmittag?
+ nachmittag/abend/später/ander|Nachmittags, Moment … ja, am Freitag zwischen vierzehn und siebzehn Uhr.|In the afternoon, one moment … yes, on Friday between two and five.
+ nein/nicht/arbeit|Hm, dann vielleicht am Freitag zwischen vierzehn und siebzehn Uhr?|Hm, then perhaps on Friday between two and five?
+ ja/passt/gut|Sehr gut, dann trage ich Freitagvormittag ein.|Very good, then I'll put you down for Friday morning.
- Passt Ihnen Freitagvormittag, oder brauchen Sie einen anderen Termin?|Does Friday morning suit you, or do you need a different appointment?
U|Bestätige den Termin.|Ja, das passt mir gut.
+ *|Gut, dann ist alles eingetragen. Der Techniker ruft vorher an.|Good, then everything's booked. The technician will call beforehand.
= tschuess
A|Kann ich sonst noch etwas für Sie tun?|Is there anything else I can do for you?
U|Verneine, bedanke und verabschiede dich.|Nein danke, das war alles. Auf Wiederhören!
+ *|Vielen Dank für Ihren Anruf. Auf Wiederhören!|Thank you for calling. Goodbye!

# Termin beim Amt verschieben|B1|Du hast einen Termin beim Bürgeramt, aber du kannst nicht kommen.|Bürgeramt:m|Dein Termin ist am Montag um 9 Uhr. Verschiebe ihn auf eine andere Woche.
A|Bürgeramt Süd, Lehmann, guten Tag.|Citizens' office south, Lehmann, hello.
U|Sag, dass du deinen Termin verschieben möchtest.|Guten Tag, ich möchte meinen Termin verschieben.
+ verschieb/änder/ander/verleg/absag/nicht kommen|Ja, das ist möglich. Wann ist denn Ihr Termin?|Yes, that's possible. When is your appointment?
+ termin|Möchten Sie einen neuen Termin oder einen Termin verschieben? Verschieben, gut. Wann wäre der denn?|Would you like a new appointment or to move one? To move one, fine. When would it be?
- Worum geht es denn? Um einen Termin?|What is it about? An appointment?
U|Nenne deinen Termin: Montag, 9 Uhr.|Am Montag um neun Uhr.
+ montag & 9|Montag, neun Uhr, ja, den sehe ich. Und warum können Sie nicht?|Monday, nine o'clock, yes, I can see it. And why can't you make it?
+ montag|Am Montag, ja, neun Uhr, den sehe ich hier. Und warum können Sie nicht?|On Monday, yes, nine o'clock, I can see it here. And why can't you make it?
- An welchem Tag und um wie viel Uhr ist Ihr Termin?|On which day and at what time is your appointment?
U|Nenne einen Grund.|Ich muss an dem Tag leider arbeiten.
+ *|Verstehe. Der nächste freie Termin ist aber erst in drei Wochen, am Dienstag, dem vierzehnten, um sieben Uhr dreißig.|I see. But the next free appointment isn't for three weeks, on Tuesday the fourteenth at seven thirty.
U|Das ist sehr früh. Frag, ob es auch später geht.|Das ist sehr früh. Haben Sie auch etwas später am Tag?
+ später/nachmittag/früh/mittag/ander/abend|Später … ja, am gleichen Tag um sechzehn Uhr fünfzehn. Nehmen Sie den?|Later … yes, on the same day at a quarter past four. Will you take it?
+ ja/nehme/passt/gut|Einen Moment, ich sehe gerade, um sechzehn Uhr fünfzehn wäre auch frei. Das ist vielleicht angenehmer?|One moment, I can see that a quarter past four would be free, too. Perhaps that's more convenient?
+ nein/nicht|Dann hätte ich noch sechzehn Uhr fünfzehn am gleichen Tag.|Then I'd still have a quarter past four on the same day.
- Passt Ihnen sieben Uhr dreißig oder lieber später?|Does seven thirty suit you, or rather later?
U|Nimm den Termin an. Wiederhole Datum und Uhrzeit.|Ja, gern. Also am vierzehnten um sechzehn Uhr fünfzehn.
+ 14/16/viertel/ja/gern/nehme/passt|Richtig, Dienstag, der vierzehnte, sechzehn Uhr fünfzehn. Haben Sie noch Fragen?|Correct, Tuesday the fourteenth, a quarter past four. Do you have any questions?
- Möchten Sie diesen Termin, ja oder nein?|Would you like this appointment, yes or no?
U|Frag, welche Dokumente du mitbringen musst.|Ja, welche Dokumente muss ich mitbringen?
+ dokument/unterlagen/mitbring/papiere/brauch|Ihren Ausweis und die Bestätigung vom Vermieter. Und bitte das Formular unterschreiben.|Your ID and the confirmation from your landlord. And please sign the form.
+ nein/keine|Gut. Denken Sie bitte an Ihren Ausweis und die Bestätigung vom Vermieter.|Good. Please remember your ID and the confirmation from your landlord.
- Möchten Sie wissen, was Sie mitbringen müssen?|Would you like to know what you need to bring?
U|Bedanke dich und verabschiede dich.|Vielen Dank für Ihre Hilfe. Auf Wiederhören!
+ *|Gern geschehen, auf Wiederhören.|You're welcome, goodbye.

# Falsche Lieferung reklamieren|B1|Du hast eine schwarze Jacke bestellt, aber eine rote bekommen.|Kundenservice:m|Deine Bestellnummer ist 6 0 8 3. Du möchtest die richtige Jacke, nicht dein Geld zurück.
A|Modewelt Kundenservice, guten Tag. Worum geht es?|Modewelt customer service, hello. What is it about?
U|Erkläre das Problem.|Ich habe eine schwarze Jacke bestellt, aber eine rote bekommen.
+ falsch/rot/schwarz/farbe/jacke/reklam|Oh, das tut mir leid. Haben Sie die Bestellnummer für mich?|Oh, I'm sorry. Do you have the order number for me?
- Ist mit Ihrer Bestellung etwas nicht in Ordnung?|Is something wrong with your order?
U|Nenne die Bestellnummer: 6 0 8 3.|Ja, die Nummer ist sechs null acht drei.
+ 6083/6 0 8 3/60 83|Danke. Ich sehe es: eine Jacke in Schwarz, Größe M. Und Sie haben eine rote bekommen?|Thank you. I can see it: a jacket in black, size M. And you received a red one?
- Entschuldigung, können Sie die Nummer noch einmal langsam sagen?|Sorry, could you say the number again slowly?
U|Bestätige.|Ja, genau.
+ *|Verstehe. Möchten Sie Ihr Geld zurück oder die richtige Jacke?|I see. Would you like your money back or the correct jacket?
U|Sag, was du möchtest.|Ich möchte bitte die richtige Jacke haben.
+ geld|Kein Problem, das Geld ist in fünf Tagen auf Ihrem Konto. Bitte schicken Sie die rote Jacke zurück.|No problem, the money will be in your account in five days. Please send the red jacket back.
+ jacke/richtig/schwarz/umtausch/austausch|Gut, die schicken wir heute noch los. Die rote Jacke schicken Sie uns bitte zurück.|Good, we'll send it out today. Please send the red jacket back to us.
- Geld zurück oder eine neue Jacke?|Money back or a new jacket?
U|Frag, wer das Porto bezahlt.|Muss ich das Porto bezahlen?
+ porto/bezahl/kost/zahl/rückversand|Nein, natürlich nicht. Im Paket liegt ein Etikett, der Rückversand ist kostenlos.|No, of course not. There's a label in the parcel, returns are free.
+ *|Übrigens: Im Paket liegt ein Etikett, der Rückversand kostet Sie nichts.|By the way, there's a label in the parcel, the return won't cost you anything.
U|Frag, wann die neue Lieferung kommt.|Und wann kommt die neue Jacke an?
+ wann/lange/dauer/komm/liefer/tag|In zwei bis drei Werktagen ist sie bei Ihnen.|It'll be with you in two to three working days.
- Möchten Sie wissen, wann das Paket kommt?|Would you like to know when the parcel will arrive?
U|Bedanke dich und verabschiede dich.|Gut, vielen Dank. Auf Wiederhören!
+ *|Entschuldigen Sie noch einmal den Fehler. Auf Wiederhören!|Apologies again for the mistake. Goodbye!

# Nach einem Job fragen|B2|Du hast eine Stellenanzeige gelesen und möchtest mehr wissen.|Frau Neumann:w|Stell dich vor, frag nach Arbeitszeiten und Homeoffice. Sag, wann du anfangen kannst.
A|Firma Teckla, Personalabteilung, Neumann.|Teckla company, HR department, Neumann.
U|Stell dich vor und sag, warum du anrufst.|Guten Tag, ich rufe wegen Ihrer Stellenanzeige an und hätte ein paar Fragen.
+ stelle/anzeige/job/bewerb/position/ausschreibung|Schön, dass Sie anrufen. Erzählen Sie doch kurz: Was machen Sie zurzeit beruflich?|Good of you to call. Tell me briefly: what do you currently do for a living?
- Rufen Sie wegen einer unserer Stellen an?|Are you calling about one of our vacancies?
U|Erzähl kurz von deiner Arbeit oder Ausbildung.|Ich arbeite seit drei Jahren im Kundenservice und möchte mich weiterentwickeln.
+ *|Das klingt interessant. Und was möchten Sie über die Stelle wissen?|That sounds interesting. And what would you like to know about the position?
U|Frag nach den Arbeitszeiten.|Wie sind denn die Arbeitszeiten?
+ arbeitszeit/stunden/zeiten/uhr/gleitzeit/vollzeit/teilzeit|Wir haben achtunddreißig Stunden pro Woche und Gleitzeit. Anfangen können Sie zwischen sieben und halb zehn.|We have thirty-eight hours a week and flexitime. You can start between seven and half past nine.
+ homeoffice/zu hause/gehalt/verdien|Dazu kommen wir gleich. Zuerst zu den Zeiten: achtunddreißig Stunden pro Woche, mit Gleitzeit.|We'll come to that in a moment. First the hours: thirty-eight hours a week, with flexitime.
- Möchten Sie etwas über die Arbeitszeiten wissen?|Would you like to know something about the working hours?
U|Frag nach Homeoffice.|Besteht auch die Möglichkeit, im Homeoffice zu arbeiten?
+ homeoffice/home office/zu hause/zuhause/remote/mobil|Ja, nach der Probezeit zwei Tage pro Woche. Ab wann wären Sie denn verfügbar?|Yes, two days a week after the probationary period. When would you be available?
- Meinen Sie, ob Sie auch von zu Hause arbeiten können?|Do you mean whether you can also work from home?
U|Sag, ab wann du anfangen kannst.|Ich habe eine Kündigungsfrist von drei Monaten, also ab April.
+ sofort|Sofort, das wäre für uns natürlich ideal.|Immediately, that would be ideal for us, of course.
+ *|Das würde für uns passen. Wie gut ist denn Ihr Englisch?|That would work for us. How good is your English?
U|Antworte kurz auf die letzte Bemerkung und frag, wie du dich bewerben sollst.|Mein Englisch ist gut. Wie soll ich mich denn am besten bewerben?
+ bewerb/unterlagen/schicken/senden/mail/lebenslauf|Am besten per Mail, mit Lebenslauf und Zeugnissen, und zwar bis zum fünfzehnten.|Ideally by email, with your CV and certificates, by the fifteenth.
+ *|Gut zu wissen. Schicken Sie uns Ihre Unterlagen am besten per Mail, bis zum fünfzehnten.|Good to know. It's best to send us your documents by email, by the fifteenth.
U|Fass zusammen, bedanke und verabschiede dich.|Gut, ich schicke Ihnen meine Unterlagen bis zum fünfzehnten. Vielen Dank für das Gespräch!
+ *|Ich freue mich auf Ihre Bewerbung. Auf Wiederhören!|I look forward to your application. Goodbye!

# Vertrag kündigen und hart bleiben|B2|Du willst dein Zeitungs-Abo kündigen, aber man versucht, dich zu halten.|Leserservice:m|Kündige das Abo. Lehne alle Angebote höflich ab. Verlange eine schriftliche Bestätigung.
A|Morgenpost, Leserservice, mein Name ist Falk. Was kann ich für Sie tun?|Morgenpost, reader service, my name is Falk. What can I do for you?
U|Sag, dass du dein Abo kündigen möchtest.|Guten Tag, ich möchte mein Abonnement kündigen.
+ kündig/beend/abbestell|Oh, das ist aber schade. Darf ich fragen, warum?|Oh, that's a pity. May I ask why?
- Geht es um Ihr Abonnement?|Is it about your subscription?
U|Nenne einen Grund.|Ich habe einfach keine Zeit mehr, die Zeitung zu lesen.
+ teuer/geld/preis/kost|Beim Preis könnte ich Ihnen entgegenkommen: drei Monate zum halben Preis. Wie klingt das?|I could meet you halfway on the price: three months at half price. How does that sound?
+ zeit/lese|Dann wäre unser Wochenend-Abo ideal: nur samstags, zum halben Preis. Wie klingt das?|Then our weekend subscription would be ideal: Saturdays only, at half price. How does that sound?
+ *|Verstehe. Ich hätte da ein Angebot: drei Monate zum halben Preis. Wie klingt das?|I see. I'd have an offer for you: three months at half price. How does that sound?
U|Lehne höflich, aber klar ab.|Das ist nett, aber ich möchte trotzdem kündigen.
+ nein/nicht/trotzdem/kündig/danke/kein|Sind Sie sicher? Ich könnte noch einen Einkaufsgutschein über fünfzig Euro drauflegen.|Are you sure? I could add a shopping voucher worth fifty euros.
+ ja/gut/gern/okay|Das freut mich! Ich lege sogar noch einen Gutschein über fünfzig Euro drauf. Einverstanden? Denken Sie daran: Sie wollten eigentlich kündigen.|I'm glad! I'll even add a fifty-euro voucher. Agreed? Remember: you actually wanted to cancel.
- Möchten Sie das Angebot annehmen?|Would you like to accept the offer?
U|Bleib hart: Du möchtest wirklich kündigen.|Nein, wirklich nicht. Bitte bestätigen Sie mir die Kündigung.
+ nein/nicht/kündig/kein/bleib/danke|Na gut. Dann endet Ihr Abo am dreißigsten Juni.|All right. Then your subscription ends on the thirtieth of June.
+ ja/gern/okay|Ich notiere trotzdem erst einmal die Kündigung, das wollten Sie ja ursprünglich. Ihr Abo endet am dreißigsten Juni.|I'll note the cancellation anyway, as that's what you originally wanted. Your subscription ends on the thirtieth of June.
- Heißt das, Sie möchten kündigen?|Does that mean you want to cancel?
U|Verlange eine schriftliche Bestätigung.|Könnten Sie mir das bitte schriftlich bestätigen?
+ schriftlich/bestätig/mail/brief/post|Selbstverständlich, die Bestätigung kommt heute noch per Mail.|Of course, the confirmation will be sent by email today.
- Brauchen Sie noch etwas von mir, vielleicht etwas Schriftliches?|Do you need anything else from me, perhaps something in writing?
U|Bedanke dich und verabschiede dich.|Vielen Dank für Ihre Hilfe. Auf Wiederhören!
+ *|Schade, aber alles Gute für Sie. Auf Wiederhören!|A pity, but all the best to you. Goodbye!

# Anruf vom Paketfahrer|A2|Der Paketfahrer ruft dich an. Er findet deine Wohnung nicht.|Paketfahrer:m|Du wohnst im dritten Stock links. Du bist nicht zu Hause. Frau Maier im Erdgeschoss kann das Paket nehmen.
A|Hallo, äh, Paketdienst hier. Ich steh vor Ihrem Haus. Sind Sie da?|Hello, er, parcel service here. I'm outside your building. Are you there?
U|Sag, dass du nicht zu Hause bist.|Nein, ich bin leider nicht zu Hause.
+ nein/nicht/arbeit/unterwegs|Mist. Ich hab hier ein großes Paket für Sie. Kann das jemand annehmen?|Damn. I've got a big parcel for you here. Can someone take it?
+ ja/bin da/zu hause|Komisch, es macht keiner auf. Vielleicht kann es ein Nachbar annehmen?|Strange, nobody's opening the door. Maybe a neighbour can take it?
- Sind Sie zu Hause, ja oder nein?|Are you at home, yes or no?
U|Sag, dass deine Nachbarin, Frau Maier, es nehmen kann.|Ja, meine Nachbarin Frau Maier kann das Paket nehmen.
+ maier/meier/mayer/meyer/nachbar|Okay, und wo wohnt die?|OK, and where does she live?
- Gibt es vielleicht einen Nachbarn?|Is there a neighbour, perhaps?
U|Sag, wo Frau Maier wohnt: im Erdgeschoss.|Sie wohnt im Erdgeschoss.
+ erdgeschoss/unten/parterre|Erdgeschoss, super, dann muss ich nicht hoch. Und wie heißen Sie noch mal?|Ground floor, great, then I don't have to go up. And what was your name again?
- In welchem Stock?|On which floor?
U|Nenne deinen Namen.|Mein Name ist Novak.
+ *|Alles klar, steht hier. Ich werfe Ihnen einen Zettel in den Briefkasten.|All right, it says so here. I'll put a note in your letterbox.
U|Bedanke dich und verabschiede dich.|Super, vielen Dank! Tschüss!
+ *|Kein Ding. Schönen Tag noch!|No worries. Have a nice day!
`;
