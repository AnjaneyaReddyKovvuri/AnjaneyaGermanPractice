// Wortbildung. "# Gruppe|Endung oder Vorsilbe|Erklärung", danach je Wort:
// Basis|abgeleitetes Wort (Nomen mit Artikel)|Bedeutung (EN)|Niveau|Satz mit [Wort]|Example (EN)|falsche Bildungen (Komma)
// Komposita in KOMP_RAW: Teil 1 + (Fugenelement) + Teil 2 …|Bedeutung (EN)|Niveau|Satz mit [Wort]|Example (EN)
//   Teile mit " + " trennen, Fugenelemente in runden Klammern. Der letzte Teil hat den Artikel – er bestimmt das Genus.
window.WB_RAW = window.WB_RAW || [];
WB_RAW.push(`
# -ung|-ung|Verb → Nomen: Handlung oder Ergebnis. Immer die, Plural -en.
wohnen|die Wohnung|flat|A1|Die [Wohnung] hat drei Zimmer.|The flat has three rooms.|die Wohnheit,der Wohner
meinen|die Meinung|opinion|A2|Das ist meine [Meinung].|That's my opinion.|die Meinheit,die Meinschaft
üben|die Übung|exercise|A1|Diese [Übung] ist leicht.|This exercise is easy.|die Übheit,das Übnis
prüfen|die Prüfung|exam|A2|Morgen habe ich eine [Prüfung].|I have an exam tomorrow.|die Prüfheit,die Prüfschaft
erfahren|die Erfahrung|experience|B1|Er hat viel [Erfahrung] mit Kindern.|He has a lot of experience with children.|die Erfahrheit,das Erfahrnis
entscheiden|die Entscheidung|decision|B1|Das war eine gute [Entscheidung].|That was a good decision.|die Entscheidheit,das Entscheidnis
entwickeln|die Entwicklung|development|B1|Die [Entwicklung] des Impfstoffs dauerte Jahre.|The development of the vaccine took years.|die Entwickelheit,die Entwicklichkeit

# -heit & -keit|-heit/-keit|Adjektiv → Nomen: Eigenschaft oder Zustand. Immer die. -keit nach -ig, -lich, -bar, -sam.
frei|die Freiheit|freedom|A2|[Freiheit] ist wichtiger als Geld.|Freedom is more important than money.|die Freikeit,die Freiung
gesund|die Gesundheit|health|A2|[Gesundheit] ist das Wichtigste.|Health is the most important thing.|die Gesundkeit,die Gesundschaft
krank|die Krankheit|illness|A2|Diese [Krankheit] ist nicht gefährlich.|This illness isn't dangerous.|die Krankkeit,die Krankung
schön|die Schönheit|beauty|B1|Die Insel ist für ihre [Schönheit] bekannt.|The island is known for its beauty.|die Schönkeit,die Schönung
möglich|die Möglichkeit|possibility|B1|Es gibt noch eine andere [Möglichkeit].|There's another possibility.|die Möglichheit,die Möglichung
freundlich|die Freundlichkeit|friendliness|B1|Vielen Dank für Ihre [Freundlichkeit]!|Thank you very much for your kindness!|die Freundlichheit,die Freundlichung
schwierig|die Schwierigkeit|difficulty|B1|Wir hatten einige [Schwierigkeiten].|We had some difficulties.|die Schwierigheit,das Schwierignis
einsam|die Einsamkeit|loneliness|B2|Viele ältere Menschen leiden unter [Einsamkeit].|Many older people suffer from loneliness.|die Einsamheit,die Einsamung
haltbar|die Haltbarkeit|shelf life, durability|B2|Die [Haltbarkeit] der Milch beträgt zehn Tage.|The milk has a shelf life of ten days.|die Haltbarheit,die Haltbarung
arbeitslos|die Arbeitslosigkeit|unemployment|B1|Die [Arbeitslosigkeit] ist gesunken.|Unemployment has fallen.|die Arbeitslosheit,die Arbeitslosung

# -schaft, -tum & -nis|-schaft/-tum/-nis|-schaft (immer die): Gruppe oder Beziehung. -tum (meist das). -nis (das oder die).
der Freund|die Freundschaft|friendship|A2|Unsere [Freundschaft] hält schon zehn Jahre.|Our friendship has lasted ten years.|die Freundheit,das Freundtum
der Nachbar|die Nachbarschaft|neighbourhood|B1|In unserer [Nachbarschaft] wohnen viele Familien.|Many families live in our neighbourhood.|die Nachbarheit,das Nachbartum
der Mann|die Mannschaft|team|B1|Unsere [Mannschaft] hat gewonnen.|Our team won.|die Mannheit,das Manntum
wachsen|das Wachstum|growth|B2|Das [Wachstum] der Wirtschaft ist schwach.|The growth of the economy is weak.|die Wachsung,die Wachsschaft
reich|der Reichtum|wealth|B2|[Reichtum] macht nicht immer glücklich.|Wealth doesn't always make you happy.|die Reichheit,die Reichschaft
ergeben|das Ergebnis|result|B1|Das [Ergebnis] der Prüfung kommt morgen.|The result of the exam comes tomorrow.|die Ergebheit,die Ergebschaft
erlauben|die Erlaubnis|permission|B1|Ohne [Erlaubnis] darfst du das nicht.|You can't do that without permission.|die Erlaubheit,das Erlaubtum
kennen|die Kenntnis|knowledge|B1|Sie hat gute [Kenntnisse] in Englisch.|She has a good knowledge of English.|die Kennheit,die Kennschaft

# -er, -in & -chen|-er/-in/-chen|-er: Person oder Gerät (der). -in: weibliche Person (die). -chen/-lein: Verkleinerung, immer das, oft mit Umlaut.
fahren|der Fahrer|driver|A2|Der [Fahrer] des Busses war sehr nett.|The bus driver was very nice.|das Fahrchen,der Fahrung
lehren|die Lehrerin|(female) teacher|A1|Unsere [Lehrerin] heißt Frau Wolf.|Our teacher is called Ms Wolf.|die Lehrung,die Lehrin
drucken|der Drucker|printer|A2|Der [Drucker] hat kein Papier mehr.|The printer is out of paper.|das Druckchen,der Druckner
rauchen|der Raucher|smoker|B1|Er ist seit Jahren kein [Raucher] mehr.|He hasn't been a smoker for years.|der Rauchling,der Rauchner
das Haus|das Häuschen|little house|B1|Sie haben ein [Häuschen] am See.|They have a little house by the lake.|das Hauschen,die Häuschen
der Hund|das Hündchen|little dog, puppy|B1|Das [Hündchen] ist erst acht Wochen alt.|The little dog is only eight weeks old.|das Hundchen,der Hündchen
das Brot|das Brötchen|bread roll|A1|Ich möchte bitte vier [Brötchen].|I'd like four rolls, please.|das Brotchen,der Brötchen

# Verb als Nomen & ohne Endung|das + Infinitiv|Jeder Infinitiv kann ein Nomen werden: immer das, immer groß. Andere Nomen entstehen nur aus dem Verbstamm, meist der.
essen|das Essen|food, meal|A1|Das [Essen] schmeckt sehr gut.|The food tastes very good.|die Essung,die Essheit
lesen|das Lesen|reading|B1|Beim [Lesen] brauche ich eine Brille.|I need glasses for reading.|die Lesheit,das Leser
anfangen|der Anfang|beginning|A2|Der [Anfang] des Films war langweilig.|The beginning of the film was boring.|die Anfangung,die Anfangheit
fliegen|der Flug|flight|A2|Der [Flug] dauert zwei Stunden.|The flight takes two hours.|die Fliegung,der Flieg
springen|der Sprung|jump|B1|Das war ein weiter [Sprung]!|That was a long jump!|die Springung,der Spring
ankommen|die Ankunft|arrival|B1|Die [Ankunft] ist um 18 Uhr.|Arrival is at 6 pm.|die Ankommung,der Ankomm

# -bar|-bar|Verb → Adjektiv: „Man kann es …“ (-able, -ible). lesbar = man kann es lesen.
essen|essbar|edible|B1|Sind diese Pilze [essbar]?|Are these mushrooms edible?|esslich,essig
bezahlen|bezahlbar|affordable|B1|In dieser Stadt gibt es kaum [bezahlbare] Wohnungen.|There are hardly any affordable flats in this city.|bezahlig,bezahlhaft
trinken|trinkbar|drinkable|B1|Das Wasser aus dem Hahn ist [trinkbar].|The tap water is drinkable.|trinklich,trinkig
lesen|lesbar|legible|B2|Deine Schrift ist kaum [lesbar].|Your handwriting is hardly legible.|leslich,lesig
erreichen|erreichbar|reachable, available|B1|Ich bin telefonisch [erreichbar].|I can be reached by phone.|erreichlich,erreichsam
vergleichen|vergleichbar|comparable|B2|Die Preise sind nicht [vergleichbar].|The prices aren't comparable.|vergleichig,vergleichsam

# -los, -voll, -reich, -arm, -frei|-los/-voll/-frei …|-los und -frei = ohne · -voll und -reich = mit viel · -arm = mit wenig. Bei -frei ist das Fehlen meist gut.
die Arbeit|arbeitslos|unemployed|B1|Er ist seit zwei Monaten [arbeitslos].|He has been unemployed for two months.|arbeitsfrei,arbeitsarm
die Hoffnung|hoffnungslos|hopeless|B2|Die Lage ist [hoffnungslos].|The situation is hopeless.|hoffnungsfrei,hoffnungbar
der Wert|wertvoll|valuable|B2|Dieses Bild ist sehr [wertvoll].|This picture is very valuable.|wertsam,wertbar
der Sinn|sinnvoll|sensible, meaningful|B1|Es ist [sinnvoll], früh zu buchen.|It makes sense to book early.|sinnhaftig,sinnbar
der Zucker|zuckerfrei|sugar-free|B1|Dieser Kaugummi ist [zuckerfrei].|This chewing gum is sugar-free.|zuckervoll,zuckersam
das Fett|fettarm|low-fat|B1|Ich kaufe nur [fettarme] Milch.|I only buy low-fat milk.|fettbare,fettsame
das Vitamin|vitaminreich|rich in vitamins|B2|Obst ist [vitaminreich].|Fruit is rich in vitamins.|vitaminsam,vitaminbar

# -ig, -lich, -isch, -sam, -haft|-ig/-lich/-isch …|Nomen oder Verb → Adjektiv. -isch oft bei Ländern und Fremdwörtern.
die Sonne|sonnig|sunny|A2|Morgen wird es [sonnig].|It'll be sunny tomorrow.|sonnlich,sonnisch
der Hunger|hungrig|hungry|A1|Ich bin sehr [hungrig].|I'm very hungry.|hungerlich,hungersam
der Freund|freundlich|friendly|A1|Die Verkäuferin ist sehr [freundlich].|The shop assistant is very friendly.|freundig,freundisch
der Tag|täglich|daily|A2|Ich lerne [täglich] eine halbe Stunde.|I study for half an hour daily.|tagig,tagisch
Spanien|spanisch|Spanish|A1|Wir kochen heute [spanisch].|We're cooking Spanish today.|spanig,spanlich
das Kind|kindisch|childish|B2|Sei nicht so [kindisch]!|Don't be so childish!|kindig,kindsam
das Kind|kindlich|childlike|C1|Er hat sich seine [kindliche] Freude bewahrt.|He has kept his childlike joy.|kindige,kindsame
sparen|sparsam|thrifty, economical|B1|Meine Großeltern sind sehr [sparsam].|My grandparents are very thrifty.|sparig,sparlich
der Traum|traumhaft|fantastic, dreamlike|B2|Der Strand ist [traumhaft] schön.|The beach is fantastically beautiful.|traumig,traumlich
der Fehler|fehlerhaft|faulty|B2|Der Text ist leider [fehlerhaft].|Unfortunately the text contains errors.|fehlerig,fehlersam

# un-, miss- & ur-|un-/miss-/ur-|un- = nicht, Gegenteil (bei Adjektiven) · miss- = schlecht, falsch · ur- = sehr alt, ursprünglich.
möglich|unmöglich|impossible|A2|Das ist leider [unmöglich].|Unfortunately that's impossible.|missmöglich,entmöglich
freundlich|unfreundlich|unfriendly|A2|Der Kellner war [unfreundlich].|The waiter was unfriendly.|missfreundlich,freundlos
abhängig|unabhängig|independent|B1|Sie möchte finanziell [unabhängig] sein.|She wants to be financially independent.|missabhängig,abhängiglos
das Glück|das Unglück|misfortune, accident|B1|Bei dem [Unglück] wurde niemand verletzt.|Nobody was hurt in the accident.|das Missglück,das Entglück
das Verständnis|das Missverständnis|misunderstanding|B1|Das war nur ein [Missverständnis].|That was just a misunderstanding.|das Entverständnis,das Urverständnis
der Erfolg|der Misserfolg|failure|B2|Nach dem [Misserfolg] gab er nicht auf.|He didn't give up after the failure.|der Unerfolg,der Enterfolg
trauen|misstrauen|to distrust|B2|Ich [misstraue] solchen Angeboten.|I distrust offers like that.|untraue,enttraue
der Großvater|der Urgroßvater|great-grandfather|B1|Mein [Urgroßvater] war Bäcker.|My great-grandfather was a baker.|der Ungroßvater,der Altgroßvater
`);
window.KOMP_RAW = window.KOMP_RAW || [];
KOMP_RAW.push(`
das Haus + die Tür|front door|A1|Die [Haustür] ist offen.|The front door is open.
die Hand + der Schuh|glove|A2|Ich habe einen [Handschuh] verloren.|I've lost a glove.
die Kartoffel + der Salat|potato salad|A1|Der [Kartoffelsalat] schmeckt super.|The potato salad tastes great.
der Tisch + die Lampe|table lamp|A2|Die [Tischlampe] ist kaputt.|The table lamp is broken.
die Sonne + (n) + die Brille|sunglasses|A2|Wo ist meine [Sonnenbrille]?|Where are my sunglasses?
die Straße + (n) + die Bahn|tram|A2|Ich fahre mit der [Straßenbahn].|I take the tram.
die Arbeit + (s) + der Platz|workplace, job|B1|Mein [Arbeitsplatz] ist im dritten Stock.|My workplace is on the third floor.
die Wohnung + (s) + der Schlüssel|flat key|A2|Ich finde meinen [Wohnungsschlüssel] nicht.|I can't find the key to my flat.
die Geburt + (s) + der Tag|birthday|A1|Wann hast du [Geburtstag]?|When is your birthday?
schlafen + das Zimmer|bedroom|A1|Das [Schlafzimmer] ist klein.|The bedroom is small.
waschen + die Maschine|washing machine|A2|Die [Waschmaschine] läuft noch.|The washing machine is still running.
groß + die Stadt|big city|A2|Sie lebt gern in der [Großstadt].|She likes living in the big city.
rot + der Wein|red wine|A1|Ein Glas [Rotwein], bitte!|A glass of red wine, please!
das Kind + (er) + der Garten|kindergarten|A2|Mein Sohn geht in den [Kindergarten].|My son goes to kindergarten.
das Wort + (er) + das Buch|dictionary|A1|Das [Wörterbuch] liegt auf dem Tisch.|The dictionary is on the table.
der Kühlschrank + die Tür|fridge door|B1|Mach bitte die [Kühlschranktür] zu!|Please close the fridge door!
das Jahr + (es) + die Zeit|season|A2|Der Herbst ist meine liebste [Jahreszeit].|Autumn is my favourite season.
das Jahr + (es) + der Bericht|annual report|C1|Der [Jahresbericht] erscheint im März.|The annual report is published in March.
der Mensch + (en) + die Menge|crowd|B2|Auf dem Platz stand eine große [Menschenmenge].|There was a big crowd in the square.
die Geschwindigkeit + (s) + die Begrenzung|speed limit|B2|Hier gilt eine [Geschwindigkeitsbegrenzung].|There's a speed limit here.
der Kranke + (n) + die Versicherung|health insurance|B1|In Deutschland ist die [Krankenversicherung] Pflicht.|Health insurance is compulsory in Germany.
die Umwelt + der Schutz|environmental protection|B1|[Umweltschutz] geht alle an.|Environmental protection concerns everyone.
das Leben + (s) + der Lauf|CV, résumé|B1|Bitte schicken Sie uns Ihren [Lebenslauf].|Please send us your CV.
die Miete + der Vertrag|tenancy agreement|B1|Wir haben den [Mietvertrag] unterschrieben.|We've signed the tenancy agreement.
die Verspätung + (s) + der Grund|reason for the delay|B2|Der [Verspätungsgrund] ist unbekannt.|The reason for the delay is unknown.
die Entscheidung + (s) + die Freiheit|freedom of choice|C1|Die Patienten sollen [Entscheidungsfreiheit] haben.|Patients should have freedom of choice.
die Arbeit + (s) + die Unfähigkeit + (s) + die Bescheinigung|certificate of incapacity for work, sick note|C1|Sie brauchen eine [Arbeitsunfähigkeitsbescheinigung].|You need a sick note.
die Steuer + die Erklärung|tax return|B2|Bis Juli muss ich die [Steuererklärung] abgeben.|I have to submit my tax return by July.
die Wirtschaft + (s) + die Krise|economic crisis|B2|In der [Wirtschaftskrise] verloren viele ihre Arbeit.|Many lost their jobs in the economic crisis.
der Staat + (s) + der Bürger|citizen|B2|Jeder [Staatsbürger] ab 18 darf wählen.|Every citizen aged 18 or over may vote.
der Flug + der Hafen|airport|A1|Wir fahren zum [Flughafen].|We're going to the airport.
die Hand + die Tasche|handbag|A2|Meine [Handtasche] ist weg!|My handbag is gone!
fern + sehen + der Turm|television tower|B1|Der [Fernsehturm] in Berlin ist 368 Meter hoch.|The television tower in Berlin is 368 metres high.
der Zahn + der Arzt|dentist|A2|Ich muss zum [Zahnarzt].|I have to go to the dentist.
der Tag + (es) + die Karte|day ticket; menu of the day|B1|Eine [Tageskarte] kostet neun Euro.|A day ticket costs nine euros.
`);
