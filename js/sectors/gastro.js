// Branche: Gastronomie, Hotel & Tourismus
(function () {
const TOPICS = { ga_rest: '🍽️ Restaurant & Küche', ga_hotel: '🛎️ Hotel & Tourismus' };
const VOCAB = `
ga_rest|n|Reservierung|f|Reservierungen|reservation|Haben Sie eine [Reservierung]?|Do you have a reservation?
ga_rest|n|Speisekarte|f|Speisekarten|menu|Hier ist die [Speisekarte].|Here is the menu.
ga_rest|n|Tagesgericht|n|Tagesgerichte|dish of the day|Das [Tagesgericht] ist heute Gulasch.|Today's dish of the day is goulash.
ga_rest|n|Vorspeise|f|Vorspeisen|starter|Als [Vorspeise] nehme ich die Suppe.|As a starter I'll have the soup.
ga_rest|n|Hauptgang|m|Hauptgänge|main course|Der [Hauptgang] kommt gleich.|The main course is coming shortly.
ga_rest|n|Nachtisch|m|Nachtische|dessert|Möchten Sie noch einen [Nachtisch]?|Would you like a dessert?
ga_rest|n|Unverträglichkeit|f|Unverträglichkeiten|intolerance|Haben Sie eine [Unverträglichkeit]?|Do you have an intolerance?
ga_rest|n|Zutat|f|Zutaten|ingredient|Wir verwenden nur frische [Zutaten].|We only use fresh ingredients.
ga_rest|n|Trinkgeld|n|-|tip|Das [Trinkgeld] ist im Preis nicht enthalten.|The tip isn't included in the price.
ga_rest|n|Küchenchef|m|Küchenchefs|head chef|Der [Küchenchef] empfiehlt den Fisch.|The head chef recommends the fish.
ga_rest|n|Hygienevorschrift|f|Hygienevorschriften|hygiene regulation|Die [Hygienevorschriften] sind streng.|The hygiene regulations are strict.
ga_rest|n|Haltbarkeitsdatum|n|Haltbarkeitsdaten|best-before date|Das [Haltbarkeitsdatum] ist abgelaufen.|The best-before date has expired.
ga_rest|n|Gast|m|Gäste|guest|Die [Gäste] sind sehr zufrieden.|The guests are very satisfied.
ga_rest|n|Bedienung|f|-|service, waiter/waitress|Die [Bedienung] war sehr freundlich.|The service was very friendly.
ga_rest|v|servieren|to serve|Das Essen wird warm [serviert].|The food is served warm.
ga_rest|v|zubereiten|to prepare|Das Gericht wird frisch [zubereitet].|The dish is freshly prepared.
ga_rest|v|empfehlen|to recommend|Was können Sie [empfehlen]?|What can you recommend?
ga_rest|v|abräumen|to clear (the table)|Darf ich [abräumen]?|May I clear the table?
ga_rest|adj|vegan|vegan|Haben Sie auch [vegane] Gerichte?|Do you also have vegan dishes?
ga_rest|adj|glutenfrei|gluten-free|Die Nudeln sind [glutenfrei].|The pasta is gluten-free.
ga_rest|adj|ausgebucht|fully booked|Heute Abend sind wir leider [ausgebucht].|Unfortunately we're fully booked tonight.
ga_hotel|n|Rezeption|f|Rezeptionen|reception|Bitte melden Sie sich an der [Rezeption].|Please report to reception.
ga_hotel|n|Einzelzimmer|n|Einzelzimmer|single room|Ich hätte gern ein [Einzelzimmer].|I'd like a single room.
ga_hotel|n|Doppelzimmer|n|Doppelzimmer|double room|Das [Doppelzimmer] kostet 120 Euro.|The double room costs 120 euros.
ga_hotel|n|Übernachtung|f|Übernachtungen|overnight stay|Die [Übernachtung] mit Frühstück kostet 90 Euro.|An overnight stay with breakfast costs 90 euros.
ga_hotel|n|Halbpension|f|-|half board|Wir haben [Halbpension] gebucht.|We've booked half board.
ga_hotel|n|Stornierung|f|Stornierungen|cancellation|Die [Stornierung] ist bis 24 Stunden vorher kostenlos.|Cancellation is free up to 24 hours before.
ga_hotel|n|Auslastung|f|-|occupancy|Die [Auslastung] liegt im Sommer bei 95 Prozent.|Occupancy is 95 percent in summer.
ga_hotel|n|Sehenswürdigkeit|f|Sehenswürdigkeiten|sight, attraction|Welche [Sehenswürdigkeiten] empfehlen Sie?|Which sights do you recommend?
ga_hotel|n|Reiseleiter|m|Reiseleiter|tour guide|Der [Reiseleiter] spricht fünf Sprachen.|The tour guide speaks five languages.
ga_hotel|n|Pauschalreise|f|Pauschalreisen|package holiday|Wir haben eine [Pauschalreise] gebucht.|We booked a package holiday.
ga_hotel|n|Zimmerservice|m|-|room service|Der [Zimmerservice] ist rund um die Uhr erreichbar.|Room service is available around the clock.
ga_hotel|n|Kurtaxe|f|Kurtaxen|tourist tax|Die [Kurtaxe] wird vor Ort bezahlt.|The tourist tax is paid on site.
ga_hotel|n|Anreise|f|Anreisen|arrival|Bei [Anreise] erhalten Sie den Schlüssel.|You'll receive the key on arrival.
ga_hotel|n|Abreise|f|Abreisen|departure|Am Tag der [Abreise] muss das Zimmer bis elf frei sein.|On the day of departure the room must be vacated by eleven.
ga_hotel|v|einchecken|to check in|Ab 15 Uhr können Sie [einchecken].|You can check in from 3 pm.
ga_hotel|v|auschecken|to check out|Wir müssen bis elf [auschecken].|We have to check out by eleven.
ga_hotel|v|stornieren|to cancel|Ich möchte meine Buchung [stornieren].|I'd like to cancel my booking.
ga_hotel|v|buchen|to book|Ich habe zwei Nächte [gebucht].|I booked two nights.
ga_hotel|adj|barrierefrei|wheelchair-accessible|Das Hotel ist [barrierefrei].|The hotel is wheelchair-accessible.
ga_hotel|adj|inbegriffen|included|Das Frühstück ist im Preis [inbegriffen].|Breakfast is included in the price.
`;
const PHRASES = `
ga_rest|Haben Sie einen Tisch für vier Personen frei?|Do you have a table free for four people?
ga_rest|Was darf ich Ihnen bringen?|What can I bring you?
ga_rest|Hat es Ihnen geschmeckt?|Did you enjoy your meal?
ga_rest|Zusammen oder getrennt?|Together or separately?
ga_rest|Ich bin allergisch gegen Nüsse.|I'm allergic to nuts.
ga_rest|Der Fisch ist leider aus.|I'm afraid the fish is sold out.
ga_hotel|Ich habe ein Zimmer auf den Namen Meier reserviert.|I've reserved a room in the name of Meier.
ga_hotel|Ist das Frühstück inbegriffen?|Is breakfast included?
ga_hotel|Bis wann muss ich auschecken?|By when do I have to check out?
ga_hotel|Die Heizung in meinem Zimmer funktioniert nicht.|The heating in my room isn't working.
ga_hotel|Können Sie mir ein Taxi bestellen?|Can you order me a taxi?
ga_hotel|Wir wünschen Ihnen einen angenehmen Aufenthalt.|We wish you a pleasant stay.
`;
const TALKS = `
ga_rest|Gast|Was können Sie heute empfehlen?|Recommend the dish of the day: fresh trout with potatoes.|Ich kann Ihnen das Tagesgericht empfehlen: frische Forelle mit Kartoffeln.
ga_rest|Gast|Ist in dem Gericht Gluten?|Say yes, but the kitchen can prepare it gluten-free.|Ja, aber die Küche kann es Ihnen auch glutenfrei zubereiten.
ga_hotel|Gast|Ich habe ein Zimmer reserviert, aber ich komme erst um Mitternacht an.|Say no problem, the night porter will give them the key.|Kein Problem, der Nachtportier gibt Ihnen dann den Schlüssel.
ga_hotel|Rezeptionist|Wie kann ich Ihnen helfen?|Complain that your room is very loud and ask for a quieter one.|Mein Zimmer ist sehr laut. Hätten Sie vielleicht ein ruhigeres Zimmer für mich?
`;
const DIALOGS = [
 { topic: 'ga_rest', title: 'Im Restaurant bestellen', lines: `
Kellnerin: Guten Abend! Haben Sie schon gewählt?
Gast: Ja, fast. Ist in der Kürbissuppe Sahne?
Kellnerin: Ja, ein bisschen. Haben Sie eine Unverträglichkeit?
Gast: Ich vertrage keine Laktose.
Kellnerin: Dann empfehle ich Ihnen als Vorspeise lieber den Salat mit Ziegenkäse – nein, Moment, da ist auch Käse drin. Der gemischte Salat mit Kräuterdressing ist laktosefrei.
Gast: Gut, dann nehme ich den gemischten Salat. Und als Hauptgang das Tagesgericht.
Kellnerin: Das ist heute Lachs mit Gemüse und Reis. Das ist ohne Butter zubereitet, kein Problem. Und was möchten Sie trinken?
Gast: Ein stilles Wasser, bitte.`,
  qs: [['Welches Problem hat der Gast?', 'Er verträgt keine Laktose.', 'Er isst kein Fleisch.', 'Er ist allergisch gegen Nüsse.'],
       ['Was nimmt er als Vorspeise?', 'Den gemischten Salat', 'Die Kürbissuppe', 'Den Salat mit Ziegenkäse'],
       ['Was ist das Tagesgericht?', 'Lachs mit Gemüse und Reis', 'Schnitzel mit Pommes', 'Gemüsecurry']] },
 { topic: 'ga_hotel', title: 'Check-in mit Problemen', lines: `
Rezeptionist: Guten Tag und herzlich willkommen! Haben Sie reserviert?
Gast: Ja, auf den Namen Fischer, drei Nächte, ein Doppelzimmer mit Balkon.
Rezeptionist: Einen Moment … Hm, ich sehe hier ein Doppelzimmer ohne Balkon.
Gast: Das kann nicht sein. Ich habe die Bestätigung hier – mit Balkon.
Rezeptionist: Sie haben recht, entschuldigen Sie bitte den Fehler. Heute ist leider kein Zimmer mit Balkon frei. Ab morgen kann ich Ihnen eins geben, und für heute Nacht bekommen Sie zwanzig Prozent Rabatt.
Gast: Na gut, einverstanden. Ist das Frühstück inbegriffen?
Rezeptionist: Ja, Frühstück gibt es von sieben bis halb elf im Erdgeschoss. Hier ist Ihr Schlüssel, Zimmer 214.`,
  qs: [['Was hat der Gast gebucht?', 'Ein Doppelzimmer mit Balkon', 'Ein Einzelzimmer', 'Eine Suite'],
       ['Was bekommt der Gast für die erste Nacht?', 'Zwanzig Prozent Rabatt', 'Ein kostenloses Abendessen', 'Ein größeres Zimmer'],
       ['Bis wann gibt es Frühstück?', 'Bis halb elf', 'Bis zehn Uhr', 'Bis elf Uhr']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'gastro', name: '🍽️ Gastronomie & Tourismus', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
