// Reading texts. Paragraphs are separated by a blank line.
// qs: [question, correct answer, wrong answer, wrong answer]
window.READ_TEXTS = [
{ level: 'A1', title: 'Das ist meine Familie', text: `Ich heiße Tom und bin 25 Jahre alt. Ich wohne mit meiner Freundin Lisa in Hamburg. Wir haben eine kleine Wohnung mit Balkon.

Meine Eltern wohnen in München. Mein Vater ist Lehrer und meine Mutter arbeitet in einem Krankenhaus. Ich habe auch eine Schwester. Sie heißt Anna und ist Studentin in Berlin.

Am Wochenende telefoniere ich oft mit meiner Familie. Im Sommer fahren wir alle zusammen ans Meer.`,
  qs: [['Wo wohnt Tom?', 'In Hamburg', 'In München', 'In Berlin'],
       ['Was ist Toms Vater von Beruf?', 'Lehrer', 'Arzt', 'Student'],
       ['Was macht die Familie im Sommer?', 'Sie fährt ans Meer.', 'Sie besucht Anna in Berlin.', 'Sie bleibt zu Hause.']] },
{ level: 'A1', title: 'Einkaufen am Samstag', text: `Heute ist Samstag. Maria geht in den Supermarkt. Sie braucht Brot, Milch, Käse und Obst.

Im Supermarkt sind viele Leute. Maria kauft zwei Brötchen, einen Liter Milch und ein Kilo Äpfel. Die Bananen sind heute sehr billig, also nimmt sie auch Bananen.

An der Kasse bezahlt sie zwölf Euro. Dann geht sie nach Hause und macht ein großes Frühstück.`,
  qs: [['Wohin geht Maria?', 'In den Supermarkt', 'Ins Café', 'Zur Bank'],
       ['Warum kauft Maria Bananen?', 'Sie sind heute billig.', 'Sie mag keine Äpfel.', 'Ihr Freund möchte Bananen.'],
       ['Wie viel bezahlt Maria?', 'Zwölf Euro', 'Zwanzig Euro', 'Zehn Euro']] },
{ level: 'A2', title: 'Eine E-Mail aus dem Urlaub', text: `Liebe Sabine,

viele Grüße aus Österreich! Wir sind seit fünf Tagen in einem kleinen Dorf in den Bergen. Das Hotel ist sehr gemütlich und das Essen ist super. Am ersten Tag hat es leider geregnet, aber seitdem scheint jeden Tag die Sonne.

Gestern sind wir auf einen Berg gewandert. Der Weg war lang und anstrengend, aber oben hatten wir einen wunderbaren Blick. Heute Nachmittag möchten wir im See schwimmen. Das Wasser ist ziemlich kalt, aber das ist mir egal!

Nächsten Sonntag fahren wir zurück. Hast du am Montag Zeit? Dann zeige ich dir die Fotos.

Liebe Grüße
Julia`,
  qs: [['Wie war das Wetter am ersten Tag?', 'Es hat geregnet.', 'Die Sonne hat geschienen.', 'Es hat geschneit.'],
       ['Was hat Julia gestern gemacht?', 'Sie ist auf einen Berg gewandert.', 'Sie ist im See geschwommen.', 'Sie war im Hotel.'],
       ['Was möchte Julia am Montag machen?', 'Sabine die Fotos zeigen', 'Nach Österreich fahren', 'Einen Berg besteigen']] },
{ level: 'A2', title: 'Mein erster Arbeitstag', text: `Letzten Montag hatte ich meinen ersten Arbeitstag in einer neuen Firma. Ich war sehr nervös und bin schon um sechs Uhr aufgestanden. Zum Glück war der Bus pünktlich.

Mein Chef, Herr Wagner, war sehr freundlich. Er hat mir das Büro gezeigt und mich den Kollegen vorgestellt. Meine Kollegin Frau Ahmadi hat mir den Computer erklärt. Mittags sind wir zusammen in die Kantine gegangen.

Am Nachmittag musste ich viele Formulare ausfüllen. Das war ein bisschen langweilig. Aber am Abend war ich sehr zufrieden: Die Arbeit ist interessant und die Kollegen sind nett.`,
  qs: [['Wie hat sich die Person am Morgen gefühlt?', 'Sehr nervös', 'Sehr müde', 'Sehr glücklich'],
       ['Wer hat den Computer erklärt?', 'Frau Ahmadi', 'Herr Wagner', 'Ein Kollege aus der Kantine'],
       ['Was war ein bisschen langweilig?', 'Formulare ausfüllen', 'Das Mittagessen', 'Die Busfahrt']] },
{ level: 'B1', title: 'Wohnungssuche in der Großstadt', text: `Wer in München, Frankfurt oder Hamburg eine Wohnung sucht, braucht vor allem Geduld. Auf eine günstige Zweizimmerwohnung kommen oft mehr als hundert Bewerbungen. Viele Vermieter verlangen außerdem eine Gehaltsbescheinigung und eine Bestätigung, dass man bisher die Miete immer pünktlich bezahlt hat.

Besonders schwer haben es Studierende und Familien mit Kindern. Viele von ihnen ziehen deshalb an den Stadtrand oder in kleinere Orte in der Umgebung. Dort sind die Mieten niedriger, aber der Weg zur Arbeit oder zur Uni dauert länger.

Eine Alternative sind Wohngemeinschaften. In einer WG teilt man sich Küche und Bad, spart Geld und lernt schnell neue Leute kennen. Allerdings muss man bereit sein, Kompromisse zu machen – zum Beispiel beim Putzplan.`,
  qs: [['Was verlangen viele Vermieter?', 'Eine Gehaltsbescheinigung', 'Eine Kaution von zehn Monatsmieten', 'Ein Foto der Familie'],
       ['Warum ziehen viele an den Stadtrand?', 'Weil die Mieten dort niedriger sind.', 'Weil es dort mehr Arbeit gibt.', 'Weil der Weg zur Uni kürzer ist.'],
       ['Was ist laut Text ein Nachteil einer WG?', 'Man muss Kompromisse machen.', 'Sie ist sehr teuer.', 'Man lernt niemanden kennen.']] },
{ level: 'B1', title: 'Ehrenamt: Helfen macht glücklich', text: `Fast 30 Millionen Menschen in Deutschland engagieren sich ehrenamtlich. Sie trainieren Kinder im Sportverein, helfen bei der Tafel, lesen alten Menschen vor oder unterstützen Geflüchtete bei Behördengängen. Geld bekommen sie dafür nicht.

Warum machen sie das? Die meisten sagen, dass sie etwas Sinnvolles tun und anderen helfen wollen. Viele finden durch das Ehrenamt auch neue Freunde. Studien zeigen sogar, dass Menschen, die sich engagieren, im Durchschnitt zufriedener und gesünder sind.

Für junge Leute kann ein Ehrenamt auch beruflich nützlich sein: Man sammelt Erfahrungen, übernimmt Verantwortung und kann das später im Lebenslauf angeben. Wer Interesse hat, findet in jeder Stadt eine Freiwilligenagentur, die passende Angebote vermittelt.`,
  qs: [['Was bekommen Ehrenamtliche für ihre Arbeit?', 'Kein Geld', 'Einen kleinen Lohn', 'Kostenlose Kurse'],
       ['Was zeigen Studien laut Text?', 'Engagierte Menschen sind oft zufriedener.', 'Ehrenamt macht müde.', 'Nur ältere Menschen engagieren sich.'],
       ['Wo findet man passende Angebote?', 'Bei einer Freiwilligenagentur', 'Im Sportverein', 'Beim Arbeitsamt']] },
{ level: 'B2', title: 'Lebensmittel im Müll', text: `Jedes Jahr landen in Deutschland rund elf Millionen Tonnen Lebensmittel im Müll. Mehr als die Hälfte davon stammt aus privaten Haushalten. Pro Kopf sind das etwa 78 Kilogramm – vor allem Obst, Gemüse und Brot.

Die Gründe sind vielfältig: Viele Menschen kaufen mehr ein, als sie brauchen, planen ihre Mahlzeiten nicht oder lagern Lebensmittel falsch. Hinzu kommt ein verbreitetes Missverständnis: Das Mindesthaltbarkeitsdatum ist kein Verfallsdatum. Viele Produkte sind auch Tage oder Wochen danach noch einwandfrei genießbar – man sollte sich auf seine Sinne verlassen.

Inzwischen gibt es zahlreiche Initiativen gegen die Verschwendung. Apps vermitteln übrig gebliebenes Essen von Restaurants und Bäckereien zu reduzierten Preisen, und beim „Foodsharing“ geben Privatleute Lebensmittel kostenlos weiter. Experten sind sich jedoch einig, dass sich das Problem nur lösen lässt, wenn auch Handel und Politik mehr Verantwortung übernehmen.`,
  qs: [['Woher stammt der größte Teil der Lebensmittelabfälle?', 'Aus privaten Haushalten', 'Aus Restaurants', 'Aus der Landwirtschaft'],
       ['Was sagt der Text über das Mindesthaltbarkeitsdatum?', 'Viele Produkte sind danach noch genießbar.', 'Danach muss man alles wegwerfen.', 'Es gilt nur für Brot.'],
       ['Wer muss laut Experten mehr Verantwortung übernehmen?', 'Handel und Politik', 'Nur die Verbraucher', 'Die Restaurants']] },
{ level: 'B2', title: 'Homeoffice – Fluch oder Segen?', text: `Seit der Pandemie arbeitet ein großer Teil der Büroangestellten zumindest teilweise von zu Hause aus. Was zunächst als Notlösung gedacht war, ist für viele zur Normalität geworden.

Die Vorteile liegen auf der Hand: Der Arbeitsweg entfällt, man kann sich die Zeit flexibler einteilen und Beruf und Familie leichter miteinander vereinbaren. Viele Beschäftigte berichten zudem, dass sie zu Hause konzentrierter arbeiten, weil sie seltener unterbrochen werden.

Doch das Homeoffice hat auch Schattenseiten. Die Grenze zwischen Arbeit und Freizeit verschwimmt, und manche fühlen sich isoliert, weil der spontane Austausch mit Kollegen fehlt. Führungskräfte klagen, dass sich neue Mitarbeitende schwerer ins Team integrieren lassen. Viele Unternehmen setzen deshalb inzwischen auf ein hybrides Modell: zwei bis drei Tage im Büro, den Rest zu Hause.`,
  qs: [['Welcher Vorteil wird im Text genannt?', 'Der Arbeitsweg entfällt.', 'Man verdient mehr Geld.', 'Man hat mehr Kontakt zu Kollegen.'],
       ['Worüber klagen Führungskräfte?', 'Neue Mitarbeitende lassen sich schwerer integrieren.', 'Die Mitarbeitenden arbeiten zu viel.', 'Die Büros sind zu klein.'],
       ['Was ist ein hybrides Modell?', 'Teils im Büro, teils zu Hause arbeiten', 'Nur noch im Büro arbeiten', 'Nur nachts arbeiten']] },
{ level: 'C1', title: 'Mehrsprachigkeit als Ressource', text: `Lange Zeit galt Mehrsprachigkeit bei Kindern als Risiko. Eltern wurde geraten, sich auf eine Sprache zu beschränken, um das Kind nicht zu überfordern. Inzwischen hat die Forschung diese Annahme weitgehend widerlegt: Kinder sind durchaus in der Lage, mehrere Sprachen parallel zu erwerben, ohne dass eine davon Schaden nimmt.

Mehr noch – zahlreiche Studien deuten darauf hin, dass mehrsprachige Menschen gewisse kognitive Vorteile haben. Da sie ständig zwischen Sprachsystemen wechseln, trainieren sie ihre Aufmerksamkeitssteuerung und können sich schneller auf neue Aufgaben einstellen. Ob dieser Effekt tatsächlich so robust ist, wie oft behauptet wird, ist allerdings umstritten; neuere Untersuchungen kommen zu uneinheitlichen Ergebnissen.

Unstrittig ist hingegen der gesellschaftliche Nutzen. In einer globalisierten Arbeitswelt sind Sprachkenntnisse ein handfester Wettbewerbsvorteil. Umso bedauerlicher ist es, dass die Herkunftssprachen vieler Zugewanderter im Bildungssystem noch immer kaum gefördert werden – eine Ressource, die weitgehend ungenutzt bleibt.`,
  qs: [['Was riet man Eltern früher?', 'Sich auf eine Sprache zu beschränken', 'Möglichst viele Sprachen zu sprechen', 'Früh Englisch zu lernen'],
       ['Wie bewertet der Text die kognitiven Vorteile?', 'Sie sind möglich, aber umstritten.', 'Sie sind eindeutig bewiesen.', 'Sie wurden klar widerlegt.'],
       ['Was kritisiert der Autor am Ende?', 'Herkunftssprachen werden kaum gefördert.', 'Kinder lernen zu viele Sprachen.', 'Englisch wird zu wenig unterrichtet.']] },
{ level: 'C1', title: 'Die unterschätzte Macht des Schlafs', text: `In einer Leistungsgesellschaft genießt der Schlaf keinen guten Ruf. Wer mit wenigen Stunden auskommt, gilt als diszipliniert; wer viel schläft, setzt sich dem Verdacht der Trägheit aus. Dabei sprechen die Erkenntnisse der Schlafforschung eine eindeutige Sprache.

Während wir schlafen, ist das Gehirn alles andere als untätig. Es verarbeitet Eindrücke des Tages, festigt Gelerntes und baut Stoffwechselprodukte ab, die sich im Wachzustand ansammeln. Chronischer Schlafmangel beeinträchtigt nicht nur Konzentration und Stimmung, sondern erhöht nachweislich das Risiko für Herz-Kreislauf-Erkrankungen, Übergewicht und Depressionen.

Erschwerend kommt hinzu, dass sich die meisten Betroffenen ihres Defizits gar nicht bewusst sind: Wer dauerhaft zu wenig schläft, gewöhnt sich an das reduzierte Leistungsniveau und hält es für normal. Fachleute empfehlen daher, Schlaf nicht als verlorene Zeit, sondern als Investition in die eigene Gesundheit zu betrachten.`,
  qs: [['Welchen Ruf hat Schlaf laut Text in der Leistungsgesellschaft?', 'Keinen guten', 'Einen sehr guten', 'Gar keinen'],
       ['Was macht das Gehirn im Schlaf?', 'Es festigt Gelerntes.', 'Es ruht vollständig.', 'Es produziert Stoffwechselprodukte.'],
       ['Warum ist Schlafmangel besonders tückisch?', 'Betroffene bemerken ihr Defizit oft nicht.', 'Er lässt sich nicht behandeln.', 'Er betrifft nur ältere Menschen.']] },
{ level: 'C2', title: 'Lob der Langeweile', text: `Kaum ein Zustand ist so gründlich aus unserem Alltag verbannt worden wie die Langeweile. Die Wartezeit an der Haltestelle, die Minuten vor dem Einschlafen, die Pause zwischen zwei Terminen – jede Lücke wird mit dem Blick aufs Smartphone gefüllt, ehe sie sich überhaupt als solche bemerkbar machen kann.

Dabei ist die Langeweile weit besser als ihr Ruf. Gerade in jenen Momenten, in denen der Geist nicht von außen beschäftigt wird, schweift er ab, verknüpft scheinbar Unzusammenhängendes und bringt nicht selten jene Einfälle hervor, um die man sich am Schreibtisch vergeblich bemüht hat. Nicht von ungefähr berichten viele Kreative, die besten Ideen kämen ihnen unter der Dusche oder beim Spazierengehen.

Wer sich der Leere verweigert, beraubt sich folglich nicht nur der Ruhe, sondern auch eines Nährbodens für Kreativität. Es mag paradox anmuten, doch vielleicht besteht die eigentliche Kunst unserer Zeit darin, sich wieder gezielt zu langweilen – und die Unruhe, die damit einhergeht, auszuhalten.`,
  qs: [['Womit werden Wartezeiten laut Text gefüllt?', 'Mit dem Blick aufs Smartphone', 'Mit Gesprächen', 'Mit Lesen'],
       ['Welche Funktion schreibt der Autor der Langeweile zu?', 'Sie fördert kreative Einfälle.', 'Sie macht krank.', 'Sie steigert die Produktivität am Schreibtisch.'],
       ['Was hält der Autor für „die eigentliche Kunst unserer Zeit“?', 'Sich gezielt zu langweilen', 'Ständig erreichbar zu sein', 'Möglichst viele Termine zu haben']] },
{ level: 'C2', title: 'Amtsdeutsch – eine Sprache für sich', text: `„Die Inanspruchnahme der Leistung setzt die fristgerechte Einreichung der erforderlichen Unterlagen voraus.“ Wer einen solchen Satz liest, braucht mitunter mehrere Anläufe, um zu begreifen, dass er schlicht seine Papiere rechtzeitig abgeben soll. Das sogenannte Amtsdeutsch ist berüchtigt – und das keineswegs zu Unrecht.

Seine Eigenheiten lassen sich klar benennen: eine Vorliebe für Substantivierungen, verschachtelte Satzgefüge, Passivkonstruktionen, die den Handelnden verschwinden lassen, sowie ein Arsenal an Fachbegriffen, die außerhalb der Behörde kaum jemand versteht. Verteidiger dieses Stils verweisen auf die Notwendigkeit juristischer Präzision; ein Bescheid müsse schließlich vor Gericht Bestand haben.

Kritiker halten dagegen, dass Präzision und Verständlichkeit einander keineswegs ausschließen. Mehrere Städte haben inzwischen ihre Schreiben überarbeiten lassen – mit bemerkenswertem Ergebnis: Die Zahl der Rückfragen sank deutlich, und die Bürgerinnen und Bürger reagierten schneller. Eine klare Sprache, so das Fazit, ist nicht nur ein Gebot der Höflichkeit, sondern auch der Effizienz.`,
  qs: [['Was bedeutet der Beispielsatz am Anfang?', 'Man soll seine Papiere rechtzeitig abgeben.', 'Man bekommt keine Leistung mehr.', 'Man muss vor Gericht erscheinen.'],
       ['Womit rechtfertigen Verteidiger das Amtsdeutsch?', 'Mit juristischer Präzision', 'Mit Tradition', 'Mit geringeren Kosten'],
       ['Was geschah, nachdem Städte ihre Schreiben überarbeitet hatten?', 'Es gab deutlich weniger Rückfragen.', 'Die Bescheide wurden ungültig.', 'Die Bürger beschwerten sich mehr.']] },
];
