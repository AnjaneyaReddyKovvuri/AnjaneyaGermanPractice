// Branche: Recht & Verwaltung
(function () {
const TOPICS = { re_recht: '⚖️ Recht & Verträge', re_amt: '🏛️ Behörden & Verwaltung' };
const VOCAB = `
re_recht|n|Vertrag|m|Verträge|contract|Der [Vertrag] läuft zwei Jahre.|The contract runs for two years.
re_recht|n|Klausel|f|Klauseln|clause|Diese [Klausel] ist unwirksam.|This clause is invalid.
re_recht|n|Kündigungsfrist|f|Kündigungsfristen|notice period|Die [Kündigungsfrist] beträgt drei Monate.|The notice period is three months.
re_recht|n|Haftung|f|-|liability|Die [Haftung] ist auf 10.000 Euro begrenzt.|Liability is limited to 10,000 euros.
re_recht|n|Gewährleistung|f|-|warranty|Die [Gewährleistung] beträgt zwei Jahre.|The warranty is two years.
re_recht|n|Anwalt|m|Anwälte|lawyer|Sie sollten einen [Anwalt] einschalten.|You should involve a lawyer.
re_recht|n|Klage|f|Klagen|lawsuit|Er hat [Klage] eingereicht.|He has filed a lawsuit.
re_recht|n|Gericht|n|Gerichte|court|Das [Gericht] hat entschieden.|The court has decided.
re_recht|n|Urteil|n|Urteile|verdict, judgment|Gegen das [Urteil] kann man Berufung einlegen.|One can appeal against the verdict.
re_recht|n|Vergleich|m|Vergleiche|settlement|Die Parteien einigten sich auf einen [Vergleich].|The parties agreed on a settlement.
re_recht|n|Vollmacht|f|Vollmachten|power of attorney|Ohne [Vollmacht] darf er nicht unterschreiben.|Without power of attorney he may not sign.
re_recht|n|Datenschutz|m|-|data protection|Der [Datenschutz] muss eingehalten werden.|Data protection must be complied with.
re_recht|n|Schadensersatz|m|-|damages, compensation|Sie fordert [Schadensersatz].|She is claiming damages.
re_recht|n|Verstoß|m|Verstöße|violation|Das ist ein [Verstoß] gegen den Vertrag.|That is a breach of contract.
re_recht|n|Frist|f|Fristen|deadline, time limit|Die [Frist] für den Widerspruch beträgt einen Monat.|The time limit for objection is one month.
re_recht|v|kündigen|to terminate, to cancel|Er hat den Vertrag fristgerecht [gekündigt].|He terminated the contract on time.
re_recht|v|unterzeichnen|to sign|Der Vertrag wurde gestern [unterzeichnet].|The contract was signed yesterday.
re_recht|v|haften|to be liable|Wer [haftet] für den Schaden?|Who is liable for the damage?
re_recht|v|verklagen|to sue|Der Kunde will uns [verklagen].|The customer wants to sue us.
re_recht|adj|rechtsverbindlich|legally binding|Die Zusage ist [rechtsverbindlich].|The commitment is legally binding.
re_recht|adj|unwirksam|invalid, void|Die Kündigung ist [unwirksam].|The termination is invalid.
re_recht|adj|fristgerecht|on time, within the deadline|Bitte zahlen Sie [fristgerecht].|Please pay on time.
re_amt|n|Behörde|f|Behörden|authority, agency|Die [Behörde] hat den Antrag abgelehnt.|The authority rejected the application.
re_amt|n|Antrag|m|Anträge|application|Den [Antrag] können Sie online stellen.|You can submit the application online.
re_amt|n|Formular|n|Formulare|form|Bitte füllen Sie das [Formular] aus.|Please fill in the form.
re_amt|n|Bescheid|m|Bescheide|official notice, decision|Den [Bescheid] bekommen Sie per Post.|You'll receive the decision by post.
re_amt|n|Widerspruch|m|Widersprüche|objection, appeal|Gegen den Bescheid können Sie [Widerspruch] einlegen.|You can lodge an objection against the decision.
re_amt|n|Aufenthaltstitel|m|Aufenthaltstitel|residence permit|Ihr [Aufenthaltstitel] läuft im Mai ab.|Your residence permit expires in May.
re_amt|n|Anmeldung|f|Anmeldungen|registration (of address)|Für die [Anmeldung] brauchen Sie eine Wohnungsgeberbestätigung.|For registration you need a landlord's confirmation.
re_amt|n|Nachweis|m|Nachweise|proof, evidence|Bitte legen Sie einen [Nachweis] über Ihr Einkommen vor.|Please provide proof of your income.
re_amt|n|Sachbearbeiter|m|Sachbearbeiter|case worker, clerk|Ihr [Sachbearbeiter] ist heute nicht im Haus.|Your case worker is not in today.
re_amt|n|Aktenzeichen|n|Aktenzeichen|file reference number|Bitte geben Sie immer Ihr [Aktenzeichen] an.|Please always quote your file reference.
re_amt|n|Beglaubigung|f|Beglaubigungen|certification|Für die [Beglaubigung] zahlen Sie zehn Euro.|You pay ten euros for the certification.
re_amt|n|Steuererklärung|f|Steuererklärungen|tax return|Die [Steuererklärung] muss bis Juli abgegeben werden.|The tax return must be submitted by July.
re_amt|n|Bearbeitungszeit|f|Bearbeitungszeiten|processing time|Die [Bearbeitungszeit] beträgt sechs Wochen.|The processing time is six weeks.
re_amt|n|Unterlage|f|Unterlagen|document|Bitte bringen Sie alle [Unterlagen] mit.|Please bring all documents with you.
re_amt|v|beantragen|to apply for|Ich möchte ein Visum [beantragen].|I'd like to apply for a visa.
re_amt|v|einreichen|to submit|Sie müssen die Unterlagen bis Freitag [einreichen].|You must submit the documents by Friday.
re_amt|v|genehmigen|to approve|Der Antrag wurde [genehmigt].|The application was approved.
re_amt|v|verlängern|to extend, to renew|Ich muss meinen Pass [verlängern].|I need to renew my passport.
re_amt|adj|zuständig|responsible, competent|Welches Amt ist dafür [zuständig]?|Which office is responsible for that?
re_amt|adj|beglaubigt|certified|Wir brauchen eine [beglaubigte] Kopie.|We need a certified copy.
re_amt|adj|gültig|valid|Ihr Ausweis ist nicht mehr [gültig].|Your ID is no longer valid.
`;
const PHRASES = `
re_recht|Ich möchte den Vertrag fristgerecht kündigen.|I'd like to terminate the contract on time.
re_recht|Das steht so nicht im Vertrag.|That's not what the contract says.
re_recht|Bitte bestätigen Sie mir die Kündigung schriftlich.|Please confirm the termination in writing.
re_recht|Wir behalten uns rechtliche Schritte vor.|We reserve the right to take legal action.
re_recht|Ich lasse das von meinem Anwalt prüfen.|I'll have my lawyer check that.
re_amt|Welche Unterlagen muss ich mitbringen?|Which documents do I need to bring?
re_amt|Ich habe einen Termin um zehn Uhr.|I have an appointment at ten o'clock.
re_amt|Wie lange dauert die Bearbeitung?|How long does processing take?
re_amt|Ich möchte Widerspruch gegen den Bescheid einlegen.|I'd like to lodge an objection against the decision.
re_amt|Wer ist dafür zuständig?|Who is responsible for that?
re_amt|Können Sie mir das bitte schriftlich geben?|Can you please give me that in writing?
`;
const TALKS = `
re_amt|Sachbearbeiterin|Was kann ich für Sie tun?|You want to extend your residence permit, which expires next month.|Ich möchte meinen Aufenthaltstitel verlängern. Er läuft nächsten Monat ab.
re_amt|Sachbearbeiter|Leider fehlt noch der Nachweis über Ihr Einkommen.|Ask whether you can send the payslips by e-mail.|Kann ich Ihnen die Gehaltsabrechnungen per E-Mail schicken?
re_recht|Vermieter|Sie haben die Wohnung zu spät gekündigt.|Say you sent the termination on time on 30 March by registered letter.|Ich habe die Kündigung fristgerecht am 30. März per Einschreiben geschickt.
re_recht|Kundin|Kann ich den Vertrag sofort kündigen?|Explain the notice period is three months to the end of the month.|Die Kündigungsfrist beträgt drei Monate zum Monatsende.
`;
const DIALOGS = [
 { topic: 're_amt', title: 'Bei der Ausländerbehörde', lines: `
Frau Neumann: Guten Morgen. Ihr Name und Ihr Aktenzeichen, bitte?
Herr Reddy: Guten Morgen, mein Name ist Reddy. Das Aktenzeichen ist AB 4711.
Frau Neumann: Danke. Sie möchten Ihren Aufenthaltstitel verlängern?
Herr Reddy: Genau. Er läuft Ende des Monats ab. Ich habe alle Unterlagen dabei: Pass, Arbeitsvertrag, Mietvertrag und die Gehaltsabrechnungen.
Frau Neumann: Sehr gut. Ich sehe, die Krankenversicherungsbescheinigung fehlt noch.
Herr Reddy: Oh, die habe ich vergessen. Kann ich sie nachreichen?
Frau Neumann: Ja, schicken Sie sie bitte innerhalb von zwei Wochen per Post oder E-Mail. Bis zur Entscheidung bekommen Sie eine Fiktionsbescheinigung – damit dürfen Sie weiter arbeiten.
Herr Reddy: Wunderbar, vielen Dank.`,
  qs: [['Was möchte Herr Reddy?', 'Seinen Aufenthaltstitel verlängern', 'Sich ummelden', 'Einen Pass beantragen'],
       ['Welches Dokument fehlt?', 'Die Krankenversicherungsbescheinigung', 'Der Arbeitsvertrag', 'Der Mietvertrag'],
       ['Was erlaubt die Fiktionsbescheinigung?', 'Weiter zu arbeiten', 'Ins Ausland zu reisen', 'Eine Wohnung zu kaufen']] },
 { topic: 're_recht', title: 'Ärger mit dem Mobilfunkvertrag', lines: `
Kundin: Guten Tag, ich möchte meinen Handyvertrag kündigen.
Mitarbeiter: Gerne. Darf ich fragen, warum?
Kundin: Ich habe seit zwei Monaten fast kein Netz in meiner Wohnung. Ich habe mich schon dreimal beschwert.
Mitarbeiter: Das tut mir leid. Ihr Vertrag läuft allerdings noch bis Oktober.
Kundin: Das weiß ich. Aber Sie erbringen die vereinbarte Leistung nicht. Deshalb möchte ich außerordentlich kündigen.
Mitarbeiter: Ich verstehe. Ich leite das an die Rechtsabteilung weiter. Sie bekommen innerhalb von einer Woche eine schriftliche Antwort.
Kundin: Bitte bestätigen Sie mir auch den Eingang meiner Kündigung schriftlich.`,
  qs: [['Warum will die Kundin kündigen?', 'Sie hat zu Hause fast kein Netz.', 'Der Vertrag ist zu teuer.', 'Sie zieht ins Ausland.'],
       ['Bis wann läuft der Vertrag?', 'Bis Oktober', 'Bis Ende des Monats', 'Noch zwei Jahre'],
       ['Was passiert jetzt?', 'Die Rechtsabteilung antwortet innerhalb einer Woche schriftlich.', 'Der Vertrag endet sofort.', 'Die Kundin bekommt ein neues Handy.']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'recht', name: '⚖️ Recht & Behörden', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
