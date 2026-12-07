// Branche: Logistik & Transport
(function () {
const TOPICS = { lo_lager: '📦 Lager & Versand', lo_trans: '🚚 Transport & Spedition' };
const VOCAB = `
lo_lager|n|Lager|n|Lager|warehouse|Die Ware liegt im [Lager].|The goods are in the warehouse.
lo_lager|n|Wareneingang|m|-|goods receipt|Im [Wareneingang] wird jede Lieferung geprüft.|Every delivery is checked at goods receipt.
lo_lager|n|Warenausgang|m|-|goods issue, dispatch|Der [Warenausgang] schließt um 16 Uhr.|Dispatch closes at 4 pm.
lo_lager|n|Palette|f|Paletten|pallet|Wir brauchen noch zehn [Paletten].|We need ten more pallets.
lo_lager|n|Gabelstapler|m|Gabelstapler|forklift|Er hat einen Führerschein für den [Gabelstapler].|He has a licence for the forklift.
lo_lager|n|Lieferschein|m|Lieferscheine|delivery note|Bitte unterschreiben Sie den [Lieferschein].|Please sign the delivery note.
lo_lager|n|Inventur|f|Inventuren|stocktaking|Am Jahresende machen wir [Inventur].|We do a stocktake at the end of the year.
lo_lager|n|Kommissionierung|f|-|order picking|Die [Kommissionierung] erfolgt mit Scannern.|Order picking is done with scanners.
lo_lager|n|Verpackung|f|Verpackungen|packaging|Die [Verpackung] war beschädigt.|The packaging was damaged.
lo_lager|n|Regal|n|Regale|shelf, rack|Die Kartons stehen im oberen [Regal].|The boxes are on the top shelf.
lo_lager|n|Lagerplatz|m|Lagerplätze|storage location|Jeder Artikel hat einen festen [Lagerplatz].|Each item has a fixed storage location.
lo_lager|n|Engpass|m|Engpässe|shortage, bottleneck|Bei Verpackungsmaterial gibt es einen [Engpass].|There is a shortage of packaging material.
lo_lager|n|Rücksendung|f|Rücksendungen|return (shipment)|Die [Rücksendungen] werden montags bearbeitet.|Returns are processed on Mondays.
lo_lager|v|einlagern|to store|Die Ware wird sofort [eingelagert].|The goods are stored immediately.
lo_lager|v|kommissionieren|to pick (orders)|Die Bestellung ist schon [kommissioniert].|The order has already been picked.
lo_lager|v|verpacken|to pack|Die Teile müssen gut [verpackt] werden.|The parts must be packed well.
lo_lager|v|scannen|to scan|Bitte [scannen] Sie jedes Paket.|Please scan every parcel.
lo_lager|v|nachbestellen|to reorder|Wir müssen Kartons [nachbestellen].|We need to reorder boxes.
lo_lager|adj|zerbrechlich|fragile|Vorsicht, der Inhalt ist [zerbrechlich]!|Careful, the contents are fragile!
lo_lager|adj|vollständig|complete|Die Lieferung war nicht [vollständig].|The delivery was not complete.
lo_trans|n|Spedition|f|Speditionen|freight forwarder|Die [Spedition] holt die Ware morgen ab.|The freight forwarder will collect the goods tomorrow.
lo_trans|n|Sendung|f|Sendungen|shipment, consignment|Ihre [Sendung] ist unterwegs.|Your shipment is on its way.
lo_trans|n|Fracht|f|Frachten|freight, cargo|Die [Fracht] wird per Schiff transportiert.|The cargo is transported by ship.
lo_trans|n|Lkw|m|Lkws|truck, lorry|Der [Lkw] steht im Stau.|The truck is stuck in traffic.
lo_trans|n|Fahrer|m|Fahrer|driver|Der [Fahrer] meldet sich eine Stunde vorher.|The driver will call an hour beforehand.
lo_trans|n|Zustellung|f|Zustellungen|delivery|Die [Zustellung] erfolgt zwischen acht und zwölf Uhr.|Delivery takes place between eight and twelve.
lo_trans|n|Lieferverzug|m|-|delivery delay|Wegen des Streiks gibt es [Lieferverzug].|There's a delivery delay because of the strike.
lo_trans|n|Zoll|m|-|customs|Die Ware hängt beim [Zoll] fest.|The goods are stuck at customs.
lo_trans|n|Frachtbrief|m|Frachtbriefe|consignment note|Der [Frachtbrief] fehlt.|The consignment note is missing.
lo_trans|n|Lieferkette|f|Lieferketten|supply chain|Die [Lieferkette] ist unterbrochen.|The supply chain is disrupted.
lo_trans|n|Tourenplanung|f|-|route planning|Die [Tourenplanung] erfolgt automatisch.|Route planning is done automatically.
lo_trans|n|Lenkzeit|f|Lenkzeiten|driving time|Der Fahrer hat seine [Lenkzeit] erreicht.|The driver has reached his driving time limit.
lo_trans|n|Abholung|f|Abholungen|collection, pickup|Die [Abholung] ist für 14 Uhr geplant.|Collection is planned for 2 pm.
lo_trans|v|zustellen|to deliver|Das Paket wurde gestern [zugestellt].|The parcel was delivered yesterday.
lo_trans|v|verladen|to load|Die Paletten werden gerade [verladen].|The pallets are being loaded right now.
lo_trans|v|abholen|to collect, to pick up|Der Fahrer kann die Ware erst morgen [abholen].|The driver can only collect the goods tomorrow.
lo_trans|v|verzollen|to clear through customs|Die Ware muss noch [verzollt] werden.|The goods still need to be cleared through customs.
lo_trans|v|verfolgen|to track|Sie können die Sendung online [verfolgen].|You can track the shipment online.
lo_trans|adj|termingerecht|on schedule|Die Lieferung kam [termingerecht].|The delivery arrived on schedule.
lo_trans|adj|verspätet|delayed|Die Sendung ist [verspätet].|The shipment is delayed.
`;
const PHRASES = `
lo_lager|Die Lieferung ist unvollständig.|The delivery is incomplete.
lo_lager|Zwei Kartons sind beschädigt angekommen.|Two boxes arrived damaged.
lo_lager|Der Artikel ist gerade nicht auf Lager.|The item is currently out of stock.
lo_lager|Bitte quittieren Sie den Empfang.|Please confirm receipt.
lo_lager|Die Ware ist versandbereit.|The goods are ready for dispatch.
lo_trans|Die Sendung hat sich leider verzögert.|Unfortunately the shipment has been delayed.
lo_trans|Wann ist mit der Zustellung zu rechnen?|When can we expect delivery?
lo_trans|Der Fahrer steht im Stau.|The driver is stuck in traffic.
lo_trans|Die Ware hängt noch beim Zoll.|The goods are still held at customs.
lo_trans|Können wir die Abholung auf morgen verschieben?|Can we postpone the collection to tomorrow?
`;
const TALKS = `
lo_lager|Lagerleiter|Warum ist die Bestellung für Müller noch nicht raus?|Say two items were missing, they arrived this morning, the order leaves today.|Zwei Artikel haben gefehlt. Sie sind heute Morgen gekommen, die Bestellung geht heute noch raus.
lo_lager|Fahrer|Wo soll ich die Paletten abstellen?|Tell him to put them at gate three next to the goods receipt.|Bitte stellen Sie sie an Tor drei neben den Wareneingang.
lo_trans|Kundin|Wo bleibt meine Lieferung?|Say the truck is in a traffic jam and will arrive about two hours late.|Der Lkw steht leider im Stau und kommt etwa zwei Stunden später.
lo_trans|Disponent|Kann dein Fahrer heute noch nach Hamburg?|Say no, he has reached his driving time; tomorrow at six is possible.|Nein, er hat seine Lenkzeit erreicht. Morgen um sechs Uhr wäre möglich.
`;
const DIALOGS = [
 { topic: 'lo_lager', title: 'Problem im Wareneingang', lines: `
Herr Klein: Frau Schuster, die Lieferung von Firma Brandt ist da, aber da stimmt etwas nicht.
Frau Schuster: Was genau?
Herr Klein: Laut Lieferschein sollten es zwölf Paletten sein. Es sind aber nur zehn. Und auf einer Palette sind drei Kartons beschädigt.
Frau Schuster: Haben Sie das auf dem Lieferschein vermerkt?
Herr Klein: Ja, der Fahrer hat es gegengezeichnet. Ich habe auch Fotos gemacht.
Frau Schuster: Sehr gut. Dann rufe ich bei Brandt an und reklamiere die fehlenden Paletten. Die beschädigten Kartons bitte nicht einlagern, sondern in den Sperrbereich stellen.
Herr Klein: Mache ich.`,
  qs: [['Wie viele Paletten sind gekommen?', 'Zehn', 'Zwölf', 'Drei'],
       ['Was hat Herr Klein gemacht?', 'Den Schaden vermerkt und Fotos gemacht', 'Die Lieferung abgelehnt', 'Den Fahrer weggeschickt'],
       ['Wohin kommen die beschädigten Kartons?', 'In den Sperrbereich', 'Ins Regal', 'Zurück auf den Lkw']] },
 { topic: 'lo_trans', title: 'Telefonat mit der Spedition', lines: `
Disponentin: Spedition Hartmann, Sie sprechen mit Frau Roth.
Herr Arslan: Guten Tag, Arslan von Firma Elektro Nord. Unsere Sendung nach Lyon sollte heute ankommen. Der Kunde hat noch nichts bekommen.
Disponentin: Einen Moment, ich schaue nach … Die Sendung hängt seit gestern beim Zoll. Es fehlt die Handelsrechnung.
Herr Arslan: Oh nein. Die habe ich doch mitgeschickt.
Disponentin: Sie war leider nicht bei den Frachtpapieren. Können Sie sie mir per E-Mail schicken? Dann leite ich sie sofort an den Zoll weiter.
Herr Arslan: Ja, sofort. Wann kann die Ware dann zugestellt werden?
Disponentin: Wenn der Zoll heute freigibt, morgen Vormittag.`,
  qs: [['Wohin geht die Sendung?', 'Nach Lyon', 'Nach Hamburg', 'Nach Mailand'],
       ['Warum hängt die Sendung beim Zoll?', 'Die Handelsrechnung fehlt.', 'Der Lkw ist kaputt.', 'Die Ware ist verboten.'],
       ['Wann kann die Ware zugestellt werden?', 'Morgen Vormittag', 'Heute Abend', 'Nächste Woche']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'log', name: '🚚 Logistik & Transport', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
