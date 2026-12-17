// Unregelmäßige Verben (trainer). Groups by sound pattern.
// # key|Muster|Merkhilfe
// Infinitiv|Niveau|English|Satz im Präteritum mit [Form]|Satz im Perfekt mit [Partizip]|English of the Perfekt sentence
// Optional last field, if the forms differ from the verb table: er-Form,Präteritum,Partizip,Hilfsverb
// The forms themselves come from js/engine.js; verbs that are not in the vocabulary yet are added to the verb list from here.
window.IRR_RAW = `
# iau|i – a – u|wie singen – sang – gesungen: immer vor „n“ + g, k, d
finden|A1|to find|Gestern [fand] ich zehn Euro auf der Straße.|Hast du deinen Schlüssel [gefunden]?|Have you found your key?
trinken|A1|to drink|Wir [tranken] zusammen einen Kaffee.|Ich habe heute noch nichts [getrunken].|I haven't drunk anything yet today.
singen|A2|to sing|Das Kind [sang] ein Lied.|Wir haben im Auto laut [gesungen].|We sang loudly in the car.
springen|B1|to jump|Die Katze [sprang] auf den Tisch.|Er ist ins Wasser [gesprungen].|He jumped into the water.
klingen|B1|to sound|Ihre Stimme [klang] müde.|Das hat gut [geklungen].|That sounded good.
sinken|B2|to sink, to fall|Das Schiff [sank] in einer Nacht.|Die Preise sind endlich [gesunken].|Prices have finally fallen.
binden|B2|to tie, to bind|Sie [band] dem Kind die Schuhe.|Er hat sich die Krawatte selbst [gebunden].|He tied his tie himself.
verbinden|B1|to connect|Die Brücke [verband] beide Städte.|Man hat mich falsch [verbunden].|I was connected to the wrong person.
gelingen|B2|to succeed|Der Kuchen [gelang] ihr sofort.|Der Versuch ist uns [gelungen].|Our attempt succeeded.
zwingen|B2|to force|Das Wetter [zwang] uns zur Pause.|Niemand hat dich dazu [gezwungen].|Nobody forced you to do it.
verschwinden|B1|to disappear|Der Mann [verschwand] im Nebel.|Mein Handy ist [verschwunden].|My phone has disappeared.
empfinden|B2|to feel, to perceive|Sie [empfand] die Kritik als unfair.|Ich habe das anders [empfunden].|I felt differently about it.
stinken|B1|to stink|Der Müll [stank] furchtbar.|Es hat im Keller [gestunken].|It stank in the cellar.
stattfinden|B1|to take place|Das Konzert [fand] im Park statt.|Das Treffen hat gestern [stattgefunden].|The meeting took place yesterday.

# iao|i – a – o|wie beginnen – begann – begonnen: vor „nn“ oder „mm“
beginnen|A2|to begin|Der Film [begann] um acht.|Der Kurs hat schon [begonnen].|The course has already started.
gewinnen|A2|to win|Unsere Mannschaft [gewann] das Spiel.|Wir haben [gewonnen]!|We won!
schwimmen|A2|to swim|Er [schwamm] bis zur Insel.|Ich bin heute einen Kilometer [geschwommen].|I swam one kilometre today.

# eao|e – a – o|wie helfen – half – geholfen; in der du-Form oft „i“: du hilfst
sprechen|A1|to speak|Sie [sprach] sehr leise.|Ich habe gestern mit ihm [gesprochen].|I spoke to him yesterday.
helfen|A1|to help|Der Nachbar [half] uns beim Umzug.|Das hat mir sehr [geholfen].|That helped me a lot.
nehmen|A1|to take|Ich [nahm] den ersten Zug.|Wer hat meinen Stift [genommen]?|Who took my pen?
treffen|A1|to meet|Wir [trafen] uns am Bahnhof.|Ich habe eine alte Freundin [getroffen].|I met an old friend.
werfen|A2|to throw|Das Kind [warf] den Ball.|Wer hat das in den Müll [geworfen]?|Who threw that in the bin?
sterben|A2|to die|Sein Großvater [starb] mit neunzig.|Die alte Katze ist [gestorben].|The old cat has died.
brechen|B1|to break|Das Eis [brach] plötzlich.|Er hat sich den Arm [gebrochen].|He has broken his arm.
empfehlen|A2|to recommend|Der Kellner [empfahl] den Fisch.|Meine Ärztin hat mir Sport [empfohlen].|My doctor recommended exercise to me.
stehlen|B1|to steal|Jemand [stahl] sein Fahrrad.|Man hat mir die Tasche [gestohlen].|My bag was stolen.
gelten|B2|to be valid|Die Karte [galt] nur einen Tag.|Das hat früher nicht [gegolten].|That wasn't valid in the past.
werben|B2|to advertise|Die Firma [warb] im Radio.|Sie haben um neue Kunden [geworben].|They advertised for new customers.
bewerben|B1|to apply|Sie [bewarb] sich bei einer Bank.|Ich habe mich um die Stelle [beworben].|I've applied for the job.
verderben|B2|to spoil|Der Regen [verdarb] uns den Ausflug.|Das hat mir die Laune [verdorben].|That spoiled my mood.
erschrecken|B1|to be startled|Sie [erschrak], als es klingelte.|Ich bin furchtbar [erschrocken].|I got a terrible fright.|erschrickt,erschrak,erschrocken,sein
versprechen|B1|to promise|Er [versprach] zu kommen.|Du hast es mir [versprochen]!|You promised me!
unterbrechen|B2|to interrupt|Ein Anruf [unterbrach] das Gespräch.|Du hast mich schon wieder [unterbrochen].|You've interrupted me again.

# eae|e – a – e|wie lesen – las – gelesen: Partizip wie der Infinitiv
geben|A1|to give|Sie [gab] mir ihre Nummer.|Er hat mir einen Tipp [gegeben].|He gave me a tip.
sehen|A1|to see|Wir [sahen] einen Regenbogen.|Hast du den neuen Film [gesehen]?|Have you seen the new film?
lesen|A1|to read|Sie [las] den Brief zweimal.|Ich habe das Buch schon [gelesen].|I've already read the book.
essen|A1|to eat|Wir [aßen] im Garten.|Hast du schon [gegessen]?|Have you eaten yet?
vergessen|A1|to forget|Er [vergaß] ihren Geburtstag.|Ich habe deinen Namen [vergessen].|I've forgotten your name.
treten|B1|to step, to kick|Sie [trat] auf den Balkon.|Jemand ist mir auf den Fuß [getreten].|Somebody stepped on my foot.
messen|B1|to measure|Die Ärztin [maß] das Fieber.|Ich habe das Zimmer [gemessen].|I measured the room.
geschehen|B1|to happen|Das [geschah] ganz plötzlich.|Was ist hier [geschehen]?|What happened here?
fressen|B1|to eat (animals)|Der Hund [fraß] alles auf.|Die Katze hat nichts [gefressen].|The cat hasn't eaten anything.
betreten|B1|to enter|Er [betrat] leise das Zimmer.|Niemand hat das Haus [betreten].|Nobody has entered the house.
ansehen|A2|to look at|Sie [sah] mich überrascht an.|Wir haben uns die Wohnung [angesehen].|We had a look at the flat.
ausgeben|A2|to spend (money)|Er [gab] sein ganzes Geld aus.|Ich habe zu viel Geld [ausgegeben].|I've spent too much money.

# sitzen|Besonders: i – a – e|bitten, sitzen, liegen: Form mit „a“, Partizip mit „e“
sitzen|A1|to sit|Sie [saß] am Fenster.|Wir haben lange im Café [gesessen].|We sat in the café for a long time.
liegen|A1|to lie|Das Handy [lag] auf dem Tisch.|Ich habe den ganzen Tag im Bett [gelegen].|I lay in bed all day.
bitten|A2|to ask, to request|Er [bat] mich um Hilfe.|Ich habe sie um Geduld [gebeten].|I asked her to be patient.

# eiieie|ei – ie – ie|wie bleiben – blieb – geblieben: langes „ie“
bleiben|A1|to stay|Wir [blieben] zu Hause.|Er ist lange [geblieben].|He stayed for a long time.
schreiben|A1|to write|Sie [schrieb] mir eine Karte.|Ich habe dir eine Mail [geschrieben].|I've written you an email.
scheinen|A2|to shine, to seem|Die Sonne [schien] den ganzen Tag.|Gestern hat die Sonne [geschienen].|The sun shone yesterday.
steigen|A2|to climb, to rise|Die Temperatur [stieg] auf dreißig Grad.|Die Mieten sind stark [gestiegen].|Rents have risen sharply.
einsteigen|A1|to get on|Er [stieg] in den falschen Zug ein.|Wir sind schnell [eingestiegen].|We got on quickly.
leihen|A2|to lend, to borrow|Sie [lieh] mir ihr Rad.|Ich habe mir ein Auto [geliehen].|I borrowed a car.
entscheiden|B1|to decide|Das Gericht [entschied] gegen ihn.|Ich habe mich [entschieden].|I've made up my mind.
unterschreiben|A2|to sign|Sie [unterschrieb] den Vertrag.|Haben Sie schon [unterschrieben]?|Have you signed yet?
beschreiben|A2|to describe|Er [beschrieb] den Täter genau.|Sie hat mir den Weg [beschrieben].|She described the way to me.
schreien|B1|to shout, to scream|Das Baby [schrie] die ganze Nacht.|Warum hast du so [geschrien]?|Why did you shout like that?
schweigen|B2|to be silent|Alle [schwiegen].|Er hat lange [geschwiegen].|He was silent for a long time.
verzeihen|B1|to forgive|Sie [verzieh] ihm alles.|Ich habe dir längst [verziehen].|I forgave you long ago.
vermeiden|B2|to avoid|Er [vermied] jeden Streit.|Wir haben das Problem [vermieden].|We avoided the problem.
beweisen|B2|to prove|Sie [bewies] großen Mut.|Das hat er nie [bewiesen].|He never proved that.
unterscheiden|B1|to distinguish|Man [unterschied] zwei Gruppen.|Er hat nie zwischen Arbeit und Freizeit [unterschieden].|He never distinguished between work and free time.
treiben|B2|to drive, to do|Früher [trieb] ich viel Sport.|Was hat dich dazu [getrieben]?|What drove you to do that?

# eiii|ei – i – i|wie schneiden – schnitt – geschnitten: kurzes „i“, oft Doppelkonsonant
schneiden|A2|to cut|Er [schnitt] das Brot.|Ich habe mir in den Finger [geschnitten].|I've cut my finger.
streiten|B1|to argue|Die Kinder [stritten] den ganzen Tag.|Wir haben uns nie [gestritten].|We've never argued.
leiden|B1|to suffer|Sie [litt] unter dem Lärm.|Er hat sehr unter der Hitze [gelitten].|He suffered a lot from the heat.
reiten|B1|to ride|Sie [ritt] durch den Wald.|Bist du schon einmal [geritten]?|Have you ever ridden a horse?
greifen|B1|to grab, to reach|Er [griff] nach dem Glas.|Sie hat zum Telefon [gegriffen].|She reached for the phone.
pfeifen|B1|to whistle|Der Schiedsrichter [pfiff] laut.|Wer hat da [gepfiffen]?|Who whistled?
vergleichen|B1|to compare|Sie [verglich] die Preise.|Ich habe alle Angebote [verglichen].|I've compared all the offers.
reißen|B2|to tear|Das Seil [riss].|Der Wind hat ihm den Hut vom Kopf [gerissen].|The wind tore the hat off his head.
begreifen|B2|to grasp|Endlich [begriff] er das Problem.|Ich habe das nie [begriffen].|I never understood that.
streichen|B2|to paint, to delete|Er [strich] die Wände weiß.|Der Flug wurde [gestrichen].|The flight was cancelled.
beißen|B1|to bite|Der Hund [biss] den Briefträger.|Eine Mücke hat mich [gebissen].|A mosquito has bitten me.
weichen|B2|to give way|Die Angst [wich] der Freude.|Er ist keinen Schritt [gewichen].|He didn't give way an inch.

# ieoo|ie – o – o|wie fliegen – flog – geflogen
fliegen|A1|to fly|Wir [flogen] nach Spanien.|Sie ist gestern nach Rom [geflogen].|She flew to Rome yesterday.
verlieren|A2|to lose|Er [verlor] seinen Ausweis.|Ich habe mein Handy [verloren].|I've lost my phone.
schließen|A2|to close|Das Geschäft [schloss] um acht.|Hast du die Tür [geschlossen]?|Have you closed the door?
anbieten|A2|to offer|Sie [bot] uns einen Kaffee an.|Man hat mir eine Stelle [angeboten].|I've been offered a job.
verbieten|B1|to forbid|Der Arzt [verbot] ihm das Rauchen.|Meine Eltern haben es [verboten].|My parents forbade it.
ziehen|B1|to pull|Sie [zog] die Tür zu.|Der Hund hat an der Leine [gezogen].|The dog pulled on the lead.
umziehen|A2|to move (house)|Letztes Jahr [zog] er um.|Wir sind im Mai [umgezogen].|We moved in May.
riechen|A2|to smell|Es [roch] nach Kaffee.|Hast du das [gerochen]?|Did you smell that?
frieren|A2|to be cold, to freeze|Wir [froren] an der Haltestelle.|Ich habe die ganze Nacht [gefroren].|I was cold all night.
fließen|B1|to flow|Das Wasser [floss] in den Keller.|Viel Geld ist in das Projekt [geflossen].|A lot of money has gone into the project.
gießen|A2|to pour, to water|Sie [goss] die Blumen.|Hast du die Pflanzen [gegossen]?|Have you watered the plants?
genießen|B1|to enjoy|Wir [genossen] die Ruhe.|Ich habe den Urlaub [genossen].|I enjoyed the holiday.
schießen|B1|to shoot|Er [schoss] das entscheidende Tor.|Sie hat zwei Tore [geschossen].|She scored two goals.
schieben|B1|to push|Er [schob] sein Fahrrad.|Wir haben das Auto [geschoben].|We pushed the car.
fliehen|B2|to flee|Viele Menschen [flohen] aus der Stadt.|Sie sind vor dem Krieg [geflohen].|They fled from the war.
biegen|B1|to bend, to turn|Das Auto [bog] um die Ecke.|Er hat den Draht [gebogen].|He bent the wire.
abbiegen|A2|to turn (off)|Sie [bog] links ab.|Wir sind falsch [abgebogen].|We took a wrong turning.
kriechen|B2|to crawl|Das Baby [kroch] unter den Tisch.|Die Schlange ist ins Gras [gekrochen].|The snake crawled into the grass.
wiegen|A2|to weigh|Der Koffer [wog] zwanzig Kilo.|Hast du das Paket [gewogen]?|Have you weighed the parcel?

# ooo|Verschieden – o – o|heben, lügen, schmelzen …: anderer Vokal im Infinitiv, dann zweimal „o“
heben|B1|to lift|Sie [hob] die Hand.|Er hat den schweren Karton [gehoben].|He lifted the heavy box.
abheben|A2|to withdraw; to pick up (phone)|Niemand [hob] ab.|Ich habe hundert Euro [abgehoben].|I've withdrawn a hundred euros.
lügen|B1|to lie (tell lies)|Er [log] aus Angst.|Du hast [gelogen]!|You lied!
betrügen|B2|to cheat|Er [betrog] seine Kunden.|Man hat uns [betrogen].|We've been cheated.
schmelzen|B2|to melt|Das Eis [schmolz] in der Sonne.|Der Schnee ist [geschmolzen].|The snow has melted.
schwören|B2|to swear|Sie [schwor], die Wahrheit zu sagen.|Er hat ewige Liebe [geschworen].|He swore eternal love.

# aua|a – u – a|wie fahren – fuhr – gefahren; du-Form mit „ä“: du fährst
fahren|A1|to drive, to go|Wir [fuhren] ans Meer.|Ich bin mit dem Bus [gefahren].|I went by bus.
tragen|A1|to wear, to carry|Sie [trug] einen roten Mantel.|Er hat die Koffer [getragen].|He carried the suitcases.
waschen|A1|to wash|Er [wusch] sein Auto.|Hast du dir die Hände [gewaschen]?|Have you washed your hands?
schlagen|B1|to hit, to beat|Das Herz [schlug] schneller.|Wir haben den Gegner [geschlagen].|We beat the opponent.
einladen|A1|to invite|Sie [lud] alle Freunde ein.|Wir haben zwanzig Gäste [eingeladen].|We've invited twenty guests.
wachsen|B1|to grow|Die Stadt [wuchs] schnell.|Du bist aber [gewachsen]!|Haven't you grown!
graben|B2|to dig|Der Hund [grub] ein Loch.|Sie haben nach Gold [gegraben].|They dug for gold.
schaffen|B2|to create|Der Künstler [schuf] ein großes Werk.|Die Firma hat neue Stellen [geschaffen].|The company has created new jobs.
erfahren|B1|to find out|Ich [erfuhr] es aus der Zeitung.|Hast du schon etwas [erfahren]?|Have you found anything out yet?
vorschlagen|B1|to suggest|Sie [schlug] einen Termin vor.|Wer hat das [vorgeschlagen]?|Who suggested that?

# aiea|a – ie – a|wie schlafen – schlief – geschlafen: Partizip wie der Infinitiv
schlafen|A1|to sleep|Das Baby [schlief] tief.|Hast du gut [geschlafen]?|Did you sleep well?
halten|A2|to hold, to stop|Der Bus [hielt] vor der Schule.|Der Zug hat nicht [gehalten].|The train didn't stop.
lassen|A2|to let, to leave|Sie [ließ] das Fenster offen.|Ich habe mein Handy zu Hause [gelassen].|I left my phone at home.
fallen|A2|to fall|Das Glas [fiel] auf den Boden.|Er ist vom Rad [gefallen].|He fell off his bike.
gefallen|A2|to please|Der Film [gefiel] uns sehr.|Die Stadt hat mir [gefallen].|I liked the city.
raten|B1|to advise, to guess|Der Arzt [riet] mir zur Ruhe.|Du hast richtig [geraten].|You guessed right.
braten|A2|to fry, to roast|Er [briet] zwei Eier.|Ich habe den Fisch [gebraten].|I fried the fish.
verlassen|B1|to leave|Sie [verließ] das Haus um sieben.|Er hat die Firma [verlassen].|He has left the company.
einschlafen|A2|to fall asleep|Er [schlief] sofort ein.|Ich bin vor dem Fernseher [eingeschlafen].|I fell asleep in front of the TV.
unterhalten|B1|to talk, to chat|Wir [unterhielten] uns lange.|Ich habe mich gut [unterhalten].|I had a good chat.
laufen|A1|to run, to walk|Sie [lief] zur Haltestelle.|Wir sind zehn Kilometer [gelaufen].|We ran ten kilometres.
rufen|A2|to call|Jemand [rief] um Hilfe.|Hast du mich [gerufen]?|Did you call me?
anrufen|A1|to phone|Sie [rief] ihre Mutter an.|Ich habe dich dreimal [angerufen].|I phoned you three times.
heißen|A1|to be called|Das Dorf [hieß] früher anders.|Die Straße hat früher anders [geheißen].|The street used to have a different name.
stoßen|B2|to push, to bump|Er [stieß] gegen den Tisch.|Ich habe mir den Kopf [gestoßen].|I've bumped my head.|stößt,stieß,gestoßen,haben

# aia|a – i – a|wie fangen – fing – gefangen
anfangen|A1|to begin|Es [fing] an zu regnen.|Der Film hat schon [angefangen].|The film has already started.
fangen|B1|to catch|Die Katze [fing] eine Maus.|Sie hat den Ball [gefangen].|She caught the ball.
empfangen|B1|to receive|Der Chef [empfing] die Gäste.|Wir haben das Signal nicht [empfangen].|We didn't receive the signal.
hängen|A2|to hang|Das Bild [hing] über dem Sofa.|Der Mantel hat im Schrank [gehangen].|The coat was hanging in the wardrobe.

# misch|Gemischte Verben: anderer Vokal + -te, -t|wie denken – dachte – gedacht
denken|A1|to think|Ich [dachte] an dich.|Das habe ich mir [gedacht].|I thought as much.
bringen|A1|to bring|Der Kellner [brachte] die Rechnung.|Hast du das Buch [gebracht]?|Have you brought the book?
kennen|A1|to know (be familiar)|Er [kannte] hier niemanden.|Ich habe sie gut [gekannt].|I knew her well.
nennen|A2|to name, to call|Sie [nannte] ihren Sohn Max.|Er hat keinen Grund [genannt].|He gave no reason.
rennen|A2|to run|Wir [rannten] zum Bus.|Das Kind ist auf die Straße [gerannt].|The child ran into the street.
brennen|B1|to burn|Das Licht [brannte] noch.|Das Haus hat die ganze Nacht [gebrannt].|The house burned all night.
wissen|A1|to know (a fact)|Niemand [wusste] die Antwort.|Das habe ich nicht [gewusst].|I didn't know that.
mitbringen|A2|to bring along|Sie [brachte] einen Kuchen mit.|Ich habe dir etwas [mitgebracht].|I've brought you something.
erkennen|B1|to recognise|Ich [erkannte] ihn sofort.|Hast du mich nicht [erkannt]?|Didn't you recognise me?
verbringen|B1|to spend (time)|Wir [verbrachten] den Sommer am See.|Wie hast du das Wochenende [verbracht]?|How did you spend the weekend?

# modal|Modalverben & haben|Im Präteritum ohne Umlaut: können → konnte, müssen → musste
können|A1|can, to be able to|Ich [konnte] gestern nicht kommen.|Das habe ich früher gut [gekonnt].|I used to be good at that.
müssen|A1|must, to have to|Wir [mussten] lange warten.|Ich habe nach Hause [gemusst].|I had to go home.
dürfen|A1|may, to be allowed to|Als Kind [durfte] ich nicht fernsehen.|Das habe ich nie [gedurft].|I was never allowed to do that.
wollen|A1|to want|Sie [wollte] Ärztin werden.|Das habe ich nicht [gewollt].|I didn't want that.
sollen|A1|should, to be supposed to|Ich [sollte] dich anrufen.|Er hat eigentlich zum Arzt [gesollt].|He was actually supposed to go to the doctor.
mögen|A1|to like|Früher [mochte] ich keinen Käse.|Ich habe ihn immer [gemocht].|I always liked him.
haben|A1|to have|Wir [hatten] kein Geld.|Ich habe viel Glück [gehabt].|I've been very lucky.

# solo|Einzelgänger: einfach auswendig lernen|Die häufigsten Verben der Sprache – sie passen in keine Gruppe
sein|A1|to be|Wir [waren] im Kino.|Ich bin noch nie in Wien [gewesen].|I've never been to Vienna.
werden|A1|to become|Es [wurde] schnell dunkel.|Sie ist Ärztin [geworden].|She became a doctor.
gehen|A1|to go|Er [ging] ohne ein Wort.|Sie ist schon nach Hause [gegangen].|She has already gone home.
kommen|A1|to come|Der Zug [kam] zu spät.|Wann bist du nach Hause [gekommen]?|When did you come home?
stehen|A1|to stand|Viele Leute [standen] vor der Tür.|Das hat in der Zeitung [gestanden].|That was in the newspaper.
verstehen|A1|to understand|Ich [verstand] kein Wort.|Hast du alles [verstanden]?|Did you understand everything?
aufstehen|A1|to get up|Er [stand] um fünf Uhr auf.|Wann bist du heute [aufgestanden]?|When did you get up today?
tun|A2|to do|Sie [tat] ihr Bestes.|Was hast du [getan]?|What have you done?
backen|A2|to bake|Oma [backte] jeden Sonntag.|Ich habe einen Kuchen [gebacken].|I've baked a cake.
bekommen|A1|to get, to receive|Er [bekam] einen Brief.|Hast du meine Nachricht [bekommen]?|Did you get my message?
ankommen|A1|to arrive|Wir [kamen] um Mitternacht an.|Das Paket ist heute [angekommen].|The parcel arrived today.
entstehen|B1|to arise|Hier [entstand] eine neue Schule.|Dabei ist ein Problem [entstanden].|A problem arose in the process.
`;
// Example sentences for verbs whose vocabulary entry has none: Infinitiv|Satz|English
window.VERB_EX_RAW = `
studieren|Meine Schwester studiert Medizin in Leipzig.|My sister is studying medicine in Leipzig.
sich anziehen|Zieh dich warm an, es ist kalt!|Dress warmly, it's cold!
sich vorstellen|Darf ich mich kurz vorstellen?|May I briefly introduce myself?
betreiben|Das Ehepaar betreibt ein kleines Hotel.|The couple runs a small hotel.
meiden|Seit dem Streit meidet er seine Nachbarn.|Since the argument he has avoided his neighbours.
gleichen|Die Zwillinge gleichen sich wie ein Ei dem anderen.|The twins are as alike as two peas in a pod.
schelten|Die Großmutter schalt ihn wegen seiner schmutzigen Schuhe.|His grandmother scolded him for his dirty shoes.
glimmen|In der Asche glomm noch ein wenig Glut.|A few embers were still glowing in the ashes.
klimmen|Die Bergsteiger klommen langsam zum Gipfel.|The mountaineers climbed slowly to the summit.
triefen|Sein Mantel triefte vor Nässe.|His coat was dripping wet.
dreschen|Früher drosch man das Getreide von Hand.|Grain used to be threshed by hand.
flechten|Sie flicht ihrer Tochter einen Zopf.|She is braiding her daughter's hair.
quellen|Aus dem Schornstein quoll dichter Rauch.|Thick smoke poured from the chimney.
speien|Der Vulkan spie Asche und Lava.|The volcano spewed ash and lava.
sieden|Wasser siedet bei hundert Grad.|Water boils at one hundred degrees.
bersten|Im Frost barst eine Wasserleitung.|A water pipe burst in the frost.
erlöschen|Nach zwei Stunden erlosch das Feuer.|After two hours the fire went out.
gebären|Sie gebar im März eine Tochter.|She gave birth to a daughter in March.
verdrießen|Das schlechte Wetter verdross die Gäste.|The bad weather annoyed the guests.
sprießen|Im April sprießen überall die ersten Blumen.|In April the first flowers sprout everywhere.
melken|Der Bauer melkt die Kühe jeden Morgen um fünf.|The farmer milks the cows every morning at five.
verbleichen|Die alten Fotos sind mit der Zeit verblichen.|The old photos have faded over time.
gereichen|Diese Tat gereicht ihm zur Ehre.|This deed does him credit.
fußen|Die Theorie fußt auf langjährigen Beobachtungen.|The theory is based on many years of observation.
trachten|Er trachtete stets nach Anerkennung.|He always sought recognition.
`;
