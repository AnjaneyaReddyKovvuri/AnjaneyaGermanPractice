// Aussprache. Minimalpaare in AUS_RAW: "# Laute|Erklärung", danach: Wort A|Wort B|Bedeutung A (EN)|Bedeutung B (EN)|Niveau
// Wortakzent in AKZ_RAW: "# Regel|Erklärung", danach: Sil·ben·wort (betonte Silbe in GROSSBUCHSTABEN)|Bedeutung (EN)|Niveau|Wort in normaler Schreibung
// Laut erkennen in LAUT_RAW: "# Frage|Laut A|Laut B|Erklärung", danach: Wort|a oder b|Bedeutung (EN)|Niveau
window.AUS_RAW = window.AUS_RAW || [];
AUS_RAW.push(`
# Langes i – kurzes i|Lang: ie, ih oder ein einzelner Konsonant (Miete). Kurz: vor Doppelkonsonant (Mitte). Beim kurzen i ist der Mund etwas offener.
die Miete|die Mitte|rent|middle|A2
bieten|bitten|to offer|to ask for|B1
ihnen|innen|to them|inside|B1
der Stiel|still|handle, stem|quiet|B2
das Lid|litt|eyelid|suffered|C1
schief|das Schiff|crooked|ship|B1

# Langes a – kurzes a|Lang: ah, aa, a + ein Konsonant (Staat). Kurz: vor Doppelkonsonant (Stadt: kurz vor dt).
der Staat|die Stadt|state|city|A2
die Bahn|der Bann|railway|spell, ban|B1
kam|der Kamm|came|comb|B1
raten|die Ratten|to guess, advise|rats|B1
lahm|das Lamm|lame|lamb|B2

# Langes e – kurzes e|Langes e: Lippen breit, Zunge hoch (Beet). Kurzes e: offen wie in „Bett“.
das Beet|das Bett|flower bed|bed|B1
wen|wenn|whom|if, when|A2
den|denn|the (Akk.)|because|A1
stehlen|stellen|to steal|to put|B1

# Langes o – kurzes o|Lang: geschlossen, runde Lippen (Ofen). Kurz: offen (offen).
der Ofen|offen|oven|open|A2
der Sohn|die Sonne|son|sun|A1
wohne|die Wonne|(I) live|bliss|C1
das Schrot|der Schrott|coarse meal; shot|scrap metal|C1

# Langes u – kurzes u|Lang: uh oder u + ein Konsonant. Kurz: vor zwei Konsonanten.
der Ruhm|der Rum|fame|rum|B2
spuken|spucken|to haunt|to spit|C1
das Mus|muss|puree|must|B1
der Schuh|der Schuss|shoe|shot|B1

# u – ü|ü = Zunge wie bei i, Lippen wie bei u. Sag „iiii“ und mache dabei runde Lippen.
der Bruder|die Brüder|brother|brothers|A1
die Mutter|die Mütter|mother|mothers|A1
fuhr|für|drove|for|A2
die Kuh|die Kühe|cow|cows|A2
wurde|würde|became|would|A2
der Zug|die Züge|train|trains|A2

# i – ü|Ohne runde Lippen: i. Mit runden Lippen: ü.
vier|für|four|for|A1
das Tier|die Tür|animal|door|A1
die Kissen|küssen|cushions|to kiss|A2
spielen|spülen|to play|to wash up|A2
liegen|lügen|to lie (position)|to lie (untruth)|B1
missen|müssen|to miss, do without|to have to|B2
die Ziege|die Züge|goat|trains|B1

# o – ö|ö = Zunge wie bei e, Lippen wie bei o.
schon|schön|already|beautiful|A1
der Vogel|die Vögel|bird|birds|A2
die Tochter|die Töchter|daughter|daughters|A1
konnte|könnte|was able to|could|A2
der Ton|die Töne|tone|tones|B1

# e – ö|Ohne runde Lippen: e. Mit runden Lippen: ö.
lesen|lösen|to read|to solve|A2
kennen|können|to know|to be able to|A1
die Hefe|die Höfe|yeast|courtyards|B2
die Meere|die Möhre|seas|carrot|B1
der Besen|die Bösen|broom|the evil ones|B2

# ei – ie|ei klingt wie engl. „eye“, ie ist ein langes i. Merkhilfe: Sprich den zweiten Buchstaben auf Englisch.
leider|die Lieder|unfortunately|songs|A2
der Wein|Wien|wine|Vienna|A1
die Zeile|die Ziele|line (of text)|goals|B1
reisen|die Riesen|to travel|giants|B1
die Leine|die Linie|lead, leash|line|B1
schreiben|schrieben|to write|(they) wrote|B1
die Biene|die Beine|bee|legs|A2

# s – z|s vor Vokal ist stimmhaft und weich (Summen einer Biene), z ist immer hart: ts.
so|der Zoo|so|zoo|A1
sehen|zehn|to see|ten|A1
seit|die Zeit|since|time|A1
selten|zelten|seldom|to camp|A2
die Seile|die Zeile|ropes|line (of text)|B2
sog|zog|sucked|pulled|C1

# s – ss/ß|Zwischen Vokalen: einfaches s ist weich (reisen), ss und ß sind scharf (reißen).
reisen|reißen|to travel|to tear|B1
weisen|die Weißen|to point|the white ones|C1
der Hase|hasse|hare|(I) hate|B1
die Nase|nasse|nose|wet|A2
die Wiese|wisse|meadow|know (K1)|C1
die Muse|die Muße|muse|leisure|C2

# s – sch|sch: Lippen nach vorn, wie engl. „sh“. Auch st- und sp- am Wortanfang: scht, schp.
die Tasse|die Tasche|cup|bag|A1
die Masse|die Masche|mass|stitch; trick|B2

# ch – sch|ich-Laut: weich, vorn am Gaumen, Lippen breit. sch: Lippen rund nach vorn.
die Kirche|die Kirsche|church|cherry|A2
die Fichte|fischte|spruce|fished|B2
die Gicht|die Gischt|gout|sea spray|C2
wichen|wischen|(they) gave way|to wipe|C1
das Männchen|die Menschen|little man; male (animal)|people|B1

# ch – k|ach-Laut: Luft reibt hinten im Hals. k: Die Luft wird kurz gestoppt.
die Nacht|nackt|night|naked|A2
die Acht|der Akt|eight|act|B2
dich|dick|you|thick, fat|A1
doch|das Dock|but, yes|dock|B2
lachen|die Laken|to laugh|sheets|B2

# h – kein h|Das h am Wortanfang ist hörbar, aber leicht: nur Luft. Nach einem Vokal ist h stumm (sehen, Ruhe).
das Haus|aus|house|out, from|A1
heiß|das Eis|hot|ice, ice cream|A1
der Hund|und|dog|and|A1
hier|ihr|here|you (pl.), her|A1
halt|alt|stop|old|A1
hoffen|offen|to hope|open|A2

# r – l|Das deutsche r entsteht hinten im Hals, das l vorn mit der Zungenspitze.
die Reise|leise|journey|quiet|A1
das Rad|lad|wheel, bike|load!|B1
der Rand|das Land|edge|country|A2
die Rast|die Last|rest, break|burden|B2

# f – w (und v)|v klingt in deutschen Wörtern wie f (Vater), w wie engl. „v“ (Wasser).
der Fall|der Wall|case; fall|rampart|B2
fort|das Wort|away|word|A2
vier|wir|four|we|A1
das Fass|was|barrel|what|B1
feil|weil|for sale (archaic)|because|C2

# Ende -e / -er|-e am Ende: kurzes, neutrales e. -er am Ende klingt fast wie ein kurzes a.
bitte|bitter|please|bitter|A1
die Liebe|lieber|love|rather|A2
eine|einer|a (f.)|one (m.); a (f. Dat.)|A2
die Fische|der Fischer|fish (pl.)|fisherman|A2
die Spiele|der Spieler|games|player|A2
viele|vieler|many|of many|B1

# p/b, t/d, k/g am Anfang|p, t, k mit einem Luftstoß (Hand vor den Mund halten!), b, d, g ohne.
packen|backen|to pack|to bake|A2
das Paar|die Bar|pair|bar|A2
der Teich|der Deich|pond|dyke|B2
die Karten|der Garten|cards|garden|A1
der Kern|gern|core|gladly|B1
die Kasse|die Gasse|till, checkout|alley|A2
der Tank|der Dank|tank|thanks|B1

# nk – ng|ng ist ein einziger Laut – man hört kein g (singen). Bei nk hört man das k.
sinken|singen|to sink|to sing|A2
die Schlanke|die Schlange|the slim woman|snake; queue|B2
der Enkel|der Engel|grandson|angel|A2
die Bank|bang|bank, bench|anxious|C1
`);
window.AKZ_RAW = window.AKZ_RAW || [];
AKZ_RAW.push(`
# Deutsche Wörter: erste Silbe|Einfache deutsche Wörter betont man fast immer auf der ersten Silbe (Stammsilbe).
AR·beit|work|A1|die Arbeit
FRÜH·stück|breakfast|A1|das Frühstück
WO·chen·en·de|weekend|A1|das Wochenende
ANT·wort|answer|A1|die Antwort
A·bend|evening|A1|der Abend

# Trennbare Verben: Vorsilbe betont|an-, auf-, aus-, ein-, mit-, um-, vor-, zu- … sind bei trennbaren Verben betont.
AN·ru·fen|to call|A1|anrufen
EIN·kau·fen|to shop|A1|einkaufen
AUF·ste·hen|to get up|A1|aufstehen
MIT·kom·men|to come along|A2|mitkommen
VOR·stel·len|to introduce|A2|vorstellen
UM·zie·hen|to move house|A2|umziehen

# Untrennbare Verben: Vorsilbe unbetont|be-, ge-, er-, ver-, zer-, ent-, emp-, miss- sind (fast) nie betont.
be·ZAH·len|to pay|A1|bezahlen
ver·STE·hen|to understand|A1|verstehen
er·KLÄ·ren|to explain|A2|erklären
ent·SCHEI·den|to decide|B1|entscheiden
ge·FAL·len|to please|A2|gefallen
zer·STÖ·ren|to destroy|B1|zerstören
emp·FEH·len|to recommend|B1|empfehlen

# Bedeutung hängt vom Akzent ab|Betonte Vorsilbe = trennbar, unbetonte Vorsilbe = untrennbar – mit anderer Bedeutung.
UM·fah·ren|to knock down (Er fährt das Schild um.)|B2|umfahren
um·FAH·ren|to drive around (Er umfährt den Stau.)|B2|umfahren
Ü·ber·set·zen|to ferry across (Wir setzen über.)|C1|übersetzen
ü·ber·SET·zen|to translate (Sie übersetzt den Text.)|A2|übersetzen
wie·der·HO·len|to repeat|A1|wiederholen
un·ter·SCHREI·ben|to sign|A2|unterschreiben

# Fremdwörter: Endung betont|-ion, -tät, -ik, -ie, -ieren, -ent, -ant, -eur ziehen den Akzent auf sich (bei -ieren: auf ie).
In·for·ma·TION|information|A2|die Information
u·ni·ver·si·TÄT|university|A2|die Universität
Mu·SIK|music|A1|die Musik
stu·DIE·ren|to study|A1|studieren
te·le·fo·NIE·ren|to phone|A1|telefonieren
Stu·DENT|student|A1|der Student
In·ge·NIEUR|engineer|A2|der Ingenieur
Bi·o·lo·GIE|biology|A2|die Biologie
Bä·cke·REI|bakery|A1|die Bäckerei
Re·stau·RANT|restaurant|A1|das Restaurant
Bü·RO|office|A1|das Büro

# Komposita: erstes Wort betont|Bei zusammengesetzten Nomen trägt der erste Teil den Hauptakzent.
KÜHL·schrank|fridge|A1|der Kühlschrank
BAHN·hof|station|A1|der Bahnhof
SPRACH·kurs|language course|A1|der Sprachkurs
ZAHN·bürs·te|toothbrush|A2|die Zahnbürste
KRAN·ken·haus|hospital|A1|das Krankenhaus

# Ausnahmen, die man sich merken muss|Diese häufigen Wörter folgen nicht der Grundregel.
zu·RÜCK|back|A1|zurück
viel·LEICHT|perhaps|A1|vielleicht
zu·SAM·men|together|A1|zusammen
Fo·REL·le|trout|B1|die Forelle
le·BEN·dig|alive, lively|B1|lebendig
`);
window.LAUT_RAW = window.LAUT_RAW || [];
LAUT_RAW.push(`
# ich-Laut oder ach-Laut?|ich-Laut (weich, vorn)|ach-Laut (hart, hinten)|Nach a, o, u, au → ach-Laut (Buch). Nach allen anderen Vokalen und Konsonanten und in -chen → ich-Laut (Bücher, Milch, Mädchen).
das Buch|b|book|A1
die Bücher|a|books|A1
die Nacht|b|night|A1
die Nächte|a|nights|A2
die Milch|a|milk|A1
auch|b|also|A1
das Mädchen|a|girl|A1
kochen|b|to cook|A1
die Köchin|a|(female) cook|A2
die Tochter|b|daughter|A1
die Töchter|a|daughters|A2
durch|a|through|A2
das Dach|b|roof|A2
die Dächer|a|roofs|B1
sprechen|a|to speak|A1
die Sprache|b|language|A1
wichtig|a|important|A1
der Besuch|b|visit|A2
leicht|a|light, easy|A1
brauchen|b|to need|A1

# Vokal lang oder kurz?|lang|kurz|Lang: Doppelvokal, Vokal + h, ie, meist vor nur einem Konsonanten. Kurz: vor Doppelkonsonant, ck, tz, meist vor mehreren Konsonanten.
fahren|a|to drive|A1
der Wagen|a|car|A1
das Wasser|b|water|A1
kommen|b|to come|A1
der Tee|a|tea|A1
das Bett|b|bed|A1
das Boot|a|boat|A2
die Brücke|b|bridge|A2
die Straße|a|street|A1
die Katze|b|cat|A1
die Liebe|a|love|A1
der Fluss|b|river|A2
der Fuß|a|foot|A1
die Suppe|b|soup|A1
gut|a|good|A1
der Mond|a|moon|A2
der Schlüssel|b|key|A1

# st/sp: wie geschrieben oder scht/schp?|scht / schp|st / sp|Am Anfang eines Wortes oder Wortteils: scht, schp (Stadt, spät, verstehen). In der Mitte und am Ende: st, sp (Fenster, Wespe).
der Stuhl|a|chair|A1
die Schwester|b|sister|A1
spielen|a|to play|A1
das Fenster|b|window|A1
verstehen|a|to understand|A1
der Herbst|b|autumn|A1
das Frühstück|a|breakfast|A1
die Wespe|b|wasp|B1
die Sprache|a|language|A1
fast|b|almost|A2
besprechen|a|to discuss|B1
gestern|b|yesterday|A1
`);
