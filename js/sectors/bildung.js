// Branche: Bildung, Soziales & Forschung
(function () {
const TOPICS = { bi_schule: '🎓 Schule, Kita & Hochschule', bi_forschung: '🔬 Forschung & Wissenschaft' };
const VOCAB = `
bi_schule|n|Elternabend|m|Elternabende|parents' evening|Der [Elternabend] ist am Dienstag.|Parents' evening is on Tuesday.
bi_schule|n|Zeugnis|n|Zeugnisse|school report|Sie hat ein gutes [Zeugnis] bekommen.|She got a good school report.
bi_schule|n|Note|f|Noten|grade, mark|Er hat eine schlechte [Note] in Mathe.|He has a bad grade in maths.
bi_schule|n|Kita|f|Kitas|daycare centre|Unser Sohn geht in die [Kita].|Our son goes to daycare.
bi_schule|n|Erzieherin|f|Erzieherinnen|nursery teacher|Die [Erzieherin] spielt mit den Kindern.|The nursery teacher is playing with the children.
bi_schule|n|Lehrplan|m|Lehrpläne|curriculum|Das steht nicht im [Lehrplan].|That's not in the curriculum.
bi_schule|n|Hausaufgabe|f|Hausaufgaben|homework|Hast du deine [Hausaufgaben] gemacht?|Have you done your homework?
bi_schule|n|Förderung|f|-|support, funding|Das Kind braucht zusätzliche [Förderung].|The child needs additional support.
bi_schule|n|Studiengang|m|Studiengänge|degree programme|Welchen [Studiengang] hast du gewählt?|Which degree programme did you choose?
bi_schule|n|Semester|n|Semester|semester|Sie ist im dritten [Semester].|She's in her third semester.
bi_schule|n|Vorlesung|f|Vorlesungen|lecture|Die [Vorlesung] fällt heute aus.|The lecture is cancelled today.
bi_schule|n|Prüfung|f|Prüfungen|exam|Die [Prüfung] ist im Juli.|The exam is in July.
bi_schule|n|Abschluss|m|Abschlüsse|degree, qualification|Sein [Abschluss] wird in Deutschland anerkannt.|His degree is recognized in Germany.
bi_schule|n|Stipendium|n|Stipendien|scholarship|Sie hat ein [Stipendium] bekommen.|She received a scholarship.
bi_schule|n|Ausbildung|f|Ausbildungen|vocational training|Er macht eine [Ausbildung] zum Elektriker.|He's training as an electrician.
bi_schule|v|anerkennen|to recognize|Der Abschluss wurde [anerkannt].|The degree was recognized.
bi_schule|v|einschreiben|to enrol|Ich habe mich für Informatik [eingeschrieben].|I enrolled in computer science.
bi_schule|v|bestehen|to pass (exam)|Sie hat die Prüfung [bestanden].|She passed the exam.
bi_schule|v|durchfallen|to fail (exam)|Er ist durch die Prüfung [durchgefallen].|He failed the exam.
bi_schule|adj|schulpflichtig|of school age|Das Kind ist noch nicht [schulpflichtig].|The child is not yet of school age.
bi_schule|adj|zweisprachig|bilingual|Die Kinder wachsen [zweisprachig] auf.|The children are growing up bilingual.
bi_forschung|n|Forschung|f|-|research|Sie arbeitet in der [Forschung].|She works in research.
bi_forschung|n|Studie|f|Studien|study|Eine neue [Studie] zeigt das Gegenteil.|A new study shows the opposite.
bi_forschung|n|Hypothese|f|Hypothesen|hypothesis|Die [Hypothese] wurde bestätigt.|The hypothesis was confirmed.
bi_forschung|n|Versuch|m|Versuche|experiment|Der [Versuch] muss wiederholt werden.|The experiment has to be repeated.
bi_forschung|n|Ergebnis|n|Ergebnisse|result|Die [Ergebnisse] sind eindeutig.|The results are clear.
bi_forschung|n|Datensatz|m|Datensätze|data set|Der [Datensatz] ist unvollständig.|The data set is incomplete.
bi_forschung|n|Stichprobe|f|Stichproben|sample|Die [Stichprobe] ist zu klein.|The sample is too small.
bi_forschung|n|Fachzeitschrift|f|Fachzeitschriften|academic journal|Der Artikel erscheint in einer [Fachzeitschrift].|The article is appearing in an academic journal.
bi_forschung|n|Doktorarbeit|f|Doktorarbeiten|doctoral thesis|Er schreibt an seiner [Doktorarbeit].|He's writing his doctoral thesis.
bi_forschung|n|Fördermittel|n|Fördermittel|funding, grant|Wir haben [Fördermittel] beantragt.|We've applied for funding.
bi_forschung|n|Labor|n|Labore|laboratory|Die Proben sind im [Labor].|The samples are in the laboratory.
bi_forschung|n|Quelle|f|Quellen|source|Bitte geben Sie alle [Quellen] an.|Please cite all sources.
bi_forschung|n|Erkenntnis|f|Erkenntnisse|finding, insight|Das ist eine wichtige [Erkenntnis].|That's an important finding.
bi_forschung|v|erforschen|to research, to explore|Die Ursache wird noch [erforscht].|The cause is still being researched.
bi_forschung|v|auswerten|to analyse|Die Daten werden gerade [ausgewertet].|The data is being analysed at the moment.
bi_forschung|v|veröffentlichen|to publish|Die Studie wurde letztes Jahr [veröffentlicht].|The study was published last year.
bi_forschung|v|belegen|to prove, to substantiate|Das ist wissenschaftlich [belegt].|That is scientifically proven.
bi_forschung|adj|signifikant|significant|Der Unterschied ist [signifikant].|The difference is significant.
bi_forschung|adj|repräsentativ|representative|Die Umfrage ist [repräsentativ].|The survey is representative.
bi_forschung|adj|empirisch|empirical|Das ist eine [empirische] Untersuchung.|That is an empirical study.
`;
const PHRASES = `
bi_schule|Wie kommt unser Kind im Unterricht zurecht?|How is our child getting on in class?
bi_schule|Mein Sohn ist heute krank und kommt nicht in die Schule.|My son is ill today and won't come to school.
bi_schule|Wo kann ich meinen Abschluss anerkennen lassen?|Where can I have my degree recognized?
bi_schule|Die Anmeldefrist endet am 15. Juli.|The registration deadline ends on 15 July.
bi_schule|Gibt es noch freie Plätze in der Kita?|Are there still places available at the daycare?
bi_forschung|Die Ergebnisse sind noch vorläufig.|The results are still preliminary.
bi_forschung|Die Stichprobe ist nicht repräsentativ.|The sample is not representative.
bi_forschung|Wir müssen den Versuch wiederholen.|We need to repeat the experiment.
bi_forschung|Das deckt sich mit früheren Studien.|That matches earlier studies.
bi_forschung|Ich stelle Ihnen kurz unsere Ergebnisse vor.|I'll briefly present our results to you.
`;
const TALKS = `
bi_schule|Lehrerin|Haben Sie Fragen zur Entwicklung Ihrer Tochter?|Ask how she is doing in German and whether she needs extra support.|Wie kommt sie in Deutsch zurecht? Braucht sie zusätzliche Förderung?
bi_schule|Kita-Leitung|Wann soll Ihr Kind bei uns anfangen?|Say from 1 September, if possible full-time.|Ab dem ersten September, wenn möglich ganztags.
bi_forschung|Professor|Wie weit sind Sie mit der Auswertung?|Say half of the data is analysed; the first results look promising.|Die Hälfte der Daten ist ausgewertet. Die ersten Ergebnisse sehen vielversprechend aus.
bi_forschung|Kollegin|Ist der Unterschied signifikant?|Say not yet, the sample is too small; you need more participants.|Noch nicht, die Stichprobe ist zu klein. Wir brauchen mehr Teilnehmer.
`;
const DIALOGS = [
 { topic: 'bi_schule', title: 'Elterngespräch in der Schule', lines: `
Frau Richter: Schön, dass Sie da sind, Herr und Frau Das. Ich möchte mit Ihnen über Arjun sprechen.
Frau Das: Gibt es Probleme?
Frau Richter: Nein, keine großen. In Mathematik ist Arjun einer der Besten in der Klasse. Aber im Deutschunterricht fällt es ihm noch schwer, längere Texte zu schreiben.
Herr Das: Wir sprechen zu Hause meistens Englisch und Telugu. Was können wir tun?
Frau Richter: Lesen Sie mit ihm jeden Tag zehn bis fünfzehn Minuten auf Deutsch. Außerdem bieten wir dienstags eine Deutsch-Fördergruppe an.
Frau Das: Das ist eine gute Idee. Kostet die Fördergruppe etwas?
Frau Richter: Nein, sie ist kostenlos. Ich melde ihn gern an.`,
  qs: [['Wo ist Arjun besonders gut?', 'In Mathematik', 'In Deutsch', 'Im Sport'],
       ['Was empfiehlt die Lehrerin?', 'Täglich auf Deutsch lesen', 'Weniger Englisch sprechen', 'Nachhilfe in Mathe'],
       ['Wann ist die Fördergruppe?', 'Dienstags', 'Jeden Tag', 'Am Wochenende']] },
 { topic: 'bi_forschung', title: 'Besprechung im Forschungsprojekt', lines: `
Prof. Wagner: Frau Chen, wie ist der Stand bei der Studie?
Dr. Chen: Wir haben die Befragung abgeschlossen. Insgesamt haben vierhundert Personen teilgenommen.
Prof. Wagner: Sehr gut. Gibt es schon erste Ergebnisse?
Dr. Chen: Ja. Die Hypothese scheint sich zu bestätigen: Wer im Homeoffice arbeitet, ist im Durchschnitt zufriedener. Der Unterschied ist signifikant.
Prof. Wagner: Wie sieht es mit der Repräsentativität aus?
Dr. Chen: Das ist ein Schwachpunkt. Ältere Beschäftigte sind in der Stichprobe unterrepräsentiert.
Prof. Wagner: Das sollten wir im Artikel offen ansprechen. Bis wann können Sie einen ersten Entwurf schicken?
Dr. Chen: Bis Ende des Monats.`,
  qs: [['Wie viele Personen haben teilgenommen?', 'Vierhundert', 'Vierzig', 'Viertausend'],
       ['Was zeigt die Studie?', 'Homeoffice-Beschäftigte sind zufriedener.', 'Homeoffice macht unzufrieden.', 'Es gibt keinen Unterschied.'],
       ['Welcher Schwachpunkt wird genannt?', 'Ältere Beschäftigte sind unterrepräsentiert.', 'Die Stichprobe ist zu groß.', 'Die Daten sind verloren.']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'bild', name: '🎓 Bildung & Forschung', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
