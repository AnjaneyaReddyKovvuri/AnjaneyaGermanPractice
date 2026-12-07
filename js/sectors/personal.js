// Branche: Personal, Bewerbung & Arbeitsrecht
(function () {
const TOPICS = { hr_bew: '📝 Bewerbung & Vorstellungsgespräch', hr_arb: '📄 Arbeitsvertrag & Personal' };
const VOCAB = `
hr_bew|n|Bewerbung|f|Bewerbungen|application|Vielen Dank für Ihre [Bewerbung].|Thank you for your application.
hr_bew|n|Lebenslauf|m|Lebensläufe|CV, résumé|Bitte schicken Sie uns Ihren [Lebenslauf].|Please send us your CV.
hr_bew|n|Anschreiben|n|Anschreiben|cover letter|Das [Anschreiben] sollte eine Seite lang sein.|The cover letter should be one page long.
hr_bew|n|Stellenanzeige|f|Stellenanzeigen|job advertisement|Ich habe Ihre [Stellenanzeige] online gesehen.|I saw your job advertisement online.
hr_bew|n|Vorstellungsgespräch|n|Vorstellungsgespräche|job interview|Ich bin zu einem [Vorstellungsgespräch] eingeladen.|I've been invited to a job interview.
hr_bew|n|Arbeitszeugnis|n|Arbeitszeugnisse|employment reference|Das [Arbeitszeugnis] ist sehr gut.|The reference is very good.
hr_bew|n|Gehaltsvorstellung|f|Gehaltsvorstellungen|salary expectation|Was ist Ihre [Gehaltsvorstellung]?|What is your salary expectation?
hr_bew|n|Berufserfahrung|f|-|work experience|Sie hat fünf Jahre [Berufserfahrung].|She has five years of work experience.
hr_bew|n|Stärke|f|Stärken|strength|Was sind Ihre größten [Stärken]?|What are your greatest strengths?
hr_bew|n|Schwäche|f|Schwächen|weakness|Nennen Sie eine [Schwäche].|Name a weakness.
hr_bew|n|Weiterbildung|f|Weiterbildungen|further training|Die Firma bezahlt die [Weiterbildung].|The company pays for the further training.
hr_bew|n|Kenntnis|f|Kenntnisse|knowledge, skill|Sie hat gute [Kenntnisse] in Python.|She has good knowledge of Python.
hr_bew|n|Absage|f|Absagen|rejection|Leider habe ich eine [Absage] bekommen.|Unfortunately I've received a rejection.
hr_bew|n|Zusage|f|Zusagen|acceptance, job offer|Ich habe die [Zusage] bekommen!|I got the job offer!
hr_bew|v|bewerben|to apply|Ich habe mich als Entwicklerin [beworben].|I applied as a developer.
hr_bew|v|einstellen|to hire|Wir möchten Sie gern [einstellen].|We'd like to hire you.
hr_bew|v|vorstellen|to introduce|Bitte [stellen] Sie sich kurz vor.|Please introduce yourself briefly.
hr_bew|adj|belastbar|resilient, able to work under pressure|Sie ist sehr [belastbar].|She works well under pressure.
hr_bew|adj|teamfähig|able to work in a team|Wir suchen [teamfähige] Mitarbeiter.|We're looking for team players.
hr_bew|adj|zuverlässig|reliable|Er ist absolut [zuverlässig].|He's absolutely reliable.
hr_arb|n|Arbeitsvertrag|m|Arbeitsverträge|employment contract|Der [Arbeitsvertrag] ist befristet.|The employment contract is fixed-term.
hr_arb|n|Probezeit|f|Probezeiten|probation period|Die [Probezeit] dauert sechs Monate.|The probation period lasts six months.
hr_arb|n|Bruttogehalt|n|Bruttogehälter|gross salary|Das [Bruttogehalt] beträgt 60.000 Euro im Jahr.|The gross salary is 60,000 euros a year.
hr_arb|n|Gehaltsabrechnung|f|Gehaltsabrechnungen|payslip|Auf der [Gehaltsabrechnung] stehen alle Abzüge.|All deductions are listed on the payslip.
hr_arb|n|Urlaubsanspruch|m|Urlaubsansprüche|holiday entitlement|Der [Urlaubsanspruch] beträgt 30 Tage.|The holiday entitlement is 30 days.
hr_arb|n|Arbeitszeit|f|Arbeitszeiten|working hours|Die [Arbeitszeit] ist flexibel.|Working hours are flexible.
hr_arb|n|Elternzeit|f|-|parental leave|Er nimmt sechs Monate [Elternzeit].|He's taking six months of parental leave.
hr_arb|n|Betriebsrat|m|Betriebsräte|works council|Der [Betriebsrat] muss zustimmen.|The works council must agree.
hr_arb|n|Kündigung|f|Kündigungen|dismissal, resignation|Er hat die [Kündigung] eingereicht.|He has handed in his resignation.
hr_arb|n|Abfindung|f|Abfindungen|severance pay|Sie bekommt eine [Abfindung].|She is receiving severance pay.
hr_arb|n|Gehaltserhöhung|f|Gehaltserhöhungen|pay rise|Ich möchte über eine [Gehaltserhöhung] sprechen.|I'd like to talk about a pay rise.
hr_arb|n|Mitarbeitergespräch|n|Mitarbeitergespräche|performance review|Das jährliche [Mitarbeitergespräch] ist nächste Woche.|The annual performance review is next week.
hr_arb|n|Homeoffice|n|-|working from home|Ich arbeite zwei Tage pro Woche im [Homeoffice].|I work from home two days a week.
hr_arb|n|Krankmeldung|f|Krankmeldungen|notification of sickness|Die [Krankmeldung] muss am ersten Tag erfolgen.|Sickness must be reported on the first day.
hr_arb|v|befristen|to limit (in time)|Der Vertrag ist auf zwei Jahre [befristet].|The contract is limited to two years.
hr_arb|v|kündigen|to resign; to dismiss|Sie hat zum Monatsende [gekündigt].|She resigned at the end of the month.
hr_arb|v|verlängern|to extend|Der Vertrag wurde [verlängert].|The contract was extended.
hr_arb|adj|unbefristet|permanent, open-ended|Ich habe einen [unbefristeten] Vertrag.|I have a permanent contract.
hr_arb|adj|sozialversicherungspflichtig|subject to social security|Die Stelle ist [sozialversicherungspflichtig].|The position is subject to social security contributions.
hr_arb|adj|tariflich|according to collective agreement|Die Bezahlung erfolgt [tariflich].|Pay is according to the collective agreement.
`;
const PHRASES = `
hr_bew|Ich habe Ihre Stellenanzeige mit großem Interesse gelesen.|I read your job advertisement with great interest.
hr_bew|Ich bringe fünf Jahre Berufserfahrung mit.|I bring five years of work experience.
hr_bew|Meine Gehaltsvorstellung liegt bei 65.000 Euro brutto im Jahr.|My salary expectation is 65,000 euros gross a year.
hr_bew|Ich könnte zum ersten April anfangen.|I could start on the first of April.
hr_bew|Wie sieht ein typischer Arbeitstag bei Ihnen aus?|What does a typical working day look like with you?
hr_bew|Ich freue mich darauf, von Ihnen zu hören.|I look forward to hearing from you.
hr_arb|Ich möchte gern über mein Gehalt sprechen.|I'd like to talk about my salary.
hr_arb|Ich habe noch zwölf Urlaubstage.|I have twelve days of holiday left.
hr_arb|Ich bin heute krank und kann nicht kommen.|I'm sick today and can't come in.
hr_arb|Kann ich zwei Tage pro Woche im Homeoffice arbeiten?|Can I work from home two days a week?
hr_arb|Die Probezeit ist erfolgreich beendet.|The probation period has been successfully completed.
`;
const TALKS = `
hr_bew|Personalleiterin|Erzählen Sie doch ein bisschen über sich.|Say you're a software developer with six years of experience, currently in Munich, specialised in cloud.|Ich bin Softwareentwickler mit sechs Jahren Berufserfahrung. Zurzeit arbeite ich in München und bin auf Cloud-Lösungen spezialisiert.
hr_bew|Abteilungsleiter|Warum möchten Sie zu uns wechseln?|Say you want more responsibility and find the company's products exciting.|Ich möchte mehr Verantwortung übernehmen, und ich finde Ihre Produkte sehr spannend.
hr_bew|Personalreferent|Was ist Ihre größte Schwäche?|Say you used to have trouble delegating, but you're working on it.|Früher fiel es mir schwer, Aufgaben abzugeben, aber daran arbeite ich gezielt.
hr_arb|Chefin|Worüber möchten Sie mit mir sprechen?|Ask for a pay rise because you've taken on team leadership.|Ich möchte über eine Gehaltserhöhung sprechen, da ich inzwischen die Teamleitung übernommen habe.
`;
const DIALOGS = [
 { topic: 'hr_bew', title: 'Das Vorstellungsgespräch', lines: `
Frau Krause: Herzlich willkommen, Herr Singh. Haben Sie gut zu uns gefunden?
Herr Singh: Ja, danke, ohne Probleme.
Frau Krause: Schön. Erzählen Sie uns doch bitte zuerst etwas über Ihren beruflichen Werdegang.
Herr Singh: Gern. Ich habe in Hyderabad Informatik studiert und dann vier Jahre bei einem Softwarehaus gearbeitet. Seit zwei Jahren bin ich in Stuttgart als Backend-Entwickler tätig.
Frau Krause: Warum möchten Sie wechseln?
Herr Singh: Ich möchte mehr Verantwortung übernehmen, zum Beispiel in der Architektur. In meiner jetzigen Firma ist das leider nicht möglich.
Frau Krause: Verstehe. Und wann könnten Sie bei uns anfangen?
Herr Singh: Ich habe drei Monate Kündigungsfrist, also frühestens am ersten Juli.
Frau Krause: Gut. Haben Sie noch Fragen an uns?
Herr Singh: Ja – wie groß ist das Team, und gibt es die Möglichkeit, im Homeoffice zu arbeiten?`,
  qs: [['Wo hat Herr Singh studiert?', 'In Hyderabad', 'In Stuttgart', 'In München'],
       ['Warum möchte er wechseln?', 'Er möchte mehr Verantwortung übernehmen.', 'Er möchte mehr Geld verdienen.', 'Er zieht um.'],
       ['Wann kann er frühestens anfangen?', 'Am ersten Juli', 'Sofort', 'In sechs Monaten']] },
 { topic: 'hr_arb', title: 'Gehaltsgespräch', lines: `
Herr Engel: Frau Popescu, Sie wollten mit mir über Ihr Gehalt sprechen.
Frau Popescu: Ja. Seit einem Jahr leite ich das Projektteam mit sechs Personen. Mein Gehalt hat sich aber nicht verändert.
Herr Engel: Das stimmt, und wir sind mit Ihrer Arbeit sehr zufrieden. An welche Größenordnung haben Sie gedacht?
Frau Popescu: Ich habe mich informiert. Für eine Teamleitung ist ein Gehalt von etwa achtundsiebzigtausend Euro üblich. Das wären zehn Prozent mehr.
Herr Engel: Zehn Prozent sind dieses Jahr schwierig. Ich könnte Ihnen sechs Prozent anbieten und zusätzlich eine Weiterbildung zur Führungskraft.
Frau Popescu: Können wir dann im Herbst noch einmal darüber sprechen?
Herr Engel: Einverstanden. Das halten wir schriftlich fest.`,
  qs: [['Was macht Frau Popescu seit einem Jahr?', 'Sie leitet ein Projektteam.', 'Sie arbeitet in Teilzeit.', 'Sie ist im Homeoffice.'],
       ['Wie viel mehr Gehalt möchte sie?', 'Zehn Prozent', 'Sechs Prozent', 'Zwanzig Prozent'],
       ['Was bietet Herr Engel zusätzlich an?', 'Eine Weiterbildung zur Führungskraft', 'Mehr Urlaub', 'Einen Firmenwagen']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'hr', name: '👥 Personal & Bewerbung', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
