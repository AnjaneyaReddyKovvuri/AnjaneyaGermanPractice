// Branche: Finanzen, Bank & Buchhaltung
(function () {
const TOPICS = { fin_bank: '🏦 Bank & Geldanlage', fin_buch: '📊 Buchhaltung & Controlling' };
const VOCAB = `
fin_bank|n|Girokonto|n|Girokonten|current account|Ich möchte ein [Girokonto] eröffnen.|I'd like to open a current account.
fin_bank|n|Überweisung|f|Überweisungen|bank transfer|Die [Überweisung] dauert einen Werktag.|The transfer takes one working day.
fin_bank|n|Dauerauftrag|m|Daueraufträge|standing order|Die Miete zahle ich per [Dauerauftrag].|I pay the rent by standing order.
fin_bank|n|Lastschrift|f|Lastschriften|direct debit|Der Betrag wird per [Lastschrift] eingezogen.|The amount is collected by direct debit.
fin_bank|n|Kontoauszug|m|Kontoauszüge|bank statement|Prüfen Sie Ihren [Kontoauszug].|Check your bank statement.
fin_bank|n|Kredit|m|Kredite|loan|Wir brauchen einen [Kredit] für das Haus.|We need a loan for the house.
fin_bank|n|Zinssatz|m|Zinssätze|interest rate|Der [Zinssatz] ist gestiegen.|The interest rate has risen.
fin_bank|n|Tilgung|f|Tilgungen|repayment|Die monatliche [Tilgung] beträgt 500 Euro.|The monthly repayment is 500 euros.
fin_bank|n|Sicherheit|f|Sicherheiten|collateral, security|Die Bank verlangt eine [Sicherheit].|The bank requires collateral.
fin_bank|n|Bonität|f|-|creditworthiness|Ihre [Bonität] wird geprüft.|Your creditworthiness will be checked.
fin_bank|n|Aktie|f|Aktien|share, stock|Er hat in [Aktien] investiert.|He has invested in shares.
fin_bank|n|Anleihe|f|Anleihen|bond|[Anleihen] gelten als sicherer als Aktien.|Bonds are considered safer than shares.
fin_bank|n|Depot|n|Depots|securities account|Die Fonds liegen in meinem [Depot].|The funds are in my securities account.
fin_bank|n|Rendite|f|Renditen|return, yield|Die [Rendite] lag bei fünf Prozent.|The return was five percent.
fin_bank|n|Gebühr|f|Gebühren|fee|Für die Karte fällt eine [Gebühr] an.|There is a fee for the card.
fin_bank|n|Dispokredit|m|Dispokredite|overdraft|Der [Dispokredit] ist sehr teuer.|The overdraft is very expensive.
fin_bank|v|anlegen|to invest|Wie möchten Sie Ihr Geld [anlegen]?|How would you like to invest your money?
fin_bank|v|abheben|to withdraw|Ich möchte 200 Euro [abheben].|I'd like to withdraw 200 euros.
fin_bank|v|einzahlen|to deposit|Er hat das Bargeld [eingezahlt].|He deposited the cash.
fin_bank|v|sperren|to block|Bitte [sperren] Sie meine Karte!|Please block my card!
fin_bank|adj|überzogen|overdrawn|Mein Konto ist [überzogen].|My account is overdrawn.
fin_bank|adj|zinslos|interest-free|Das ist ein [zinsloses] Darlehen.|That is an interest-free loan.
fin_buch|n|Bilanz|f|Bilanzen|balance sheet|Die [Bilanz] wird zum Jahresende erstellt.|The balance sheet is drawn up at year end.
fin_buch|n|Umsatz|m|Umsätze|turnover, revenue|Der [Umsatz] ist um zehn Prozent gestiegen.|Revenue rose by ten percent.
fin_buch|n|Gewinn|m|Gewinne|profit|Der [Gewinn] ist geringer als erwartet.|The profit is lower than expected.
fin_buch|n|Verlust|m|Verluste|loss|Das Quartal endete mit einem [Verlust].|The quarter ended with a loss.
fin_buch|n|Rechnung|f|Rechnungen|invoice|Die [Rechnung] ist innerhalb von 30 Tagen fällig.|The invoice is due within 30 days.
fin_buch|n|Mahnung|f|Mahnungen|reminder (payment)|Der Kunde hat schon die zweite [Mahnung] bekommen.|The customer has already received the second reminder.
fin_buch|n|Beleg|m|Belege|receipt, voucher|Ohne [Beleg] keine Buchung.|No booking without a receipt.
fin_buch|n|Buchung|f|Buchungen|entry, booking|Die [Buchung] wurde storniert.|The entry was cancelled.
fin_buch|n|Mehrwertsteuer|f|-|VAT|Der Preis enthält 19 Prozent [Mehrwertsteuer].|The price includes 19 percent VAT.
fin_buch|n|Abschreibung|f|Abschreibungen|depreciation|Die [Abschreibung] läuft über fünf Jahre.|Depreciation runs over five years.
fin_buch|n|Jahresabschluss|m|Jahresabschlüsse|annual accounts|Der [Jahresabschluss] muss bis Juni fertig sein.|The annual accounts must be done by June.
fin_buch|n|Kostenstelle|f|Kostenstellen|cost centre|Auf welche [Kostenstelle] soll ich das buchen?|Which cost centre should I book this to?
fin_buch|n|Liquidität|f|-|liquidity|Die [Liquidität] des Unternehmens ist gesichert.|The company's liquidity is secured.
fin_buch|n|Prognose|f|Prognosen|forecast|Die [Prognose] für das nächste Jahr ist positiv.|The forecast for next year is positive.
fin_buch|n|Abweichung|f|Abweichungen|variance, deviation|Die [Abweichung] vom Budget beträgt fünf Prozent.|The variance from budget is five percent.
fin_buch|n|Steuerberater|m|Steuerberater|tax adviser|Unser [Steuerberater] kümmert sich um die Erklärung.|Our tax adviser takes care of the return.
fin_buch|v|buchen|to book, to post|Die Rechnung wurde falsch [gebucht].|The invoice was posted incorrectly.
fin_buch|v|begleichen|to settle, to pay|Bitte [begleichen] Sie den Betrag bis Monatsende.|Please settle the amount by the end of the month.
fin_buch|v|verrechnen|to offset; to miscalculate|Die Gutschrift wird mit der nächsten Rechnung [verrechnet].|The credit will be offset against the next invoice.
fin_buch|adj|fällig|due|Die Zahlung ist sofort [fällig].|The payment is due immediately.
fin_buch|adj|steuerlich|for tax purposes|Das ist [steuerlich] absetzbar.|That is tax-deductible.
fin_buch|adj|brutto|gross|Er verdient 4000 Euro [brutto].|He earns 4000 euros gross.
`;
const PHRASES = `
fin_bank|Ich möchte ein Konto eröffnen.|I'd like to open an account.
fin_bank|Meine Karte ist verloren gegangen, bitte sperren Sie sie.|My card has been lost, please block it.
fin_bank|Welche Gebühren fallen dafür an?|What fees are charged for that?
fin_bank|Wie hoch ist der effektive Jahreszins?|What is the effective annual interest rate?
fin_bank|Ich möchte das Geld möglichst sicher anlegen.|I'd like to invest the money as safely as possible.
fin_bank|Die Überweisung ist noch nicht angekommen.|The transfer hasn't arrived yet.
fin_buch|Die Rechnung ist noch offen.|The invoice is still outstanding.
fin_buch|Wir liegen zehn Prozent über dem Budget.|We're ten percent over budget.
fin_buch|Bitte reichen Sie die Belege bis Monatsende ein.|Please submit the receipts by the end of the month.
fin_buch|Der Umsatz ist im Vergleich zum Vorjahr gestiegen.|Revenue has increased compared to last year.
fin_buch|Können Sie mir die Zahlen bis Freitag schicken?|Can you send me the figures by Friday?
fin_buch|Wir müssen die Kosten senken.|We need to cut costs.
`;
const TALKS = `
fin_bank|Bankberater|Wie kann ich Ihnen helfen?|You want to open a current account and ask about the monthly fees.|Ich möchte gern ein Girokonto eröffnen. Wie hoch sind die monatlichen Gebühren?
fin_bank|Bankberaterin|Wie lange möchten Sie das Geld anlegen?|Say for about five years, and you don't want much risk.|Ungefähr fünf Jahre, und ich möchte kein großes Risiko eingehen.
fin_buch|Controllerin|Warum liegen die Reisekosten so weit über dem Plan?|Explain there were two unplanned customer visits in the USA.|Wir hatten zwei ungeplante Kundenbesuche in den USA, deshalb liegen die Reisekosten über dem Plan.
fin_buch|Lieferant|Unsere Rechnung vom März ist immer noch nicht bezahlt.|Apologise, say it was missing an order number, and promise payment this week.|Das tut mir leid. Auf der Rechnung fehlte die Bestellnummer. Wir zahlen noch diese Woche.
`;
const DIALOGS = [
 { topic: 'fin_bank', title: 'Kreditgespräch bei der Bank', lines: `
Frau Berger: Guten Tag, Herr Okafor. Sie interessieren sich für einen Kredit?
Herr Okafor: Ja, wir möchten eine Eigentumswohnung kaufen. Sie kostet dreihunderttausend Euro.
Frau Berger: Wie viel Eigenkapital können Sie einbringen?
Herr Okafor: Etwa sechzigtausend Euro.
Frau Berger: Das ist gut, das sind zwanzig Prozent. Den Rest könnten wir finanzieren. Der Zinssatz liegt aktuell bei drei Komma fünf Prozent, mit zehn Jahren Zinsbindung.
Herr Okafor: Und wie hoch wäre die monatliche Rate?
Frau Berger: Bei zwei Prozent Tilgung ungefähr elfhundert Euro. Für die Prüfung Ihrer Bonität brauche ich noch Ihre letzten drei Gehaltsabrechnungen.
Herr Okafor: Die schicke ich Ihnen morgen per E-Mail.`,
  qs: [['Was möchte Herr Okafor kaufen?', 'Eine Eigentumswohnung', 'Ein Auto', 'Aktien'],
       ['Wie viel Eigenkapital hat er?', 'Etwa 60.000 Euro', 'Etwa 300.000 Euro', 'Kein Eigenkapital'],
       ['Was braucht die Bank noch?', 'Die letzten drei Gehaltsabrechnungen', 'Einen Mietvertrag', 'Seinen Reisepass']] },
 { topic: 'fin_buch', title: 'Monatsabschluss im Controlling', lines: `
Herr Lang: Frau Petrović, haben Sie die Zahlen für Oktober schon?
Frau Petrović: Ja, fast. Der Umsatz liegt bei 1,2 Millionen, das sind acht Prozent mehr als im Vorjahr.
Herr Lang: Sehr gut. Und die Kosten?
Frau Petrović: Die Personalkosten sind im Plan. Aber die Energiekosten liegen fünfzehn Prozent über dem Budget.
Herr Lang: Hm. Woran liegt das?
Frau Petrović: Der neue Stromvertrag ist teurer, und wir haben mehr produziert. Außerdem sind noch drei Kundenrechnungen offen, zusammen etwa vierzigtausend Euro.
Herr Lang: Schicken Sie den Kunden bitte eine Mahnung. Und bereiten Sie für Freitag eine kurze Prognose bis zum Jahresende vor.`,
  qs: [['Wie hat sich der Umsatz entwickelt?', 'Plus acht Prozent zum Vorjahr', 'Minus acht Prozent', 'Unverändert'],
       ['Welche Kosten liegen über dem Budget?', 'Die Energiekosten', 'Die Personalkosten', 'Die Reisekosten'],
       ['Was soll Frau Petrović den Kunden schicken?', 'Eine Mahnung', 'Ein Angebot', 'Eine Gutschrift']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'fin', name: '🏦 Finanzen & Bank', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
