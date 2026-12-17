// Telefonate in natürlicher Sprache: Füllwörter, Selbstkorrekturen, Nachfragen, halbe Sätze.
// Same format as telefonate.js; the 7th header field "N" marks natural speech (filter 🗣️).
window.TEL_RAW = window.TEL_RAW || [];
TEL_RAW.push(`
# Physiotherapie: ein Termin mit Hin und Her|A2|Termine|Die Mitarbeiterin sucht im Kalender und korrigiert sich mehrmals.|Physiopraxis:w|Herr Adam:m|N
A|Physiopraxis am Park, hallo?|Physiotherapy practice at the park, hello?
B|Ja, hallo, Adam hier. Ich, äh, ich brauche einen Termin für meinen [Rücken].|Yes, hello, Adam here. I, er, I need an appointment for my back.
A|Okay, Moment, ich schau mal. Also, äh, ich hätte am Dienstag was, um neun. Ach nein, stopp, da ist schon jemand.|OK, one moment, let me look. So, er, I'd have something on Tuesday at nine. Oh no, wait, someone's already got that.
B|Kein Problem.|No problem.
A|Hm, also [Mittwoch], Mittwoch um … ja, um [Viertel nach elf]. Geht das?|Hm, so Wednesday, Wednesday at … yes, at quarter past eleven. Does that work?
B|Mittwoch, hm, da muss ich eigentlich arbeiten. Haben Sie auch was am [Nachmittag]?|Wednesday, hm, I actually have to work then. Do you have anything in the afternoon, too?
A|Am Nachmittag, äh, warten Sie mal. Donnerstag um sechzehn Uhr dreißig, nee, Quatsch, [siebzehn] Uhr dreißig.|In the afternoon, er, hang on. Thursday at half past four, no, nonsense, half past five.
B|Also Donnerstag, halb sechs?|So Thursday, half past five?
A|Genau, [Donnerstag], halb sechs. Und, ach ja, bringen Sie bitte ein großes [Handtuch] mit.|Exactly, Thursday, half past five. And, oh yes, please bring a big towel.
B|Mach ich. Dann bis Donnerstag, danke!|Will do. See you on Thursday then, thanks!
? Welcher Termin gilt am Ende?|Donnerstag um 17:30 Uhr|Mittwoch um 11:15 Uhr|Donnerstag um 16:30 Uhr
? Warum passt der Mittwoch nicht?|Herr Adam muss arbeiten.|Die Praxis ist zu.|Da ist schon jemand.
? Was soll er mitbringen?|ein Handtuch|ein Rezept|Sportschuhe
! Tag|Donnerstag/Do/am Donnerstag
! Uhrzeit|17:30/17.30/halb sechs/17 Uhr 30

# Mama hat schon wieder eine neue Nummer|A2|Privat|Die Mutter ruft an, es ist laut im Hintergrund und sie redet schnell.|Mutter:w|Ben:m|N
A|Ben? Ben, hörst du mich? Ich bin's, Mama!|Ben? Ben, can you hear me? It's me, Mum!
B|Mama? Was ist das denn für eine [Nummer]?|Mum? What number is this?
A|Ja, äh, das ist meine neue. Mein altes Handy ist, also, das ist mir ins [Wasser] gefallen.|Yes, er, that's my new one. My old phone, well, I dropped it in the water.
B|Nicht schon wieder!|Not again!
A|Doch. Na ja, egal. Pass auf, wegen Sonntag: Wir essen nicht um eins, sondern schon um [zwölf], weil Tante Gabi früher [wegmuss].|Yes. Well, never mind. Listen, about Sunday: we're not eating at one but at twelve, because Aunt Gabi has to leave earlier.
B|Okay, zwölf. Soll ich was mitbringen?|OK, twelve. Shall I bring anything?
A|Nee, nee, brauchst du nicht. Oder doch, warte, bring doch bitte [Eis] mit. Vanille. Und Papa sagt gerade, äh, was? Ach so, und [Batterien], die kleinen.|No, no, you don't need to. Or actually, wait, do bring some ice cream. Vanilla. And Dad's just saying, er, what? Oh right, and batteries, the small ones.
B|Eis und Batterien. Komische Mischung.|Ice cream and batteries. Funny mix.
A|Ja, die sind für die [Fernbedienung]. Du, ich muss Schluss machen, der Bus kommt. Tschüss, mein Schatz!|Yes, they're for the remote control. Listen, I've got to go, the bus is coming. Bye, darling!
B|Tschüss, bis Sonntag!|Bye, see you on Sunday!
? Warum hat die Mutter eine neue Nummer?|Ihr Handy ist ins Wasser gefallen.|Sie hat ihr Handy verloren.|Sie hat den Anbieter gewechselt.
? Warum essen sie früher?|Die Tante muss früher gehen.|Ben muss arbeiten.|Der Bus kommt früher.
? Wofür sind die Batterien?|für die Fernbedienung|für das Handy|für eine Uhr
! Essen um|12/12 Uhr/zwölf/12:00
! Mitbringen|Eis und Batterien/Batterien und Eis/Eis, Batterien/Vanilleeis und Batterien

# Möbelhaus: Wo bleibt mein Sofa?|B1|Einkaufen & Essen|Die Mitarbeiterin ist gestresst, wird unterbrochen und sucht die Bestellung.|Möbelhaus:w|Herr Yıldız:m|N
A|Möbel Krone, Kundenservice, Moment bitte … So, jetzt. Was kann ich für Sie tun?|Möbel Krone, customer service, one moment please … Right, now. What can I do for you?
B|Guten Tag, Yıldız. Ich warte, äh, seit, na ja, seit [sechs] Wochen auf mein Sofa.|Hello, Yıldız. I've been waiting for, er, well, for six weeks for my sofa.
A|Sechs Wochen, oh. Haben Sie mal die [Auftragsnummer]?|Six weeks, oh. Do you have the order number?
B|Ja, die ist, Moment, wo hab ich's denn … hier: 3 0, 7 7, [1 5].|Yes, it's, one moment, where have I put it … here: 3 0, 7 7, 1 5.
A|3 0, 7 7, 5 1?|3 0, 7 7, 5 1?
B|Nee, am Ende [eins fünf], nicht fünf eins.|No, one five at the end, not five one.
A|Ah, sorry. Ja, also, hier steht, äh, das Sofa ist da, aber die [Füße] fehlen noch.|Ah, sorry. Yes, well, it says here, er, the sofa's here but the feet are still missing.
B|Die Füße? Das ist jetzt nicht Ihr [Ernst].|The feet? You can't be serious.
A|Doch, leider. Die sollen, warten Sie, die sollen nächste Woche [Dienstag] kommen. Dann würden wir am [Freitag] liefern.|I'm afraid so. They're supposed to, hang on, they're supposed to arrive next Tuesday. Then we'd deliver on Friday.
B|Freitag, okay. Und um wie viel Uhr so ungefähr?|Friday, OK. And at about what time?
A|Das kann ich Ihnen noch nicht sagen. Der Fahrer ruft Sie, sag ich mal, eine [Stunde] vorher an.|I can't tell you yet. The driver will call you, let's say, an hour beforehand.
B|Na gut. Aber wenn das wieder nicht klappt, dann, also dann will ich mein [Geld] zurück.|Fine. But if it doesn't work out again, then, well, then I want my money back.
A|Verstehe ich total. Ich schreib mir das auf und, äh, kümmere mich [persönlich] drum.|I totally understand. I'll write that down and, er, take care of it personally.
? Warum wurde das Sofa noch nicht geliefert?|Die Füße fehlen.|Die Farbe ist falsch.|Der Fahrer ist krank.
? Wann soll das Sofa kommen?|am Freitag|am Dienstag|in sechs Wochen
? Was hat die Mitarbeiterin falsch verstanden?|die letzten zwei Ziffern|den Namen|das Datum
! Auftragsnummer|307715/30 77 15
! Liefertag|Freitag/Fr/am Freitag

# Der Chef ruft aus dem Auto an|B1|Arbeit|Die Verbindung ist schlecht, der Chef redet schnell und verbessert sich.|Herr Vogt:m|Frau Nowak:w|N
A|Frau Nowak? Hallo? Ich sitze gerade im Auto, hören Sie mich?|Ms Nowak? Hello? I'm in the car, can you hear me?
B|Ja, aber Sie sind ganz leise, Herr Vogt.|Yes, but you're very quiet, Mr Vogt.
A|Moment … so, besser? Also, passen Sie auf. Ich schaff's nicht bis zehn, ich stehe hier im [Stau].|One moment … there, better? So, listen. I won't make it by ten, I'm stuck in traffic.
B|Oh je. Und die [Präsentation]?|Oh dear. And the presentation?
A|Ja, genau, deswegen. Könnten Sie, äh, könnten Sie schon mal [anfangen]? Die Folien liegen im Ordner … im Ordner „Messe“, nein, im Ordner „[Frühjahr]“.|Yes, exactly, that's why. Could you, er, could you get started? The slides are in the folder … in the folder "Trade fair", no, in the folder "Spring".
B|Im Ordner „Frühjahr“, okay. Bis zu welcher Folie soll ich denn …|In the folder "Spring", OK. Up to which slide should I …
A|Bis zur zehn. Oder, wissen Sie was, machen Sie ruhig bis zur [zwölf], die Zahlen [übernehme] ich dann.|Up to ten. Or, you know what, go ahead up to twelve, and then I'll take over the figures.
B|Und wenn Sie bis dahin noch nicht da sind?|And if you're not here by then?
A|Dann, äh, dann machen Sie einfach eine [Kaffeepause]. Das merkt doch keiner.|Then, er, then just have a coffee break. Nobody will notice.
B|Haha, gut. Ach, Herr Vogt, der Kunde hat gefragt, ob … hallo?|Haha, fine. Oh, Mr Vogt, the client asked whether … hello?
A|… weg … Tunnel … ich [melde] mich gleich noch mal!|… gone … tunnel … I'll call you back in a minute!
? Warum kommt Herr Vogt zu spät?|Er steht im Stau.|Er hat verschlafen.|Sein Auto ist kaputt.
? Wo sind die Folien?|im Ordner „Frühjahr“|im Ordner „Messe“|auf seinem Laptop
? Was soll Frau Nowak tun, wenn er noch nicht da ist?|eine Kaffeepause machen|die Zahlen präsentieren|den Termin absagen
! Bis Folie|12/zwölf
! Ordner|Frühjahr/Ordner Frühjahr

# Der Handwerker, der nie „ja“ sagt|B1|Wohnen|Ein Handwerker spricht in kurzen Sätzen und verschluckt die Hälfte.|Klempner Rau:m|Frau Hahn:w|N
A|Rau.|Rau.
B|Guten Tag, Hahn mein Name. Bei mir tropft der [Wasserhahn] in der Küche.|Hello, my name's Hahn. My kitchen tap is dripping.
A|Hm. Tropft der nur, oder läuft der richtig?|Hm. Is it just dripping, or is it really running?
B|Na ja, äh, erst hat er nur getropft, aber jetzt läuft's auch unten in den [Schrank].|Well, er, at first it was just dripping, but now it's running into the cupboard below, too.
A|Oh. Dann mal schnell das Wasser [abdrehen]. Unterm Becken, rechts, so ein kleines Rad.|Oh. Then turn off the water, quick. Under the sink, on the right, a little wheel.
B|Moment, ich gucke … ja, hab's. Jetzt ist es aus.|One moment, I'm looking … yes, got it. It's off now.
A|Gut. Also heute wird das nix mehr. Morgen, hm, morgen früh, so zwischen [sieben] und acht?|Good. Well, it's not going to happen today. Tomorrow, hm, tomorrow morning, between seven and eight or so?
B|So früh? Puh, na gut. Was [kostet] das denn ungefähr?|That early? Phew, all right. What will it cost, roughly?
A|Kann ich so nicht sagen. Anfahrt sind [neununddreißig] Euro, der Rest kommt drauf an.|Can't say just like that. Call-out is thirty-nine euros, the rest depends.
B|Und worauf kommt es an?|And what does it depend on?
A|Na, ob's nur die [Dichtung] ist oder der ganze Hahn. Dichtung, das sind, sagen wir, zehn Minuten.|Well, whether it's just the seal or the whole tap. The seal, that's, let's say, ten minutes.
B|Verstehe. Ich wohne in der Ringstraße [vierundsechzig], bei Hahn klingeln.|I see. I live at 64 Ringstraße, ring at Hahn.
A|Hahn mit kaputtem Hahn. Das [merk] ich mir.|Hahn with a broken tap. I'll remember that.
? Was soll Frau Hahn sofort machen?|das Wasser abdrehen|den Schrank ausräumen|die Nachbarn informieren
? Wann kommt der Klempner?|morgen früh|heute Abend|morgen Nachmittag
? Wovon hängt der Preis ab?|was genau kaputt ist|wie weit die Fahrt ist|wie spät es ist
! Anfahrt kostet|39/39 Euro/39 €
! Hausnummer|64/Ringstraße 64

# Lange Nachricht vom Vermieter|B1|Anrufbeantworter|Eine Nachricht ohne Punkt und Komma – was ist wirklich wichtig?|Herr Pohl:m|Mailbox:w|N
B|Sie haben eine neue Nachricht.|You have one new message.
A|Ja, äh, hallo, hier ist Pohl, also der [Vermieter]. Ich weiß ja nicht, ob Sie da sind, offenbar nicht, sonst würden Sie ja rangehen.|Yes, er, hello, this is Pohl, the landlord. I don't know if you're there, apparently not, otherwise you'd pick up.
A|Also, weswegen ich anrufe: Am Montag, nein, Moment, Montag ist ja Feiertag, also am [Dienstag] wird der Strom [abgestellt].|So, why I'm calling: on Monday, no, wait, Monday's a public holiday, so on Tuesday the electricity will be switched off.
A|Und zwar von neun bis, äh, hier steht [vierzehn] Uhr, kann aber auch länger dauern, Sie kennen das ja.|From nine until, er, it says two o'clock here, but it may take longer, you know how it is.
A|Das heißt, der [Aufzug] fährt dann nicht, und der Kühlschrank, na ja, einfach [zulassen], dann passiert da nix.|That means the lift won't run, and the fridge, well, just keep it closed and nothing will happen.
A|Ach so, und was ganz anderes: Ihr [Fahrrad] steht immer noch im Hausflur. Da hat sich, äh, da hat sich wieder jemand [beschwert].|Oh, and something completely different: your bike is still in the hallway. Someone has, er, someone has complained again.
A|Also, wenn Sie das bitte bis [Freitag] in den Keller stellen könnten, das wäre super.|So if you could please put it in the cellar by Friday, that would be great.
A|So, ich glaub, das war's. Ach, meine Nummer haben Sie ja. Also, schönen Tag noch, [tschüss]!|Right, I think that's it. Oh, you've got my number. So, have a nice day, bye!
? Was passiert am Dienstag?|Es gibt keinen Strom.|Es gibt kein Wasser.|Der Vermieter kommt vorbei.
? Warum nicht am Montag?|Montag ist ein Feiertag.|Montag hat er keine Zeit.|Am Montag kommt der Techniker nicht.
? Was soll man mit dem Fahrrad machen?|es in den Keller stellen|es reparieren|es im Hausflur lassen
! Strom weg von – bis|9 bis 14 Uhr/9-14 Uhr/9-14/9–14 Uhr/9–14/von 9 bis 14 Uhr/9 - 14 Uhr
! Fahrrad weg bis|Freitag/Fr/bis Freitag

# Fundbüro: Der Rucksack in der S-Bahn|B1|Reisen|Frau Lopez beschreibt ihren Rucksack, der Mitarbeiter fragt immer wieder nach.|Fundbüro:m|Frau Lopez:w|N
A|Fundbüro, Berger, Tag.|Lost property office, Berger, hello.
B|Hallo, ich, äh, ich hab gestern meinen [Rucksack] in der S-Bahn vergessen.|Hello, I, er, I left my rucksack on the S-Bahn yesterday.
A|Gestern wann so?|Yesterday at about what time?
B|Abends, so gegen, hm, gegen [neun]. In der S3.|In the evening, at around, hm, around nine. On the S3.
A|S3, Richtung?|S3, in which direction?
B|Richtung Flughafen. Nee, warten Sie, [vom] Flughafen in die Stadt.|Towards the airport. No, wait, from the airport into town.
A|Okay. Und wie sieht der aus?|OK. And what does it look like?
B|Der ist dunkelblau, so ein bisschen [kaputt] am Reißverschluss, und, äh, vorne ist ein gelber [Aufnäher] drauf.|It's dark blue, the zip is a bit broken and, er, there's a yellow patch on the front.
A|Dunkelblau, dunkelblau … wir haben hier drei blaue. Was war denn drin?|Dark blue, dark blue … we've got three blue ones here. What was in it?
B|Also, ein Laptop, meine [Brille] und, ach Gott, meine Schlüssel!|Well, a laptop, my glasses and, oh God, my keys!
A|Laptop, sagen Sie? Mit so 'nem [Katzen]-Aufkleber?|A laptop, you say? With a cat sticker?
B|Ja! Ja, genau, das ist meiner!|Yes! Yes, exactly, that's mine!
A|Na, dann Glück gehabt. Bringen Sie Ihren [Ausweis] mit, und, äh, das macht dann [fünfzehn] Euro Gebühr. Wir haben bis achtzehn Uhr auf.|Well, you're in luck then. Bring your ID, and, er, there's a fee of fifteen euros. We're open until six.
? In welche Richtung fuhr die S-Bahn?|vom Flughafen in die Stadt|zum Flughafen|zum Hauptbahnhof
? Woran erkennt der Mitarbeiter den richtigen Rucksack?|am Aufkleber auf dem Laptop|an der Farbe|am Reißverschluss
? Was muss Frau Lopez mitbringen?|ihren Ausweis|ihre Schlüssel|ihre Fahrkarte
! Gebühr|15/15 Euro/15 €/fünfzehn Euro
! Geöffnet bis|18 Uhr/18/18:00/achtzehn Uhr/6 Uhr

# Hotline mit Umwegen|B2|Service & Hotline|Die Beraterin muss mehrmals nachsehen, der Kunde verliert langsam die Geduld.|Stromanbieter:w|Herr Kuhn:m|N
A|Stadtwerke Service, Sie sprechen mit Frau Ott, was kann ich für Sie tun?|Municipal utilities service, this is Ms Ott, what can I do for you?
B|Ja, Kuhn, guten Tag. Ich hab hier eine [Nachzahlung] von, also, das kann eigentlich gar nicht sein, von [sechshundertvierzig] Euro.|Yes, Kuhn, hello. I have a back payment here of, well, this really can't be right, of six hundred and forty euros.
A|Oh, okay, das ist, äh, das ist viel. Haben Sie mal Ihre [Zählernummer] da?|Oh, OK, that is, er, that is a lot. Do you have your meter number there?
B|Ich bin jetzt schon das dritte Mal verbunden worden, und jedes Mal fragt man mich was [anderes]!|This is the third time I've been transferred, and every time I'm asked for something different!
A|Ja, das tut mir echt leid. Ich brauch die nur, weil … ah, Moment, ich [seh] Sie hier schon. Kuhn, Lerchenweg?|Yes, I'm really sorry. I only need it because … ah, one moment, I can see you here already. Kuhn, Lerchenweg?
B|Genau, Lerchenweg [elf].|That's right, 11 Lerchenweg.
A|Hm, komisch. Also hier steht ein [Zählerstand] von, äh, achtundzwanzigtausend, und im Jahr davor waren's nur zweiundzwanzig.|Hm, strange. So it says a meter reading of, er, twenty-eight thousand here, and the year before it was only twenty-two.
B|Achtundzwanzig? Nee, nee. Ich steh grad vorm Zähler, da steht [vierundzwanzig]tausend und ein paar Zerquetschte.|Twenty-eight? No, no. I'm standing in front of the meter right now, it says twenty-four thousand and a bit.
A|Ach so! Na, dann ist das [geschätzt] worden. Das machen wir, wenn keiner abgelesen hat.|Oh, I see! Well, then it was estimated. We do that when nobody has read the meter.
B|Das heißt, Sie haben sich das einfach [ausgedacht]?|So you just made it up?
A|Na ja, ausgedacht, also, hochgerechnet. Schicken Sie mir einfach ein [Foto] vom Zähler, dann korrigiere ich das, und Sie kriegen 'ne neue Rechnung.|Well, made up, I mean, extrapolated. Just send me a photo of the meter, then I'll correct it and you'll get a new bill.
B|Und die sechshundertvierzig zahl ich bis dahin [nicht].|And I won't pay the six hundred and forty until then.
A|Nee, die müssen Sie jetzt erst mal nicht zahlen, das [vermerke] ich hier.|No, you don't have to pay that for now, I'll make a note of it here.
? Warum war die Rechnung so hoch?|Der Zählerstand wurde geschätzt.|Herr Kuhn hat mehr Strom verbraucht.|Der Strompreis ist gestiegen.
? Was soll Herr Kuhn schicken?|ein Foto vom Zähler|die alte Rechnung|seine Kontonummer
? Was ärgert Herrn Kuhn am Anfang besonders?|Er wurde schon mehrmals verbunden.|Die Musik in der Warteschleife war laut.|Niemand kennt seinen Namen.
! Nachzahlung|640/640 Euro/640 €
! Echter Zählerstand (Tausend)|24/24000/24.000/vierundzwanzigtausend

# Zwei Kolleginnen und ein Missverständnis|B2|Arbeit|Schnelles Gespräch unter Kolleginnen mit Umgangssprache.|Jule:w|Tina:w|N
A|Jule, hi, sag mal, kann es sein, dass du die falsche [Datei] rausgeschickt hast?|Jule here, hi, say, could it be that you sent out the wrong file?
B|Was? Äh, nee, wieso, welche denn?|What? Er, no, why, which one?
A|Na, das Angebot für Hartmann. Da steht noch der [alte] Preis drin.|Well, the quote for Hartmann. It still has the old price in it.
B|Oh Mann. Warte, ich mach das mal kurz auf … ach du [Schande], du hast recht. Das war die Version von letzter Woche.|Oh man. Wait, I'll just open it … oh no, you're right. That was last week's version.
A|Ist ja halb so wild. Die haben noch nicht [reagiert].|It's not that bad. They haven't reacted yet.
B|Meinst du, ich soll die anrufen, oder lieber, keine Ahnung, einfach 'ne neue Mail [hinterherschicken]?|Do you think I should call them, or rather, I don't know, just send another email after it?
A|Also ich würd anrufen. Bei 'ner Mail [übersehen] die das, und dann haben wir den Salat.|Well, I'd call. With an email they'll overlook it, and then we're in a mess.
B|Stimmt auch wieder. Wie viel ist denn der [Unterschied]?|True. How big is the difference?
A|So um die achthundert. Nee, warte, [neunhundert], plus Mehrwertsteuer.|Around eight hundred. No, wait, nine hundred, plus VAT.
B|Autsch. Okay, ich ruf da sofort an. Ist der Hartmann [nett], oder muss ich mich warm anziehen?|Ouch. OK, I'll call right away. Is Hartmann nice, or do I have to brace myself?
A|Ach, der ist ganz [locker]. Aber ruf vor [zwölf] an, danach ist der immer beim Essen, und zwar ewig.|Oh, he's pretty easy-going. But call before twelve, after that he's always at lunch, and for ages.
B|Alles klar. Du hast was [gut] bei mir!|All right. I owe you one!
? Was ist das Problem?|Im Angebot steht ein alter Preis.|Das Angebot ist zu spät.|Der Kunde hat abgesagt.
? Warum soll Tina lieber anrufen?|Eine Mail könnte übersehen werden.|Der Kunde hat keine Mailadresse.|Anrufen ist billiger.
? Was bedeutet „Dann haben wir den Salat“?|Dann haben wir ein Problem.|Dann gehen wir essen.|Dann ist alles in Ordnung.
! Preisunterschied|900/900 Euro/900 €
! Anrufen vor|12 Uhr/12/12:00/zwölf Uhr/zwölf

# Nachbar in Not|A2|Privat|Der Nachbar spricht aufgeregt und lässt Sätze offen.|Herr Krug:m|Lisa:w|N
A|Lisa? Gut, dass du [rangehst]! Hier ist Krug, von oben.|Lisa? Good thing you picked up! This is Krug, from upstairs.
B|Hallo, Herr Krug. Was ist denn los?|Hello, Mr Krug. What's the matter?
A|Ich, also, ich hab mich [ausgesperrt]. Ich wollte nur kurz den Müll … und zack, Tür zu.|I, well, I've locked myself out. I just wanted to take the rubbish … and bang, the door shut.
B|Oh nein! Und der [Schlüssel]?|Oh no! And the key?
A|Na, der steckt innen. Und auf dem Herd, äh, da steht noch die [Suppe]!|Well, it's on the inside. And on the cooker, er, there's still the soup!
B|Oje. Ich hab doch Ihren [Ersatzschlüssel], oder?|Oh dear. I've got your spare key, haven't I?
A|Ja, eben, deswegen ruf ich an! Bist du zu Hause?|Yes, exactly, that's why I'm calling! Are you at home?
B|Nee, ich bin noch beim Einkaufen. Aber ich bin in, hm, in [zehn] Minuten da.|No, I'm still out shopping. But I'll be there in, hm, in ten minutes.
A|Zehn Minuten, okay. Das, das geht schon. Die Suppe ist ja nur auf [Stufe] zwei.|Ten minutes, OK. That, that's all right. The soup's only on setting two.
B|Dann warten Sie vor der Tür, ich [beeil] mich!|Then wait outside the door, I'll hurry!
A|Danke, Lisa, du bist ein [Engel]. Du kriegst auch Suppe!|Thank you, Lisa, you're an angel. You'll get some soup, too!
? Was ist passiert?|Herr Krug kommt nicht in seine Wohnung.|Herr Krug hat kein Essen.|Der Herd ist kaputt.
? Warum ruft er Lisa an?|Sie hat einen Ersatzschlüssel.|Sie kann gut kochen.|Sie kennt einen Handwerker.
? Wo ist Lisa gerade?|beim Einkaufen|zu Hause|bei der Arbeit
! Lisa kommt in (Minuten)|10/10 Minuten/zehn/zehn Minuten

# Schneller Anruf aus der Apotheke|A2|Gesundheit|Die Apothekerin hat wenig Zeit.|Apotheke:w|Herr Lang:m|N
A|Guten Tag, Rosen-Apotheke hier, äh, spreche ich mit Herrn Lang?|Hello, this is the Rosen pharmacy, er, am I speaking to Mr Lang?
B|Ja, am Apparat.|Yes, speaking.
A|Also, Ihr [Medikament] ist da. Das heißt, nein, Moment, nicht das, was der Arzt [aufgeschrieben] hat, sondern ein anderes.|So, your medicine is here. I mean, no, one moment, not the one the doctor prescribed, but a different one.
B|Ein anderes? Wieso das denn?|A different one? Why's that?
A|Ihres ist gerade nicht [lieferbar]. Aber da ist genau das Gleiche drin, nur von einer anderen [Firma].|Yours can't be supplied at the moment. But this has exactly the same thing in it, just from a different company.
B|Ach so. Und nehme ich das auch zweimal am Tag?|Oh, I see. And do I take it twice a day as well?
A|Ja, äh, nein, warten Sie, das ist stärker. Also nur [einmal], und zwar [abends] nach dem Essen.|Yes, er, no, wait, this one is stronger. So only once, in the evening after dinner.
B|Einmal abends. Gut. Wie lange haben Sie denn heute offen?|Once in the evening. Good. How long are you open today?
A|Normalerweise bis halb sieben, aber heute ist ja Samstag, also nur bis [dreizehn] Uhr.|Normally until half past six, but today's Saturday, so only until one.
B|Oh, dann muss ich [los]! Bis gleich!|Oh, then I have to go! See you soon!
? Warum bekommt Herr Lang ein anderes Medikament?|Seines ist nicht lieferbar.|Seines ist zu teuer.|Der Arzt hat sich geirrt.
? Wie oft soll er es nehmen?|einmal am Tag|zweimal am Tag|dreimal am Tag
? Warum schließt die Apotheke früher?|Es ist Samstag.|Es ist Feiertag.|Die Apothekerin ist krank.
! Geöffnet bis|13 Uhr/13/13:00/dreizehn Uhr/ein Uhr/1 Uhr
! Einnahme wann|abends/abends nach dem Essen/am Abend/einmal abends/nach dem Essen

# Beschwerde im Hotel|B2|Reisen|Frau Dorn ruft die Rezeption an, der Mitarbeiter weicht aus.|Rezeption:m|Frau Dorn:w|N
A|Rezeption, Sie sprechen mit Marco.|Reception, this is Marco speaking.
B|Ja, Dorn, Zimmer [dreihundertsieben]. Sagen Sie mal, wie lange geht das denn da unten noch mit der [Musik]?|Yes, Dorn, room three hundred and seven. Tell me, how much longer is that music down there going to go on?
A|Ach, die Hochzeit. Ja, also, das ist, äh, das müsste eigentlich bald [vorbei] sein.|Oh, the wedding. Yes, well, that, er, that should actually be over soon.
B|Was heißt denn „bald“? Es ist halb [eins]!|What does "soon" mean? It's half past twelve!
A|Na ja, die haben den Saal, glaub ich, bis [zwei] gebucht.|Well, I think they've booked the hall until two.
B|Bis zwei? Ich muss um [sechs] raus, ich hab einen Flug!|Until two? I have to be up at six, I have a flight!
A|Verstehe. Hm, ich könnte mal, also, ich könnte die bitten, ein bisschen [leiser] zu machen.|I see. Hm, I could, well, I could ask them to turn it down a bit.
B|Das hat Ihre Kollegin vor einer Stunde auch schon gesagt, und [passiert] ist gar nichts.|Your colleague said that an hour ago as well, and nothing at all happened.
A|Okay, äh, dann machen wir's so: Ich geb Ihnen ein anderes Zimmer. Im [fünften], nach hinten raus, da hören Sie garantiert nichts.|OK, er, then let's do this: I'll give you another room. On the fifth floor, at the back, you're guaranteed not to hear anything there.
B|Jetzt noch [umziehen], mitten in der Nacht? Na toll. Aber gut, besser als nichts.|Move now, in the middle of the night? Great. But fine, better than nothing.
A|Und das [Frühstück] geht natürlich aufs Haus.|And breakfast is on the house, of course.
B|Um sechs gibt's doch noch gar kein Frühstück, oder?|There's no breakfast at six yet, is there?
A|Stimmt, äh, dann lass ich Ihnen was [einpacken]. Der Marco macht das schon.|True, er, then I'll have something packed for you. Marco will sort it out.
? Warum kann Frau Dorn nicht schlafen?|Unten wird Hochzeit gefeiert.|Ihr Zimmer ist zu warm.|Die Nachbarn streiten.
? Welche Lösung gibt es am Ende?|Sie bekommt ein anderes Zimmer.|Die Feier wird beendet.|Sie bekommt ihr Geld zurück.
? Was bedeutet „geht aufs Haus“?|Es kostet nichts.|Es wird aufs Zimmer gebracht.|Es ist auf der Terrasse.
! Zimmernummer|307/Zimmer 307
! Neuer Stock|5/fünfter/5. Stock/fünfter Stock/im fünften
`);
