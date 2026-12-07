// Branche: Handel, Vertrieb & Kundenservice
(function () {
const TOPICS = { ha_vertrieb: '🤝 Vertrieb & Einkauf', ha_service: '☎️ Kundenservice & Reklamation' };
const VOCAB = `
ha_vertrieb|n|Angebot|n|Angebote|offer, quote|Wir schicken Ihnen bis morgen ein [Angebot].|We'll send you a quote by tomorrow.
ha_vertrieb|n|Anfrage|f|Anfragen|enquiry|Vielen Dank für Ihre [Anfrage].|Thank you for your enquiry.
ha_vertrieb|n|Bestellung|f|Bestellungen|order|Die [Bestellung] ist bei uns eingegangen.|The order has reached us.
ha_vertrieb|n|Auftragsbestätigung|f|Auftragsbestätigungen|order confirmation|Sie erhalten eine [Auftragsbestätigung] per E-Mail.|You'll receive an order confirmation by e-mail.
ha_vertrieb|n|Rabatt|m|Rabatte|discount|Ab 100 Stück gewähren wir zehn Prozent [Rabatt].|From 100 units we grant a ten percent discount.
ha_vertrieb|n|Skonto|n|Skonti|cash discount|Bei Zahlung innerhalb von zehn Tagen gibt es zwei Prozent [Skonto].|Payment within ten days earns a two percent cash discount.
ha_vertrieb|n|Lieferzeit|f|Lieferzeiten|delivery time|Die [Lieferzeit] beträgt drei Wochen.|Delivery time is three weeks.
ha_vertrieb|n|Lieferant|m|Lieferanten|supplier|Wir suchen einen neuen [Lieferanten].|We're looking for a new supplier.
ha_vertrieb|n|Zielgruppe|f|Zielgruppen|target group|Unsere [Zielgruppe] sind junge Familien.|Our target group is young families.
ha_vertrieb|n|Konkurrenz|f|-|competition|Die [Konkurrenz] ist billiger.|The competition is cheaper.
ha_vertrieb|n|Verhandlung|f|Verhandlungen|negotiation|Die [Verhandlungen] waren schwierig.|The negotiations were difficult.
ha_vertrieb|n|Stückpreis|m|Stückpreise|unit price|Der [Stückpreis] liegt bei vier Euro.|The unit price is four euros.
ha_vertrieb|n|Lagerbestand|m|Lagerbestände|stock level|Der [Lagerbestand] ist niedrig.|The stock level is low.
ha_vertrieb|n|Umsatzziel|n|Umsatzziele|sales target|Wir haben unser [Umsatzziel] erreicht.|We have reached our sales target.
ha_vertrieb|n|Neukunde|m|Neukunden|new customer|Wir haben drei [Neukunden] gewonnen.|We have won three new customers.
ha_vertrieb|v|anbieten|to offer|Wir können Ihnen einen Sonderpreis [anbieten].|We can offer you a special price.
ha_vertrieb|v|verhandeln|to negotiate|Über den Preis können wir [verhandeln].|We can negotiate the price.
ha_vertrieb|v|liefern|to deliver|Wir [liefern] innerhalb von 48 Stunden.|We deliver within 48 hours.
ha_vertrieb|v|bestellen|to order|Der Kunde hat 500 Stück [bestellt].|The customer ordered 500 units.
ha_vertrieb|adj|vorrätig|in stock|Der Artikel ist nicht mehr [vorrätig].|The item is no longer in stock.
ha_vertrieb|adj|unverbindlich|without obligation|Das Angebot ist [unverbindlich].|The offer is without obligation.
ha_vertrieb|adj|lieferbar|available|Das Modell ist ab März [lieferbar].|The model is available from March.
ha_service|n|Reklamation|f|Reklamationen|complaint (about goods)|Wir haben Ihre [Reklamation] erhalten.|We have received your complaint.
ha_service|n|Beschwerde|f|Beschwerden|complaint|Ich möchte eine [Beschwerde] einreichen.|I'd like to make a complaint.
ha_service|n|Umtausch|m|-|exchange|Ein [Umtausch] ist innerhalb von 14 Tagen möglich.|An exchange is possible within 14 days.
ha_service|n|Rückerstattung|f|Rückerstattungen|refund|Die [Rückerstattung] erfolgt auf Ihr Konto.|The refund will be made to your account.
ha_service|n|Garantie|f|Garantien|guarantee|Das Gerät hat noch [Garantie].|The device is still under guarantee.
ha_service|n|Kundennummer|f|Kundennummern|customer number|Wie lautet Ihre [Kundennummer]?|What is your customer number?
ha_service|n|Kulanz|f|-|goodwill|Aus [Kulanz] ersetzen wir das Gerät.|As a gesture of goodwill we'll replace the device.
ha_service|n|Ersatzteil|n|Ersatzteile|spare part|Das [Ersatzteil] ist bestellt.|The spare part has been ordered.
ha_service|n|Sendungsnummer|f|Sendungsnummern|tracking number|Mit der [Sendungsnummer] können Sie das Paket verfolgen.|With the tracking number you can track the parcel.
ha_service|n|Warteschleife|f|Warteschleifen|hold (phone queue)|Ich hänge seit 20 Minuten in der [Warteschleife].|I've been on hold for 20 minutes.
ha_service|n|Mangel|m|Mängel|defect|Das Gerät weist einen [Mangel] auf.|The device has a defect.
ha_service|n|Kundenzufriedenheit|f|-|customer satisfaction|Die [Kundenzufriedenheit] ist gestiegen.|Customer satisfaction has increased.
ha_service|v|reklamieren|to complain about|Ich möchte diese Lieferung [reklamieren].|I'd like to complain about this delivery.
ha_service|v|umtauschen|to exchange|Kann ich die Jacke [umtauschen]?|Can I exchange the jacket?
ha_service|v|erstatten|to refund|Wir [erstatten] Ihnen den vollen Betrag.|We'll refund you the full amount.
ha_service|v|weiterleiten|to forward, to pass on|Ich [leite] Ihr Anliegen an die Technik weiter.|I'll pass your request on to the technical team.
ha_service|v|entschuldigen|to apologize|Wir [entschuldigen] uns für die Unannehmlichkeiten.|We apologize for the inconvenience.
ha_service|adj|defekt|defective|Das Gerät ist [defekt].|The device is defective.
ha_service|adj|beschädigt|damaged|Das Paket kam [beschädigt] an.|The parcel arrived damaged.
ha_service|adj|kulant|accommodating|Die Firma war sehr [kulant].|The company was very accommodating.
`;
const PHRASES = `
ha_vertrieb|Vielen Dank für Ihre Anfrage.|Thank you for your enquiry.
ha_vertrieb|Gern schicke ich Ihnen ein unverbindliches Angebot.|I'll gladly send you a non-binding quote.
ha_vertrieb|Bei größeren Mengen können wir Ihnen einen Rabatt gewähren.|For larger quantities we can grant you a discount.
ha_vertrieb|Wie hoch ist die Lieferzeit?|What's the delivery time?
ha_vertrieb|Da kommen wir Ihnen gern entgegen.|We're happy to accommodate you there.
ha_vertrieb|Das ist unser letztes Angebot.|That is our final offer.
ha_service|Was kann ich für Sie tun?|What can I do for you?
ha_service|Das tut mir sehr leid.|I'm very sorry about that.
ha_service|Könnten Sie mir bitte Ihre Kundennummer nennen?|Could you please give me your customer number?
ha_service|Ich kümmere mich sofort darum.|I'll take care of it immediately.
ha_service|Wir schicken Ihnen kostenlos ein Ersatzgerät.|We'll send you a replacement device free of charge.
ha_service|Ich verbinde Sie mit der zuständigen Kollegin.|I'll put you through to the colleague in charge.
`;
const TALKS = `
ha_vertrieb|Kunde|Können Sie beim Preis noch etwas machen?|Offer 5 % discount if they order at least 200 units.|Wenn Sie mindestens zweihundert Stück bestellen, kann ich Ihnen fünf Prozent Rabatt geben.
ha_vertrieb|Einkäuferin|Wann können Sie liefern?|Say within two weeks after the order confirmation.|Wir können innerhalb von zwei Wochen nach der Auftragsbestätigung liefern.
ha_service|Kundin|Mein Paket ist kaputt angekommen!|Apologise and offer to send a replacement immediately.|Das tut mir sehr leid. Ich schicke Ihnen sofort kostenlos einen Ersatz.
ha_service|Kunde|Ich warte seit drei Wochen auf meine Rückerstattung.|Apologise, ask for the order number and promise to check today.|Entschuldigen Sie bitte. Können Sie mir die Bestellnummer nennen? Ich prüfe das heute noch.
`;
const DIALOGS = [
 { topic: 'ha_vertrieb', title: 'Preisverhandlung mit einem Kunden', lines: `
Herr Vogel: Frau Aydin, wir haben Ihr Angebot geprüft. Die Qualität gefällt uns, aber der Preis ist zu hoch.
Frau Aydin: Verstehe. Um welche Menge geht es denn genau?
Herr Vogel: Wir würden tausend Stück pro Quartal abnehmen.
Frau Aydin: Bei dieser Menge kann ich Ihnen acht Prozent Rabatt anbieten. Zusätzlich gibt es zwei Prozent Skonto bei Zahlung innerhalb von zehn Tagen.
Herr Vogel: Die Konkurrenz bietet uns zehn Prozent.
Frau Aydin: Das glaube ich Ihnen. Aber wir liefern innerhalb von einer Woche, die Konkurrenz braucht vier. Und der Versand ist bei uns kostenlos.
Herr Vogel: Das ist ein Argument. Gut, schicken Sie mir das überarbeitete Angebot, dann bespreche ich es mit unserer Geschäftsführung.`,
  qs: [['Was kritisiert Herr Vogel?', 'Den Preis', 'Die Qualität', 'Die Lieferzeit'],
       ['Wie viel Rabatt bietet Frau Aydin?', 'Acht Prozent', 'Zehn Prozent', 'Zwei Prozent'],
       ['Welches Argument nennt Frau Aydin?', 'Schnellere Lieferung und kostenloser Versand', 'Längere Garantie', 'Bessere Qualität als die Konkurrenz']] },
 { topic: 'ha_service', title: 'Hotline: Die Waschmaschine ist defekt', lines: `
Servicemitarbeiter: Kundenservice, mein Name ist Peters. Was kann ich für Sie tun?
Kundin: Guten Tag. Meine Waschmaschine ist erst vier Monate alt und schleudert nicht mehr.
Servicemitarbeiter: Das tut mir leid. Können Sie mir bitte Ihre Kundennummer nennen?
Kundin: Ja, das ist die 58 30 92.
Servicemitarbeiter: Danke. Das Gerät hat natürlich noch Garantie. Ich kann Ihnen einen Techniker schicken. Der nächste freie Termin wäre Donnerstag zwischen acht und zwölf Uhr.
Kundin: Donnerstag geht leider nicht, da arbeite ich. Geht es auch am Samstag?
Servicemitarbeiter: Samstag habe ich einen Termin um zehn Uhr. Die Reparatur ist für Sie kostenlos.
Kundin: Perfekt, dann nehme ich Samstag.`,
  qs: [['Was ist das Problem?', 'Die Waschmaschine schleudert nicht mehr.', 'Die Maschine wurde nicht geliefert.', 'Die Rechnung ist falsch.'],
       ['Wie alt ist das Gerät?', 'Vier Monate', 'Vier Jahre', 'Zwei Wochen'],
       ['Wann kommt der Techniker?', 'Am Samstag um zehn', 'Am Donnerstag', 'Am Montag um acht']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'handel', name: '🛒 Handel & Kundenservice', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
