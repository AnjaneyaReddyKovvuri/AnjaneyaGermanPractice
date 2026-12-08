// Grammar data.
// VERBS: level|infinitive (· marks separable prefix, "sich " = reflexive)|du-present|er-present|Präteritum (ich)|Partizip II|aux (h/s)|English|flags
//   Leave du/er/Präteritum empty for regular (weak) forms – they are generated.
//   flags: T = transitive (passive forms drilled), I:xxx = du-imperative override, K = synthetic Konjunktiv II is common (käme, ginge ...)
window.VERBS_RAW = `
A1|fahren|fährst|fährt|fuhr|gefahren|s|to drive, to go|
A2|laufen|läufst|läuft|lief|gelaufen|s|to run, to walk|
A1|schlafen|schläfst|schläft|schlief|geschlafen|h|to sleep|
A2|tragen|trägst|trägt|trug|getragen|h|to carry, to wear|T
B1|halten|hältst|hält|hielt|gehalten|h|to hold, to stop|K
B1|lassen|lässt|lässt|ließ|gelassen|h|to let, to leave|K
B1|fallen|fällst|fällt|fiel|gefallen|s|to fall|
A1|geben|gibst|gibt|gab|gegeben|h|to give|TK
A1|nehmen|nimmst|nimmt|nahm|genommen|h|to take|T
A1|sprechen|sprichst|spricht|sprach|gesprochen|h|to speak|T
A2|treffen|triffst|trifft|traf|getroffen|h|to meet, to hit|T
A1|helfen|hilfst|hilft|half|geholfen|h|to help|
A1|essen|isst|isst|aß|gegessen|h|to eat|T
A1|lesen|liest|liest|las|gelesen|h|to read|T
A1|sehen|siehst|sieht|sah|gesehen|h|to see|T
A2|vergessen|vergisst|vergisst|vergaß|vergessen|h|to forget|T
B1|werfen|wirfst|wirft|warf|geworfen|h|to throw|T
B1|sterben|stirbst|stirbt|starb|gestorben|s|to die|
B1|empfehlen|empfiehlst|empfiehlt|empfahl|empfohlen|h|to recommend|T
A1|gehen|||ging|gegangen|s|to go|K
A1|kommen|||kam|gekommen|s|to come|K
A2|bleiben|||blieb|geblieben|s|to stay|K
A1|schreiben|||schrieb|geschrieben|h|to write|T
A1|finden|||fand|gefunden|h|to find|TK
A1|trinken|||trank|getrunken|h|to drink|T
A2|singen|||sang|gesungen|h|to sing|T
A2|beginnen|||begann|begonnen|h|to begin|T
B1|gewinnen|||gewann|gewonnen|h|to win|T
A2|liegen|||lag|gelegen|h|to lie (be lying)|K
A2|sitzen|||saß|gesessen|h|to sit|K
A2|stehen|||stand|gestanden|h|to stand|K
A1|verstehen|||verstand|verstanden|h|to understand|T
A2|fliegen|||flog|geflogen|s|to fly|
B1|ziehen|||zog|gezogen|h|to pull|T
B1|schließen|||schloss|geschlossen|h|to close|T
A2|bitten|||bat|gebeten|h|to ask (request)|T
A2|denken|||dachte|gedacht|h|to think|K
A2|bringen|||brachte|gebracht|h|to bring|TK
A2|kennen|||kannte|gekannt|h|to know (be familiar with)|
B1|nennen|||nannte|genannt|h|to name, to call|T
B1|tun|||tat|getan|h|to do|K
A1|an·rufen|||rief|angerufen|h|to call (phone)|T
A2|ein·laden|lädst|lädt|lud|eingeladen|h|to invite|T
A1|auf·stehen|||stand|aufgestanden|s|to get up|
A2|an·fangen|fängst|fängt|fing|angefangen|h|to begin|T
A2|ein·steigen|||stieg|eingestiegen|s|to get on/in|
A1|fern·sehen|siehst|sieht|sah|ferngesehen|h|to watch TV|
A1|arbeiten||||gearbeitet|h|to work|
A1|machen||||gemacht|h|to make, to do|T
A1|kaufen||||gekauft|h|to buy|T
A2|reisen||||gereist|s|to travel|
A2|warten||||gewartet|h|to wait|
A2|öffnen||||geöffnet|h|to open|T
B1|ändern||||geändert|h|to change|T
B1|sammeln||||gesammelt|h|to collect|T
A2|studieren||||studiert|h|to study|
A2|erklären||||erklärt|h|to explain|T
A1|ein·kaufen||||eingekauft|h|to shop|
A2|sich freuen||||gefreut|h|to be glad|
A2|sich erinnern||||erinnert|h|to remember|
A2|sich an·ziehen|||zog|angezogen|h|to get dressed|
B2|verbieten|||verbot|verboten|h|to forbid|T
B2|vergleichen|||verglich|verglichen|h|to compare|T
B2|entscheiden|||entschied|entschieden|h|to decide|T
B2|beschreiben|||beschrieb|beschrieben|h|to describe|T
B2|unterschreiben|||unterschrieb|unterschrieben|h|to sign|T
B2|erfahren|erfährst|erfährt|erfuhr|erfahren|h|to find out, to experience|
B2|verlassen|verlässt|verlässt|verließ|verlassen|h|to leave|T
B2|gelten|giltst|gilt|galt|gegolten|h|to be valid, to count as|I:gilt
B2|vermeiden|||vermied|vermieden|h|to avoid|T
B2|leiden|||litt|gelitten|h|to suffer|
B2|schweigen|||schwieg|geschwiegen|h|to be silent|
B2|streiten|||stritt|gestritten|h|to argue|
B2|greifen|||griff|gegriffen|h|to grab, to reach|
B2|wachsen|wächst|wächst|wuchs|gewachsen|s|to grow|
B2|brechen|brichst|bricht|brach|gebrochen|h|to break|T
B2|stehlen|stiehlst|stiehlt|stahl|gestohlen|h|to steal|T
B2|messen|misst|misst|maß|gemessen|h|to measure|T
B2|schieben|||schob|geschoben|h|to push|T
B2|fliehen|||floh|geflohen|s|to flee|
B2|zwingen|||zwang|gezwungen|h|to force|T
B2|zu·nehmen|nimmst|nimmt|nahm|zugenommen|h|to increase|
B2|bei·tragen|trägst|trägt|trug|beigetragen|h|to contribute|
B2|vor·schlagen|schlägst|schlägt|schlug|vorgeschlagen|h|to suggest|T
B2|statt·finden|||fand|stattgefunden|h|to take place|
B2|ab·schließen|||schloss|abgeschlossen|h|to complete, to lock|T
B2|sich entscheiden|||entschied|entschieden|h|to decide (oneself)|
B2|sich beschweren||||beschwert|h|to complain|
B2|sich vor·stellen||||vorgestellt|h|to introduce oneself; to imagine|
B2|unterstützen||||unterstützt|h|to support|T
B2|berücksichtigen||||berücksichtigt|h|to take into account|T
B2|sich ein·setzen||||eingesetzt|h|to stand up for|
C1|betreiben|||betrieb|betrieben|h|to operate, to run|T
C1|erwerben|erwirbst|erwirbt|erwarb|erworben|h|to acquire|T
C1|verderben|verdirbst|verdirbt|verdarb|verdorben|h|to spoil, to ruin|T
C1|gedeihen|||gedieh|gediehen|s|to thrive|
C1|schwinden|||schwand|geschwunden|s|to dwindle|
C1|weichen|||wich|gewichen|s|to give way, to yield|
C1|meiden|||mied|gemieden|h|to shun, to avoid|T
C1|bergen|birgst|birgt|barg|geborgen|h|to hold, to rescue|T
C1|hervor·heben|||hob|hervorgehoben|h|to emphasise|T
C1|unterliegen|||unterlag|unterlegen|s|to be subject to; to lose|
C1|bestreiten|||bestritt|bestritten|h|to dispute, to deny|T
C1|beschließen|||beschloss|beschlossen|h|to resolve, to decide|T
C1|verschwinden|||verschwand|verschwunden|s|to disappear|
C1|schaffen|||schuf|geschaffen|h|to create|T
C1|gleichen|||glich|geglichen|h|to resemble|
C1|ringen|||rang|gerungen|h|to wrestle, to struggle|
C1|schelten|schiltst|schilt|schalt|gescholten|h|to scold|TI:schilt
C1|bei·messen|misst|misst|maß|beigemessen|h|to attach (importance)|T
C1|erörtern||||erörtert|h|to discuss in depth|T
C1|vernachlässigen||||vernachlässigt|h|to neglect|T
C1|sich bewähren||||bewährt|h|to prove itself|
C1|sich ab·zeichnen||||abgezeichnet|h|to emerge|
C1|ein·räumen||||eingeräumt|h|to concede|T
C2|gären|||gor|gegoren|h|to ferment|
C2|glimmen|||glomm|geglommen|h|to smoulder, to glow|
C2|klimmen|||klomm|geklommen|s|to climb (gehoben)|
C2|triefen|||troff|getrieft|h|to drip|
C2|dreschen|drischst|drischt|drosch|gedroschen|h|to thresh; to bash|T
C2|flechten|flichtst|flicht|flocht|geflochten|h|to braid, to weave|T
C2|quellen|quillst|quillt|quoll|gequollen|s|to well up, to swell|
C2|schinden|||schindete|geschunden|h|to maltreat; to slave away|T
C2|speien|||spie|gespien|h|to spit, to spew|T
C2|sieden|||sott|gesotten|h|to boil, to seethe|T
C2|bersten|birst|birst|barst|geborsten|s|to burst|
C2|erlöschen|erlischst|erlischt|erlosch|erloschen|s|to go out, to expire|
C2|gebären|gebierst|gebiert|gebar|geboren|h|to give birth to|T
C2|verdrießen|||verdross|verdrossen|h|to annoy, to vex|T
C2|sprießen|||spross|gesprossen|s|to sprout|
C2|melken|||molk|gemolken|h|to milk|T
C2|verbleichen|||verblich|verblichen|s|to fade; to pass away|
C2|an·prangern||||angeprangert|h|to denounce|T
C2|verunglimpfen||||verunglimpft|h|to vilify|T
C2|vereiteln||||vereitelt|h|to thwart, to foil|T
C2|ahnden||||geahndet|h|to punish, to penalise|T
C2|geloben||||gelobt|h|to vow|T
A1|heißen|||hieß|geheißen|h|to be called|
A1|wohnen||||gewohnt|h|to live, reside|
A1|spielen||||gespielt|h|to play|T
A1|lernen||||gelernt|h|to learn, study|T
A1|kochen||||gekocht|h|to cook|T
A1|hören||||gehört|h|to hear, listen|T
A1|sagen||||gesagt|h|to say|T
A1|fragen||||gefragt|h|to ask|T
A1|brauchen||||gebraucht|h|to need|T
A1|kosten||||gekostet|h|to cost|
A1|suchen||||gesucht|h|to look for|T
A1|lieben||||geliebt|h|to love|T
A2|leben||||gelebt|h|to live, be alive|
A2|tanzen||||getanzt|h|to dance|
A2|schwimmen|||schwamm|geschwommen|s|to swim|
A2|besuchen||||besucht|h|to visit|T
A2|bezahlen||||bezahlt|h|to pay (for)|T
A2|duschen||||geduscht|h|to shower|
A2|waschen|wäschst|wäscht|wusch|gewaschen|h|to wash|T
A2|schenken||||geschenkt|h|to give (as a present)|T
A2|zeigen||||gezeigt|h|to show|T
A2|erzählen||||erzählt|h|to tell (a story)|T
A2|putzen||||geputzt|h|to clean|T
A2|bestellen||||bestellt|h|to order|T
A2|bekommen|||bekam|bekommen|h|to get, receive|
A2|glauben||||geglaubt|h|to believe, think|
A2|mit·kommen|||kam|mitgekommen|s|to come along|
A2|aus·steigen|||stieg|ausgestiegen|s|to get off/out|
A2|um·steigen|||stieg|umgestiegen|s|to change (trains)|
A2|an·kommen|||kam|angekommen|s|to arrive|
A2|ab·fahren|fährst|fährt|fuhr|abgefahren|s|to depart|
`;

// Irregular core verbs with explicit tables
window.VERBS_SPECIAL = [
  {level:'A1', inf:'sein', en:'to be', aux:'sein', part:'gewesen',
   pres:['bin','bist','ist','sind','seid','sind'], prat:['war','warst','war','waren','wart','waren'],
   k2:['wäre','wärst','wäre','wären','wärt','wären'], k1:['sei','seist','sei','seien','seiet','seien'], imp:['sei','seid','seien Sie']},
  {level:'A1', inf:'haben', en:'to have', aux:'haben', part:'gehabt', trans:false,
   pres:['habe','hast','hat','haben','habt','haben'], prat:['hatte','hattest','hatte','hatten','hattet','hatten'],
   k2:['hätte','hättest','hätte','hätten','hättet','hätten'], imp:['hab','habt','haben Sie']},
  {level:'A2', inf:'werden', en:'to become', aux:'sein', part:'geworden',
   pres:['werde','wirst','wird','werden','werdet','werden'], prat:['wurde','wurdest','wurde','wurden','wurdet','wurden'],
   k2:['würde','würdest','würde','würden','würdet','würden'], imp:['werde','werdet','werden Sie']},
  {level:'A1', inf:'wissen', en:'to know (a fact)', aux:'haben', part:'gewusst',
   pres:['weiß','weißt','weiß','wissen','wisst','wissen'], prat:['wusste','wusstest','wusste','wussten','wusstet','wussten'],
   k2:['wüsste','wüsstest','wüsste','wüssten','wüsstet','wüssten'], imp:null},
  {level:'A1', inf:'können', en:'can, to be able to', aux:'haben', part:'gekonnt', modal:true,
   pres:['kann','kannst','kann','können','könnt','können'], prat:['konnte','konntest','konnte','konnten','konntet','konnten'],
   k2:['könnte','könntest','könnte','könnten','könntet','könnten'], imp:null},
  {level:'A1', inf:'müssen', en:'must, to have to', aux:'haben', part:'gemusst', modal:true,
   pres:['muss','musst','muss','müssen','müsst','müssen'], prat:['musste','musstest','musste','mussten','musstet','mussten'],
   k2:['müsste','müsstest','müsste','müssten','müsstet','müssten'], imp:null},
  {level:'A2', inf:'dürfen', en:'may, to be allowed to', aux:'haben', part:'gedurft', modal:true,
   pres:['darf','darfst','darf','dürfen','dürft','dürfen'], prat:['durfte','durftest','durfte','durften','durftet','durften'],
   k2:['dürfte','dürftest','dürfte','dürften','dürftet','dürften'], imp:null},
  {level:'A2', inf:'sollen', en:'should, to be supposed to', aux:'haben', part:'gesollt', modal:true,
   pres:['soll','sollst','soll','sollen','sollt','sollen'], prat:['sollte','solltest','sollte','sollten','solltet','sollten'],
   k2:['sollte','solltest','sollte','sollten','solltet','sollten'], imp:null},
  {level:'A1', inf:'wollen', en:'to want', aux:'haben', part:'gewollt', modal:true,
   pres:['will','willst','will','wollen','wollt','wollen'], prat:['wollte','wolltest','wollte','wollten','wolltet','wollten'],
   k2:['wollte','wolltest','wollte','wollten','wolltet','wollten'], imp:null},
  {level:'A1', inf:'mögen', en:'to like', aux:'haben', part:'gemocht', modal:true,
   pres:['mag','magst','mag','mögen','mögt','mögen'], prat:['mochte','mochtest','mochte','mochten','mochtet','mochten'],
   k2:['möchte','möchtest','möchte','möchten','möchtet','möchten'], imp:null},
];

// PREPOSITIONS: level|sentence with [article/ending]|wrong options (comma)|case|English
window.PREP_RAW = `
A2|Wir gehen durch [den] Park.|dem,der,des|Akk (durch)|We walk through the park.
A2|Das Geschenk ist für [meine] Mutter.|meiner,meinen,meinem|Akk (für)|The present is for my mother.
A2|Ohne [einen] Regenschirm gehe ich nicht raus.|einem,ein,eines|Akk (ohne)|I'm not going out without an umbrella.
B1|Er hat nichts gegen [den] Plan.|dem,des,die|Akk (gegen)|He has nothing against the plan.
B1|Wir sitzen um [den] Tisch herum.|dem,des,der|Akk (um)|We sit around the table.
A2|Ich fahre mit [dem] Bus zur Arbeit.|den,der,des|Dat (mit)|I take the bus to work.
A2|Nach [dem] Essen gehen wir spazieren.|das,den,des|Dat (nach)|After the meal we go for a walk.
A2|Sie wohnt seit [einem] Jahr in Köln.|ein,einen,eines|Dat (seit)|She has been living in Cologne for a year.
A2|Ich komme gerade von [der] Arbeit.|die,den,des|Dat (von)|I'm just coming from work.
A2|Er arbeitet bei [einer] Bank.|eine,einen,einem|Dat (bei)|He works at a bank.
B1|Gegenüber [dem] Bahnhof ist ein Café.|den,der,des|Dat (gegenüber)|Opposite the station there is a café.
B1|Außer [meinem] Bruder kommen alle.|meinen,meiner,mein|Dat (außer)|Everyone is coming except my brother.
A2|Ich hänge das Bild an [die] Wand.|der,den,dem|Akk – Wohin? (Wechselpräposition)|I hang the picture on the wall.
A2|Das Bild hängt an [der] Wand.|die,den,dem|Dat – Wo? (Wechselpräposition)|The picture is hanging on the wall.
B1|Ich lege das Buch auf [den] Tisch.|dem,der,das|Akk – Wohin? (Wechselpräposition)|I put the book on the table.
B1|Das Buch liegt auf [dem] Tisch.|den,der,das|Dat – Wo? (Wechselpräposition)|The book is lying on the table.
B1|Wir gehen heute Abend in [das] Kino.|dem,den,der|Akk – Wohin? (Wechselpräposition)|We're going to the cinema tonight.
B1|Die Katze schläft unter [dem] Bett.|das,den,der|Dat – Wo? (Wechselpräposition)|The cat is sleeping under the bed.
B1|Stell die Lampe neben [das] Sofa.|dem,den,der|Akk – Wohin? (Wechselpräposition)|Put the lamp next to the sofa.
B1|Zwischen [den] Häusern ist ein kleiner Garten.|die,der,dem|Dat – Wo? (Wechselpräposition)|Between the houses there is a small garden.
B1|Wegen [des] Regens bleiben wir zu Hause.|dem,den,der|Gen (wegen)|Because of the rain we're staying at home.
B1|Während [der] Fahrt habe ich geschlafen.|die,dem,den|Gen (während)|I slept during the journey.
B2|Trotz [des] schlechten Wetters gingen wir wandern.|dem,das,den|Gen (trotz)|Despite the bad weather we went hiking.
B2|Statt [eines] Autos kaufte er ein Fahrrad.|einem,ein,einen|Gen (statt)|Instead of a car he bought a bike.
B2|Innerhalb [einer] Woche muss die Rechnung bezahlt werden.|eine,einem,einen|Gen (innerhalb)|The bill has to be paid within one week.
B2|Außerhalb [der] Stadt sind die Mieten günstiger.|die,dem,den|Gen (außerhalb)|Outside the city rents are cheaper.
B2|Aufgrund [eines] Unfalls ist die Straße gesperrt.|einem,einen,ein|Gen (aufgrund)|The road is closed due to an accident.
B2|Ab [nächster] Woche arbeite ich Teilzeit.|nächste,nächsten,nächstes|Dat (ab)|From next week I'm working part-time.
B2|Er stellte sich hinter [den] Baum.|dem,der,des|Akk – Wohin? (Wechselpräposition)|He went and stood behind the tree.
B2|Über [dem] Sofa hängt ein Spiegel.|das,den,des|Dat – Wo? (Wechselpräposition)|A mirror hangs above the sofa.
C1|Angesichts [der] hohen Kosten wurde das Projekt gestoppt.|die,den,dem|Gen (angesichts)|In view of the high costs the project was stopped.
C1|Hinsichtlich [des] Termins melde ich mich noch.|dem,den,das|Gen (hinsichtlich)|I'll get back to you regarding the appointment.
C1|Infolge [des] Streiks fielen viele Züge aus.|dem,den,der|Gen (infolge)|As a result of the strike many trains were cancelled.
C1|Ungeachtet [der] Kritik hielt sie an ihrem Plan fest.|die,den,dem|Gen (ungeachtet)|Regardless of the criticism she stuck to her plan.
C1|Zugunsten [der] Opfer wurde Geld gesammelt.|die,den,dem|Gen (zugunsten)|Money was collected in favour of the victims.
C1|Mithilfe [eines] Wörterbuchs übersetzte er den Text.|einem,ein,einen|Gen (mithilfe)|With the help of a dictionary he translated the text.
C1|Bezüglich [Ihrer] Anfrage teilen wir Ihnen Folgendes mit.|Ihre,Ihren,Ihrem|Gen (bezüglich)|With regard to your enquiry we inform you of the following.
C1|Entgegen [allen] Erwartungen gewann die Mannschaft.|alle,aller,alles|Dat (entgegen)|Contrary to all expectations the team won.
C1|Anlässlich [seines] Geburtstags gab es eine Feier.|seinem,seinen,sein|Gen (anlässlich)|On the occasion of his birthday there was a party.
C2|Ungeachtet [der] Kritik hielt er an seinem Plan fest.|die,den,dem|Gen (ungeachtet)|Regardless of the criticism he stuck to his plan.
C2|Kraft [seines] Amtes ordnete er die Räumung an.|seinem,seinen,sein|Gen (kraft)|By virtue of his office he ordered the evacuation.
C2|Zwecks [besserer] Verständigung wurde ein Dolmetscher bestellt.|bessere,besseren,besserem|Gen (zwecks)|For better communication an interpreter was booked.
C2|Mangels [ausreichender] Beweise wurde er freigesprochen.|ausreichende,ausreichenden,ausreichendem|Gen (mangels)|For lack of sufficient evidence he was acquitted.
C2|Vorbehaltlich [der] Zustimmung des Vorstands tritt der Vertrag in Kraft.|die,dem,den|Gen (vorbehaltlich)|Subject to the board's approval the contract comes into force.
C2|Unbeschadet [seiner] Verdienste muss er zurücktreten.|seinen,seine,seinem|Gen (unbeschadet)|Notwithstanding his merits he must resign.
C2|Seitens [der] Behörden gab es keine Stellungnahme.|die,den,dem|Gen (seitens)|There was no statement on the part of the authorities.
C2|Eingedenk [des] Risikos verzichtete sie auf die Reise.|dem,das,den|Gen (eingedenk)|Mindful of the risk she did without the trip.
C2|Inmitten [des] Trubels blieb sie ganz ruhig.|dem,den,das|Gen (inmitten)|In the midst of the bustle she remained completely calm.
C2|Unweit [des] Bahnhofs liegt ein kleines Hotel.|dem,den,das|Gen (unweit)|Not far from the station there's a small hotel.
C2|Zeit [seines] Lebens blieb er seiner Heimat treu.|seinem,sein,seinen|Gen (zeit)|All his life he remained loyal to his homeland.
C2|Dem Vertrag [zufolge] ist die Miete monatlich zu zahlen.|wegen,trotz,statt|Dat (zufolge, nachgestellt)|According to the contract the rent is payable monthly.
C2|Um des lieben Friedens [willen] gab sie nach.|wegen,halber,statt|Gen (um … willen)|For the sake of peace she gave in.
C2|Der Ordnung [halber] weise ich darauf hin.|wegen,willen,zufolge|Gen (halber, nachgestellt)|For the record, I'd like to point this out.
A1|Ich komme aus [der] Türkei.|die,den,das|Dat (aus)|I come from Turkey.
A1|Wir fahren mit [dem] Zug nach Hamburg.|den,die,der|Dat (mit)|We're taking the train to Hamburg.
A1|Der Kaffee ist für [dich].|dir,du,deiner|Akk (für)|The coffee is for you.
A1|Ich wohne bei [meinen] Eltern.|meine,meiner,meinem|Dat (bei)|I live with my parents.
A1|Wir gehen heute in [den] Park.|dem,der,das|Akk – Wohin? (Wechselpräposition)|We're going to the park today.
A1|Die Kinder spielen in [dem] Garten.|den,die,das|Dat – Wo? (Wechselpräposition)|The children are playing in the garden.
A2|Ich lege das Buch auf [den] Tisch.|dem,der,das|Akk – Wohin? (Wechselpräposition)|I put the book on the table.
A2|Das Buch liegt auf [dem] Tisch.|den,der,das|Dat – Wo? (Wechselpräposition)|The book is lying on the table.
A2|Die Katze schläft unter [dem] Bett.|das,den,der|Dat – Wo? (Wechselpräposition)|The cat sleeps under the bed.
A2|Er stellt das Fahrrad vor [das] Haus.|dem,den,der|Akk – Wohin? (Wechselpräposition)|He puts the bike in front of the house.
A2|Ich gehe heute zu [meiner] Oma.|meine,meinen,meinem|Dat (zu)|I'm going to my grandma's today.
A2|Wir gehen ohne [unseren] Hund spazieren.|unserem,unser,unseres|Akk (ohne)|We're going for a walk without our dog.
`;

// VERB + PREPOSITION: level|verb|preposition|case|English|sentence with [preposition]
window.REKTION_RAW = `
A2|sich freuen|auf|Akk|to look forward to|Ich freue mich schon [auf] den Urlaub.
A2|sich freuen|über|Akk|to be happy about|Sie freut sich sehr [über] das Geschenk.
A2|warten|auf|Akk|to wait for|Wir warten seit einer Stunde [auf] den Bus.
A2|sich interessieren|für|Akk|to be interested in|Ich interessiere mich [für] Geschichte.
B1|denken|an|Akk|to think of|Ich denke oft [an] meine Familie.
B1|sich erinnern|an|Akk|to remember|Erinnerst du dich [an] unseren ersten Urlaub?
B1|sich kümmern|um|Akk|to take care of|Wer kümmert sich [um] den Hund?
B1|Angst haben|vor|Dat|to be afraid of|Mein Sohn hat Angst [vor] Hunden.
B1|träumen|von|Dat|to dream of|Sie träumt [von] einem eigenen Haus.
B1|teilnehmen|an|Dat|to take part in|Ich nehme [an] einem Deutschkurs teil.
B1|sich beschweren|über|Akk|to complain about|Die Gäste beschweren sich [über] den Lärm.
B1|sich bewerben|um|Akk|to apply for|Er bewirbt sich [um] eine Stelle als Ingenieur.
B1|sprechen|über|Akk|to talk about|Wir müssen [über] dein Zeugnis sprechen.
B1|fragen|nach|Dat|to ask about/for|Der Tourist fragt [nach] dem Weg.
B1|sich gewöhnen|an|Akk|to get used to|Ich habe mich [an] das frühe Aufstehen gewöhnt.
B1|sich verabreden|mit|Dat|to arrange to meet|Ich habe mich [mit] Anna verabredet.
B1|helfen|bei|Dat|to help with|Kannst du mir [bei] den Hausaufgaben helfen?
B1|sich entschuldigen|für|Akk|to apologise for|Ich entschuldige mich [für] die Verspätung.
B1|einladen|zu|Dat|to invite to|Sie hat mich [zu] ihrer Hochzeit eingeladen.
B1|sich ärgern|über|Akk|to be annoyed about|Er ärgert sich [über] seinen Chef.
B1|gehören|zu|Dat|to belong to, be part of|Das gehört [zu] meinen Aufgaben.
B1|sich unterhalten|mit|Dat|to talk with|Ich habe mich lange [mit] ihm unterhalten.
B2|sich beschäftigen|mit|Dat|to deal with, be occupied with|Ich beschäftige mich gerade [mit] einem neuen Projekt.
B2|abhängen|von|Dat|to depend on|Das hängt [von] der Situation ab.
B2|bestehen|aus|Dat|to consist of|Das Team besteht [aus] fünf Personen.
B2|sich verlassen|auf|Akk|to rely on|Du kannst dich [auf] mich verlassen.
B2|sich konzentrieren|auf|Akk|to concentrate on|Ich kann mich nicht [auf] die Arbeit konzentrieren.
B2|verzichten|auf|Akk|to do without|Er verzichtet [auf] Fleisch.
B2|sich bedanken|für|Akk|to say thank you for|Ich bedanke mich [für] Ihre Hilfe.
B2|sich einsetzen|für|Akk|to stand up for|Sie setzt sich [für] den Umweltschutz ein.
B2|beitragen|zu|Dat|to contribute to|Jeder kann [zu] einem besseren Klima beitragen.
B2|sich entscheiden|für|Akk|to decide on|Ich habe mich [für] das teurere Modell entschieden.
B2|leiden|unter|Dat|to suffer from (circumstances)|Viele Menschen leiden [unter] dem Stress.
B2|zweifeln|an|Dat|to doubt|Ich zweifle [an] seiner Ehrlichkeit.
B2|sich wundern|über|Akk|to be surprised at|Ich wundere mich [über] seine Reaktion.
B2|sich beziehen|auf|Akk|to refer to|Ich beziehe mich [auf] Ihr Schreiben.
B2|sich auseinandersetzen|mit|Dat|to deal with critically|Wir haben uns [mit] dem Thema auseinandergesetzt.
B2|sich sehnen|nach|Dat|to long for|Sie sehnt sich [nach] ihrer Heimat.
B2|sich eignen|für|Akk|to be suitable for|Das Buch eignet sich gut [für] Anfänger.
B2|achten|auf|Akk|to pay attention to|Bitte achten Sie [auf] Ihr Gepäck.
B2|sich halten|an|Akk|to stick to (rules)|Man muss sich [an] die Regeln halten.
C1|sich befassen|mit|Dat|to deal with, examine|Die Studie befasst sich [mit] den Folgen der Digitalisierung.
C1|hinweisen|auf|Akk|to point out|Ich möchte Sie [auf] einen Fehler hinweisen.
C1|beruhen|auf|Dat|to be based on|Die Geschichte beruht [auf] wahren Begebenheiten.
C1|sich berufen|auf|Akk|to cite, invoke|Er beruft sich [auf] ein Gesetz aus dem Jahr 1990.
C1|appellieren|an|Akk|to appeal to|Die Regierung appelliert [an] die Vernunft der Bürger.
C1|plädieren|für|Akk|to plead for, argue for|Die Experten plädieren [für] strengere Regeln.
C1|verfügen|über|Akk|to have at one's disposal|Sie verfügt [über] langjährige Erfahrung.
C1|sich abfinden|mit|Dat|to come to terms with|Er hat sich [mit] der Situation abgefunden.
C1|zurückführen|auf|Akk|to attribute to|Der Unfall ist [auf] menschliches Versagen zurückzuführen.
C1|resultieren|aus|Dat|to result from|Die Probleme resultieren [aus] mangelnder Kommunikation.
C1|sich beschränken|auf|Akk|to limit oneself to|Ich beschränke mich [auf] das Wesentliche.
C1|hindern|an|Dat|to prevent from|Niemand kann dich [an] deinem Glück hindern.
C1|bestehen|auf|Dat|to insist on|Der Kunde besteht [auf] einer Rückerstattung.
C1|sich erkundigen|nach|Dat|to enquire about|Sie erkundigte sich [nach] den Öffnungszeiten.
C1|Bezug nehmen|auf|Akk|to refer to (formal)|Ich nehme Bezug [auf] unser Telefonat.
C1|neigen|zu|Dat|to tend towards|Er neigt [zu] Übertreibungen.
C2|erpicht sein|auf|Akk|to be keen on|Er ist nicht gerade [auf] Ärger erpicht.
C2|gefeit sein|gegen|Akk|to be immune to|Niemand ist [gegen] Irrtümer gefeit.
C2|sich ergehen|in|Dat|to hold forth in, to indulge in|Er erging sich [in] endlosen Ausführungen.
C2|buhlen|um|Akk|to court, to vie for|Die Parteien buhlen [um] die Gunst der Wähler.
C2|hadern|mit|Dat|to be at odds with|Sie hadert [mit] ihrem Schicksal.
C2|sich lossagen|von|Dat|to break away from|Er hat sich [von] seiner Partei losgesagt.
C2|gereichen|zu|Dat|to redound to|Das gereicht ihm [zu] großer Ehre.
C2|sich verwahren|gegen|Akk|to protest against|Ich verwahre mich [gegen] diese Unterstellung.
C2|fußen|auf|Dat|to be based on|Die Theorie fußt [auf] jahrelanger Forschung.
C2|zehren|von|Dat|to live off, to draw on|Er zehrt noch immer [von] seinem früheren Ruhm.
C2|sich ergötzen|an|Dat|to delight in|Er ergötzt sich [an] ihrem Unglück.
C2|abzielen|auf|Akk|to be aimed at|Die Maßnahme zielt [auf] eine Senkung der Kosten ab.
C2|anknüpfen|an|Akk|to build on, to tie in with|Wir knüpfen [an] die Ergebnisse des letzten Treffens an.
C2|einhergehen|mit|Dat|to go hand in hand with|Der Wandel geht [mit] großen Unsicherheiten einher.
C2|herrühren|von|Dat|to stem from|Die Probleme rühren [von] der schlechten Planung her.
C2|sich verbürgen|für|Akk|to vouch for|Ich verbürge mich [für] seine Zuverlässigkeit.
C2|trachten|nach|Dat|to strive for|Er trachtet [nach] Macht und Einfluss.
`;

// CONJUNCTIONS: level|sentence with [conjunction]|wrong options|type|English
// type: K = coordinating (no effect on word order), S = subordinating (verb at end),
//       A = conjunctional adverb (verb comes right after it), Z = two-part, I = infinitive clause (zu)
window.CONJ_RAW = `
A2|Ich bleibe heute zu Hause, [weil] ich krank bin.|denn,deshalb,obwohl|S|I'm staying at home today because I'm ill.
A2|Ich bleibe heute zu Hause, [denn] ich bin krank.|weil,deshalb,dass|K|I'm staying at home today, for I am ill.
A2|Ich bin krank, [deshalb] bleibe ich heute zu Hause.|weil,denn,obwohl|A|I'm ill, so I'm staying at home today.
B1|[Obwohl] es regnet, gehen wir spazieren.|Trotzdem,Weil,Wenn|S|Although it's raining, we're going for a walk.
B1|Es regnet, [trotzdem] gehen wir spazieren.|obwohl,deshalb,denn|A|It's raining; nevertheless we're going for a walk.
B1|Ich weiß nicht, [ob] er morgen kommt.|dass,wenn,weil|S|I don't know whether he is coming tomorrow.
A2|Ich glaube, [dass] er recht hat.|ob,wenn,weil|S|I think that he is right.
B1|[Als] ich ein Kind war, wohnte ich in Wien.|Wenn,Wann,Ob|S|When I was a child I lived in Vienna.
A2|[Wenn] ich Zeit habe, rufe ich dich an.|Als,Wann,Ob|S|If/when I have time I'll call you.
B1|Ich lerne Deutsch, [damit] meine Chancen auf dem Arbeitsmarkt steigen.|um,dass,denn|S|I'm learning German so that my chances on the job market improve.
B1|Ich lerne Deutsch, [um] in Deutschland zu arbeiten.|damit,für,dass|I|I'm learning German in order to work in Germany.
A2|Er trinkt keinen Kaffee, [sondern] Tee.|aber,oder,denn|K|He doesn't drink coffee but tea.
A1|Wir können ins Kino gehen [oder] zu Hause bleiben.|aber,denn,sondern|K|We can go to the cinema or stay at home.
B1|[Bevor] du gehst, mach bitte das Licht aus.|Nachdem,Während,Als|S|Before you go, please turn off the light.
B1|[Nachdem] wir gegessen hatten, gingen wir spazieren.|Bevor,Während,Wenn|S|After we had eaten we went for a walk.
B1|[Während] ich koche, deckst du den Tisch.|Nachdem,Bevor,Seit|S|While I cook, you set the table.
B1|Ich weiß nicht, [wann] der Zug abfährt.|wenn,als,ob|S|I don't know when the train leaves.
A1|Das Essen war lecker, [aber] sehr teuer.|sondern,denn,oder|K|The food was tasty but very expensive.
B2|[Seitdem] er in Berlin wohnt, ist er viel glücklicher.|Nachdem,Während,Sobald|S|Since he has been living in Berlin he's much happier.
B2|[Sobald] ich zu Hause bin, schreibe ich dir.|Solange,Bevor,Seitdem|S|As soon as I'm home I'll write to you.
B2|[Falls] es regnet, fällt das Fest aus.|Obwohl,Ob,Sodass|S|In case it rains, the party will be cancelled.
B2|Er war so müde, [dass] er sofort einschlief.|damit,ob,weil|S|He was so tired that he fell asleep immediately.
B2|Es hat stark geschneit, [sodass] die Straßen gesperrt wurden.|damit,obwohl,falls|S|It snowed heavily, so that the roads were closed.
B2|Man lernt eine Sprache am besten, [indem] man viel spricht.|damit,sodass,ob|S|You learn a language best by speaking a lot.
B2|Er verließ den Raum, [ohne] ein Wort zu sagen.|damit,indem,dass|I|He left the room without saying a word.
B2|[Je] mehr ich übe, desto besser spreche ich.|Desto,So,Wenn|Z|The more I practise, the better I speak.
B2|Ich spreche [sowohl] Englisch als auch Französisch.|weder,entweder,zwar|Z|I speak both English and French.
B2|Er hat [weder] Zeit noch Geld.|sowohl,entweder,zwar|Z|He has neither time nor money.
B2|[Entweder] du hilfst mir, oder ich mache es allein.|Weder,Sowohl,Zwar|Z|Either you help me or I'll do it alone.
B2|Das Hotel ist [zwar] teuer, aber sehr schön.|sowohl,weder,je|Z|The hotel is expensive, admittedly, but very nice.
B2|Sie ist nicht nur klug, [sondern] auch sehr freundlich.|aber,und,denn|Z|She is not only clever but also very friendly.
B2|[Anstatt] zu lernen, spielt er Computerspiele.|Ohne,Um,Damit|I|Instead of studying he plays computer games.
B2|[Solange] du Fieber hast, solltest du im Bett bleiben.|Sobald,Seitdem,Als|S|As long as you have a fever you should stay in bed.
B2|Er ist nicht gekommen, [obwohl] er es versprochen hatte.|weil,trotzdem,damit|S|He didn't come, although he had promised.
C1|[Sofern] keine Einwände bestehen, beginnen wir morgen.|Sodass,Obgleich,Indem|S|Provided there are no objections, we'll start tomorrow.
C1|[Obgleich] er sich sehr bemühte, scheiterte er.|Sofern,Sodass,Zumal|S|Although he tried very hard, he failed.
C1|Er liebt die Stadt, [wohingegen] sie das Land bevorzugt.|sodass,sofern,indem|S|He loves the city, whereas she prefers the countryside.
C1|Ich komme heute nicht mit, [zumal] ich morgen früh aufstehen muss.|sodass,obgleich,sofern|S|I'm not coming along today, especially since I have to get up early tomorrow.
C1|Er kann kaum gehen, [geschweige denn] rennen.|sondern,sowie,zumal|K|He can hardly walk, let alone run.
C1|Die Kosten stiegen; [infolgedessen] wurde das Projekt gestoppt.|obgleich,sofern,zumal|A|Costs rose; as a result the project was stopped.
C1|[Ehe] wir eine Entscheidung treffen, sollten wir alle Fakten prüfen.|Indem,Sofern,Sodass|S|Before we make a decision we should check all the facts.
C1|[Wenngleich] die Lage ernst ist, gibt es Grund zur Hoffnung.|Sofern,Sodass,Zumal|S|Although the situation is serious, there is reason for hope.
C1|[Soweit] ich weiß, ist das Büro heute geschlossen.|Sodass,Zumal,Indem|S|As far as I know, the office is closed today.
C1|Die Kritik war hart. [Nichtsdestotrotz] hielt er an seinem Plan fest.|Obgleich,Zumal,Sofern|A|The criticism was harsh. Nonetheless he stuck to his plan.
C1|Er hat das Angebot abgelehnt, [weshalb] wir nun einen neuen Partner suchen.|obwohl,damit,sofern|S|He declined the offer, which is why we are now looking for a new partner.
C1|Die Firma hat expandiert, [wobei] vor allem der Export gewachsen ist.|sodass,zumal,sofern|S|The company expanded, with exports growing in particular.
C1|[Insofern] du recht hast, sollten wir den Plan ändern.|Sodass,Zumal,Indem|S|Insofar as you're right, we should change the plan.
C2|[Insofern] die Angaben stimmen, ist der Antrag zulässig.|Indem,Sodass,Obschon|S|Insofar as the information is correct, the application is admissible.
C2|[Obschon] er reich war, lebte er bescheiden.|Sofern,Sodass,Indem|S|Although he was rich, he lived modestly.
C2|Er schwieg, [wiewohl] er alles wusste.|sodass,sofern,indem|S|He said nothing, although he knew everything.
C2|Das Projekt ist gescheitert, [mithin] müssen wir neu planen.|weil,obwohl,sofern|A|The project has failed; consequently we must start planning again.
C2|Er ist krank, [gleichwohl] kommt er zur Arbeit.|obwohl,weil,damit|A|He is ill; nevertheless he comes to work.
C2|[Kaum] dass er angekommen war, klingelte das Telefon.|Sobald,Bevor,Nachdem|S|He had hardly arrived when the phone rang.
C2|[Ehe] wir entscheiden, sollten wir alle Fakten kennen.|Sobald,Nachdem,Seitdem|S|Before we decide, we should know all the facts.
C2|[Soweit] ich informiert bin, ist die Stelle noch frei.|Sodass,Indem,Obschon|S|As far as I know, the position is still vacant.
C2|Wir müssen sparen, [andernfalls] droht die Insolvenz.|obwohl,weil,sofern|A|We must save; otherwise insolvency looms.
C2|Er verließ den Raum, [ohne dass] jemand es bemerkte.|damit,sodass,indem|S|He left the room without anyone noticing.
A1|Ich trinke Kaffee [und] meine Frau trinkt Tee.|aber,oder,denn|K|I drink coffee and my wife drinks tea.
A1|Möchtest du Tee [oder] Kaffee?|und,aber,denn|K|Would you like tea or coffee?
A1|Die Wohnung ist schön, [aber] klein.|oder,und,denn|K|The flat is nice but small.
A2|Ich komme heute nicht, [weil] ich arbeiten muss.|denn,deshalb,aber|S|I'm not coming today because I have to work.
A2|Ich habe Hunger, [deshalb] koche ich jetzt.|weil,denn,obwohl|A|I'm hungry, so I'm cooking now.
A2|Ich hoffe, [dass] du bald kommst.|ob,weil,wenn|S|I hope that you come soon.
A2|[Wenn] es regnet, bleiben wir zu Hause.|Als,Wann,Dass|S|If it rains we'll stay at home.
A2|Er ist nicht dumm, [sondern] faul.|aber,oder,denn|K|He's not stupid but lazy.
`;

window.CONJ_TYPES = {
  K: 'Koordinierend (Position 0) – the word order of the following clause does not change.',
  S: 'Subordinierend – the conjugated verb goes to the END of the clause.',
  A: 'Konjunktionaladverb (Position 1) – the verb comes IMMEDIATELY after it (inversion).',
  Z: 'Zweiteilige Konjunktion – a two-part connector (sowohl … als auch, weder … noch, je … desto …).',
  I: 'Infinitivsatz – um / ohne / anstatt … zu + Infinitiv (no subject in the clause).'
};

// ADJECTIVE DECLENSION material
// nouns: word|gender|genitive singular|plural|English
window.DECL_NOUNS = `
Mann|m|Mannes|Männer|man
Tisch|m|Tisches|Tische|table
Wagen|m|Wagens|Wagen|car
Hund|m|Hundes|Hunde|dog
Freund|m|Freundes|Freunde|friend
Computer|m|Computers|Computer|computer
Vertrag|m|Vertrags|Verträge|contract
Frau|f|Frau|Frauen|woman
Stadt|f|Stadt|Städte|city
Lampe|f|Lampe|Lampen|lamp
Idee|f|Idee|Ideen|idea
Wohnung|f|Wohnung|Wohnungen|apartment
Lösung|f|Lösung|Lösungen|solution
Kind|n|Kindes|Kinder|child
Haus|n|Hauses|Häuser|house
Buch|n|Buches|Bücher|book
Auto|n|Autos|Autos|car
Fahrrad|n|Fahrrads|Fahrräder|bicycle
Angebot|n|Angebots|Angebote|offer
Problem|n|Problems|Probleme|problem
`;
window.DECL_ADJ = 'neu|new,alt|old,groß|big,klein|small,schön|beautiful,teuer|expensive,gut|good,interessant|interesting,freundlich|friendly,wichtig|important,schnell|fast,ruhig|quiet,modern|modern,kaputt|broken,lustig|funny,klug|clever,günstig|cheap,schwierig|difficult';

// LISTENING TEXTS
window.LISTEN_TEXTS = [
 {level:'A1', title:'Ich stelle mich vor', text:'Hallo! Ich heiße Maria und ich komme aus Spanien. Ich bin 28 Jahre alt. Jetzt wohne ich in Köln. Ich arbeite in einem Hotel. Ich spreche Spanisch, Englisch und ein bisschen Deutsch. In meiner Freizeit gehe ich gern ins Kino und ich koche gern. Am Wochenende spiele ich Tennis.',
  qs:[['Woher kommt Maria?','Aus Spanien','Aus Italien','Aus Köln'],
      ['Wo arbeitet Maria?','In einem Hotel','In einem Restaurant','In einem Büro'],
      ['Was macht Maria am Wochenende?','Sie spielt Tennis.','Sie geht ins Kino.','Sie kocht.']]},
 {level:'A1', title:'Im Café', text:'Guten Tag! Was möchten Sie trinken? – Einen Kaffee mit Milch, bitte. Und ein Wasser. – Möchten Sie auch etwas essen? – Ja, ein Stück Apfelkuchen, bitte. – Gern. Das macht zusammen 8 Euro 50. – Hier sind 10 Euro. Stimmt so.',
  qs:[['Was trinkt der Gast?','Kaffee mit Milch und Wasser','Tee und Wasser','Kaffee und Saft'],
      ['Was isst der Gast?','Apfelkuchen','Ein Brötchen','Nichts'],
      ['Wie viel kostet alles?','8 Euro 50','10 Euro','5 Euro 80']]},
 {level:'A2', title:'Mein Wochenende', text:'Letztes Wochenende war sehr schön. Am Samstag bin ich früh aufgestanden und mit meiner Schwester auf den Markt gegangen. Wir haben Obst und Gemüse gekauft. Am Nachmittag haben wir zusammen gekocht und am Abend sind Freunde gekommen. Am Sonntag hat es geregnet, deshalb bin ich zu Hause geblieben und habe ein Buch gelesen.',
  qs:[['Mit wem war die Person auf dem Markt?','Mit ihrer Schwester','Mit Freunden','Allein'],
      ['Was hat die Person am Samstagabend gemacht?','Sie hat Freunde getroffen.','Sie hat ein Buch gelesen.','Sie war im Kino.'],
      ['Warum ist die Person am Sonntag zu Hause geblieben?','Weil es geregnet hat.','Weil sie krank war.','Weil sie arbeiten musste.']]},
 {level:'A2', title:'Nachricht auf der Mailbox', text:'Hallo Thomas, hier ist Sabine. Du, wir wollten doch am Freitag zusammen essen gehen. Leider kann ich am Freitag nicht, ich muss länger arbeiten. Geht es vielleicht am Samstag um sieben? Das Restaurant ist in der Bahnhofstraße, gegenüber vom Kino. Ruf mich bitte zurück, meine Nummer ist 0171 2345 678. Tschüss!',
  qs:[['Warum ruft Sabine an?','Sie kann am Freitag nicht.','Sie hat Geburtstag.','Sie möchte ins Kino gehen.'],
      ['Wann möchte Sabine essen gehen?','Am Samstag um sieben','Am Freitag um sieben','Am Sonntag um acht'],
      ['Wo ist das Restaurant?','Gegenüber vom Kino','Am Bahnhof','Neben dem Büro']]},
 {level:'B1', title:'Die neue Wohnung', text:'Seit drei Wochen wohne ich in einer neuen Wohnung in Leipzig. Die Wohnung ist nicht sehr groß, aber sie hat einen schönen Balkon. Die Miete ist viel günstiger als in meiner alten Wohnung in München. Leider ist die Straße ziemlich laut, weil dort den ganzen Tag viele Autos fahren. Meine Nachbarin hat mir am ersten Tag einen Kuchen gebracht. Das fand ich sehr nett. Am Wochenende möchte ich eine kleine Party machen, damit ich auch die anderen Nachbarn kennenlerne.',
  qs:[['Wo hat die Person früher gewohnt?','In München','In Leipzig','In Berlin'],
      ['Was ist das Problem mit der neuen Wohnung?','Die Straße ist laut.','Die Miete ist zu hoch.','Die Wohnung hat keinen Balkon.'],
      ['Warum macht die Person eine Party?','Um die Nachbarn kennenzulernen.','Weil sie Geburtstag hat.','Weil die Nachbarin es wollte.']]},
 {level:'B1', title:'Durchsage am Bahnhof', text:'Achtung an Gleis sieben. Der ICE 578 nach Hamburg über Hannover hat heute etwa 25 Minuten Verspätung. Grund dafür ist eine Störung im Betriebsablauf. Der Zug fährt heute ausnahmsweise von Gleis neun ab. Reisende nach Bremen nehmen bitte den Regionalexpress um 14 Uhr 32. Wir bitten um Ihr Verständnis.',
  qs:[['Wie viel Verspätung hat der ICE?','Etwa 25 Minuten','Etwa 15 Minuten','Etwa 35 Minuten'],
      ['Von welchem Gleis fährt der ICE heute ab?','Gleis 9','Gleis 7','Gleis 5'],
      ['Was sollen Reisende nach Bremen tun?','Den Regionalexpress um 14:32 Uhr nehmen.','Auf den ICE warten.','Zu Gleis 7 gehen.']]},
 {level:'B1', title:'Nachricht auf dem Anrufbeantworter', text:'Hallo Maria, hier ist Thomas. Ich wollte dir nur kurz sagen, dass ich heute Abend leider nicht ins Kino kommen kann. Mein Chef hat mich gebeten, länger im Büro zu bleiben, weil morgen ein wichtiges Meeting stattfindet. Können wir den Film vielleicht am Donnerstag sehen? Ich habe da frei und könnte die Karten besorgen. Ruf mich doch bitte zurück, wenn du Zeit hast. Tschüss!',
  qs:[['Warum kann Thomas nicht ins Kino kommen?','Er muss länger arbeiten.','Er ist krank.','Er hat keine Karten bekommen.'],
      ['Wann möchte Thomas den Film sehen?','Am Donnerstag','Morgen','Am Wochenende'],
      ['Was bietet Thomas an?','Die Karten zu besorgen.','Maria abzuholen.','Das Essen zu bezahlen.']]},
 {level:'B2', title:'Arbeiten im Homeoffice', text:'Seit der Pandemie arbeiten viele Menschen in Deutschland zumindest teilweise im Homeoffice. Laut einer aktuellen Umfrage schätzen die meisten Beschäftigten vor allem die Zeitersparnis, weil der tägliche Weg zur Arbeit wegfällt. Allerdings berichten viele auch von Nachteilen: Die Grenze zwischen Beruf und Privatleben verschwimmt, und der persönliche Kontakt zu den Kollegen fehlt. Experten empfehlen deshalb ein gemischtes Modell, bei dem man zwei bis drei Tage pro Woche im Büro verbringt. So könne man die Vorteile beider Arbeitsformen nutzen.',
  qs:[['Was schätzen die Beschäftigten am Homeoffice am meisten?','Die Zeitersparnis','Ein höheres Gehalt','Mehr Urlaubstage'],
      ['Welcher Nachteil wird genannt?','Der Kontakt zu den Kollegen fehlt.','Das Homeoffice ist zu teuer.','Man hat weniger Arbeit.'],
      ['Was empfehlen Experten?','Zwei bis drei Tage pro Woche im Büro zu arbeiten.','Nur noch im Homeoffice zu arbeiten.','Ganz ins Büro zurückzukehren.']]},
 {level:'B2', title:'Das Repair-Café', text:'In einer Stadt im Süden Deutschlands läuft seit einem Jahr ein ungewöhnliches Projekt. In einem sogenannten Repair-Café können Bürgerinnen und Bürger kaputte Geräte kostenlos reparieren lassen. Ehrenamtliche Helfer, meistens Rentner mit technischer Erfahrung, kümmern sich um Toaster, Fahrräder und sogar Laptops. Ziel ist es, Müll zu vermeiden und Ressourcen zu schonen. Die Initiatoren sind mit dem Ergebnis sehr zufrieden: Rund zwei Drittel der Geräte konnten bisher gerettet werden. Inzwischen haben auch andere Städte Interesse an dem Konzept gezeigt.',
  qs:[['Was kostet eine Reparatur im Repair-Café?','Nichts','Zehn Euro','Das hängt vom Gerät ab.'],
      ['Wer repariert die Geräte?','Ehrenamtliche Rentner','Studenten','Professionelle Firmen'],
      ['Wie viele Geräte konnten bisher gerettet werden?','Etwa zwei Drittel','Etwa die Hälfte','Fast alle']]},
 {level:'B2', title:'Radiointerview: Ehrenamt', text:'Frau Becker, Sie engagieren sich seit zehn Jahren ehrenamtlich in einer Hausaufgabenhilfe. Was motiviert Sie? – Ehrlich gesagt hatte ich am Anfang gar nicht vor, so lange dabeizubleiben. Aber wenn man sieht, wie die Kinder Fortschritte machen und plötzlich Spaß am Lernen haben, dann ist das unbezahlbar. Natürlich ist es manchmal anstrengend, vor allem, wenn man nach einem langen Arbeitstag noch hinkommt. Trotzdem würde ich jedem empfehlen, sich zu engagieren, denn man bekommt sehr viel zurück.',
  qs:[['Wie lange engagiert sich Frau Becker schon?','Seit zehn Jahren','Seit einem Jahr','Seit fünf Jahren'],
      ['Was motiviert sie am meisten?','Die Fortschritte der Kinder','Das Geld','Ihre Kollegen'],
      ['Was findet sie manchmal schwierig?','Nach der Arbeit noch hinzugehen','Die Kinder zu verstehen','Die Hausaufgaben selbst']]},
 {level:'C1', title:'KI und der Arbeitsmarkt', text:'Die Debatte über die Auswirkungen künstlicher Intelligenz auf den Arbeitsmarkt wird zunehmend kontrovers geführt. Während Befürworter darauf hinweisen, dass neue Technologien in der Vergangenheit stets mehr Arbeitsplätze geschaffen als vernichtet hätten, warnen Kritiker davor, dass diesmal auch hochqualifizierte Tätigkeiten betroffen seien. Unbestritten ist, dass sich die Anforderungen an Beschäftigte grundlegend verändern werden. Lebenslanges Lernen dürfte daher künftig einen noch höheren Stellenwert einnehmen. Ob die Politik die notwendigen Rahmenbedingungen rechtzeitig schafft, bleibt allerdings fraglich.',
  qs:[['Womit argumentieren die Befürworter?','Neue Technologien haben früher mehr Jobs geschaffen als vernichtet.','KI betrifft nur einfache Tätigkeiten.','Der Arbeitsmarkt wird sich nicht verändern.'],
      ['Worüber besteht Einigkeit?','Die Anforderungen an Beschäftigte verändern sich grundlegend.','KI wird alle Arbeitsplätze vernichten.','Die Politik hat bereits genug getan.'],
      ['Was bleibt fraglich?','Ob die Politik rechtzeitig die Rahmenbedingungen schafft.','Ob lebenslanges Lernen wichtig ist.','Ob es künstliche Intelligenz überhaupt gibt.']]},
 {level:'C1', title:'Von der Stadt aufs Land', text:'Immer mehr junge Familien kehren den Großstädten den Rücken und ziehen aufs Land. Ausschlaggebend dafür sind in erster Linie die explodierenden Mieten in den Ballungszentren, aber auch der Wunsch nach mehr Platz und Natur. Die Digitalisierung hat diese Entwicklung maßgeblich begünstigt, denn wer überwiegend von zu Hause aus arbeitet, ist nicht mehr zwangsläufig an einen bestimmten Wohnort gebunden. Gleichwohl stehen viele ländliche Gemeinden vor erheblichen Herausforderungen: Schnelles Internet, Kinderbetreuung und eine verlässliche Anbindung an den öffentlichen Nahverkehr sind vielerorts nach wie vor Mangelware.',
  qs:[['Was ist der Hauptgrund für den Umzug aufs Land?','Die stark steigenden Mieten in den Städten','Bessere Schulen auf dem Land','Niedrigere Steuern'],
      ['Welche Rolle spielt die Digitalisierung?','Sie hat die Entwicklung begünstigt.','Sie hat die Entwicklung gebremst.','Sie spielt keine Rolle.'],
      ['Welches Problem haben viele ländliche Gemeinden?','Es fehlt an Infrastruktur wie schnellem Internet.','Sie haben zu viele Einwohner.','Die Mieten sind dort zu hoch.']]},
 {level:'C1', title:'Kommentar: Die Viertagewoche', text:'Die Forderung nach einer Viertagewoche bei vollem Lohnausgleich polarisiert. Gewerkschaften verweisen auf Pilotprojekte, in denen die Produktivität nicht etwa gesunken, sondern mitunter sogar gestiegen sei. Arbeitgeberverbände halten dem entgegen, dass sich solche Modelle angesichts des akuten Fachkräftemangels schlichtweg nicht flächendeckend umsetzen ließen. Beide Seiten haben nicht ganz unrecht. Statt ideologischer Grabenkämpfe bräuchte es jedoch differenzierte Lösungen, die den Gegebenheiten der jeweiligen Branche Rechnung tragen.',
  qs:[['Worauf berufen sich die Gewerkschaften?','Auf Pilotprojekte mit stabiler oder höherer Produktivität','Auf Umfragen unter Arbeitgebern','Auf gesetzliche Vorgaben'],
      ['Was ist das Hauptargument der Arbeitgeber?','Der Fachkräftemangel macht eine flächendeckende Umsetzung unmöglich.','Die Produktivität würde sinken.','Die Mitarbeiter wollen gar keine Viertagewoche.'],
      ['Was fordert der Kommentator?','Differenzierte Lösungen je nach Branche','Die sofortige Einführung für alle','Ein Verbot der Viertagewoche']]},
 {level:'C2', title:'Essay: Die Vermessung des Selbst', text:'Kaum ein Phänomen verkörpert den Zeitgeist so prägnant wie die Selbstvermessung. Schritte, Puls, Schlafphasen – alles wird erfasst, ausgewertet und in bunten Diagrammen aufbereitet. Was als harmlose Spielerei begann, hat sich längst zu einem regelrechten Optimierungsimperativ ausgewachsen. Befürworter preisen die neu gewonnene Mündigkeit: Wer seine Daten kennt, so das Argument, könne fundierte Entscheidungen über die eigene Gesundheit treffen. Kritiker hingegen sehen darin eine subtile Form der Selbstausbeutung. Der Einzelne, so ihr Einwand, verinnerliche die Logik des Marktes derart, dass er sich selbst wie ein Unternehmen führe, das permanent auf Effizienz getrimmt werden müsse. Bemerkenswert ist zudem, dass die vermeintlich private Datensammlung keineswegs privat bleibt: Versicherer bekunden bereits unverhohlenes Interesse. Ob die Vermessung des Selbst letztlich der Emanzipation oder der Gängelung dient, hängt wohl weniger von der Technik ab als davon, wer über die Daten verfügt.',
  qs:[['Womit argumentieren die Befürworter?','Wer seine Daten kennt, kann fundierte Gesundheitsentscheidungen treffen.','Die Technik ist besonders billig.','Daten sind grundsätzlich privat.'],
      ['Was werfen die Kritiker vor?','Man behandelt sich selbst wie ein Unternehmen, das effizient sein muss.','Die Geräte sind ungenau.','Niemand nutzt die Daten wirklich.'],
      ['Wovon hängt laut Autor die Bewertung ab?','Davon, wer über die Daten verfügt','Von der Qualität der Technik','Von der Zahl der Nutzer']]},
 {level:'C2', title:'Glosse: Die Kunst des Nicht-Antwortens', text:'Man muss es neidlos anerkennen: Die Kunst, auf eine Frage ausführlich zu antworten, ohne irgendetwas zu sagen, hat in der Politik eine schier unübertreffliche Perfektion erreicht. Fragt man eine Ministerin, ob die Steuern steigen, erhält man einen wohlformulierten Exkurs über die Herausforderungen unserer Zeit, die Notwendigkeit, alle Optionen sorgfältig abzuwägen, und das unerschütterliche Bekenntnis zur Generationengerechtigkeit. Die Frage selbst bleibt dabei unberührt wie ein Kleinod im Museum. Sprachwissenschaftler sprechen von Ausweichstrategien; der Volksmund nennt es schlichtweg Herumeiern. Bemerkenswert ist, dass das Publikum diese Rituale längst durchschaut und dennoch klaglos über sich ergehen lässt – vermutlich, weil eine klare Antwort inzwischen fast schon als Affront empfunden würde.',
  qs:[['Worum geht es in der Glosse?','Um Politiker, die viel reden, ohne zu antworten','Um eine neue Steuerreform','Um die Arbeit von Sprachwissenschaftlern'],
      ['Wie nennt der Volksmund diese Strategie?','Herumeiern','Abwägen','Exkurs'],
      ['Warum lässt das Publikum das laut Autor über sich ergehen?','Eine klare Antwort würde fast als Affront empfunden.','Es versteht die Antworten nicht.','Es interessiert sich nicht für Politik.']]},
];
