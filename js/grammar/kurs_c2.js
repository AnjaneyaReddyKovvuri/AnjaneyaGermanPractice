// Grammatik-Kurs C2. Format of lessons and exercise lines: see the comment above GK in js/app.js.
window.GK = window.GK || [];
GK.push(
{ id: 'c2_konj1', lv: 'C2', t: 'Konjunktiv I außerhalb der indirekten Rede', en: 'Subjunctive I in instructions (Man nehme …), wishes and fixed formulas (Es lebe …, Gott sei Dank), assumptions in mathematics (Gegeben sei …) and concessive formulas (sei es …, sei es …; komme, was wolle).', learn: `
<p>Der Konjunktiv I lebt außerhalb der indirekten Rede in festen, oft gehobenen Kontexten:</p>
<table class="gt"><tr><th>Verwendung</th><th>Beispiel</th></tr>
<tr><td><b>Anleitung</b> (Rezepte, Beipackzettel, veraltet)</td><td>Man nehme 200 g Mehl. Man beachte die Hinweise.</td></tr>
<tr><td><b>Wunsch / Ausruf</b></td><td>Es lebe die Freiheit! Gott sei Dank! Möge er in Frieden ruhen.</td></tr>
<tr><td><b>Annahme</b> (Mathematik, Wissenschaft)</td><td>Gegeben sei ein Dreieck ABC. Es sei x eine natürliche Zahl.</td></tr>
<tr><td><b>Konzessiv / Alternative</b></td><td>Sei es aus Angst, sei es aus Bequemlichkeit – er sagte nichts.<br>Komme, was wolle. Koste es, was es wolle.</td></tr>
<tr><td><b>Feste Wendungen</b></td><td>es sei denn; wie dem auch sei; dem sei, wie ihm wolle; sei es drum</td></tr></table>
<p>Formen: 3. Person Singular = Infinitivstamm + <b>-e</b> (nehme, beachte, lebe, möge, komme). <b>sein → sei</b>.</p>
<ex>Man nehme zwei Eier und verrühre sie mit dem Zucker.|Take two eggs and beat them with the sugar.</ex>
<ex>Wie dem auch sei, wir müssen eine Lösung finden.|Be that as it may, we have to find a solution.</ex>`, ex: `
mc|Man [nehme] drei Esslöffel Zucker.|nimmt;nähme;nahm|Take three tablespoons of sugar.|Anleitung: Konjunktiv I → nehme
mc|Es [lebe] das Brautpaar!|lebt;lebte;leben|Long live the bride and groom!|Ausruf: Konjunktiv I
mc|Gegeben [sei] ein gleichseitiges Dreieck.|ist;wäre;seien|Let an equilateral triangle be given.|mathematische Annahme → sei
mc|Wie dem auch [sei], wir fangen jetzt an.|ist;wäre;sein|Be that as it may, we're starting now.|feste Wendung
mc|Er wird es schaffen, koste es, was es [wolle].|will;wollte;wolle es|He'll manage it, whatever it takes.|koste es, was es wolle
mc|[Möge] das neue Jahr Ihnen Glück bringen!|Mag;Möchte;Mochte|May the new year bring you happiness!|Wunsch: möge
gap|[Sei] es Zufall oder Absicht – das Ergebnis ist dasselbe.|sein, Konj. I|Be it chance or intention – the result is the same.|sei es … oder
gap|Man [beachte] die Nebenwirkungen.|beachten, Konj. I|Note the side effects.|Anleitung → beachte
gap|Gott [sei] Dank ist nichts passiert!|sein, Konj. I|Thank God nothing happened!|feste Formel
gap|Ich gehe, komme, was da [wolle].|wollen, Konj. I|I'm going, come what may.|komme, was wolle
tr|Formuliere die Anleitung im Konjunktiv I mit „man“.|Fügen Sie eine Prise Salz hinzu.|Man füge eine Prise Salz hinzu.|Add a pinch of salt.|man + Konj. I (füge … hinzu)
tr|Formuliere als Wunsch mit „mögen“.|Ich wünsche, dass er bald gesund wird.|Möge er bald gesund werden!|May he get well soon!|Möge + Subjekt + Infinitiv
pick|Welcher Satz ist korrekt und gehoben?|Es sei denn, du hast eine bessere Idee.|Es wäre denn, du hast eine bessere Idee.;Es ist denn, du hast eine bessere Idee.|feste Wendung: es sei denn
pick|Wo steht typischerweise „Man nehme …“?|in einem alten Kochrezept|in einer SMS an Freunde;in einem Polizeibericht|Anleitungs-Konjunktiv: Rezepte, Beipackzettel
order|Dem sei, wie ihm wolle.|Be that as it may.|feste gehobene Wendung
`},
{ id: 'c2_partkonstr', lv: 'C2', t: 'Satzwertige Partizipialkonstruktionen', en: 'Participial clauses that replace a whole subordinate clause (In Berlin angekommen, rief er an), with the implicit subject being the subject of the main clause. Typical of literature, journalism and academic writing.', learn: `
<p>Eine Partizipgruppe kann einen <b>Nebensatz ersetzen</b>. Das Partizip steht am Ende der Gruppe; das gedachte Subjekt = Subjekt des Hauptsatzes.</p>
<table class="gt"><tr><th>Partizipialkonstruktion</th><th>Nebensatz</th></tr>
<tr><td>In Berlin <b>angekommen</b>, rief er seine Mutter an.</td><td>Nachdem er in Berlin angekommen war, …</td></tr>
<tr><td>Laut <b>lachend</b> verließ sie den Raum.</td><td>Während sie laut lachte, …</td></tr>
<tr><td>Auf die Vorwürfe <b>angesprochen</b>, schwieg der Minister.</td><td>Als er auf die Vorwürfe angesprochen wurde, …</td></tr>
<tr><td>Genau <b>genommen</b> / streng <b>genommen</b> hast du recht.</td><td>Wenn man es genau nimmt, …</td></tr>
<tr><td><b>Verglichen</b> mit dem Vorjahr sind die Zahlen gestiegen.</td><td>Wenn man sie mit dem Vorjahr vergleicht, …</td></tr></table>
<p>Partizip I = gleichzeitig/aktiv; Partizip II = vorzeitig oder passiv. Komma meist vor und nach der Gruppe.</p>
<p class="muted small">Achtung: Das Subjekt muss übereinstimmen. Falsch: „In Berlin angekommen, regnete es.“ (Es ist nicht angekommen.)</p>
<ex>Von der Reise erschöpft, ging sie früh ins Bett.|Exhausted from the journey, she went to bed early.</ex>`, ex: `
mc|Zu Hause [angekommen], legte er sich sofort hin.|ankommend;ankam;angekommene|Having arrived home, he lay down immediately.|vorzeitig → Partizip II
mc|Laut [singend] lief das Kind durch den Garten.|gesungen;sang;singende|Singing loudly, the child ran through the garden.|gleichzeitig → Partizip I
mc|Auf seine Pläne [angesprochen], lächelte er nur.|ansprechend;angesprochene;ansprach|When asked about his plans, he just smiled.|passiv → Partizip II
mc|Streng [genommen] ist das nicht erlaubt.|nehmend;nimmt;genommene|Strictly speaking, that's not allowed.|feste Wendung: streng genommen
mc|[Verglichen] mit früher ist das Leben heute bequemer.|Vergleichend;Vergleicht;Zu vergleichen|Compared with the past, life is more comfortable today.|verglichen mit
gap|Von der langen Reise [erschöpft], schlief sie sofort ein.|erschöpfen, Partizip II|Exhausted from the long journey, she fell asleep immediately.|Partizip II (Zustand)
gap|Die Zeitung [lesend], trank er seinen Kaffee.|lesen, Partizip I|Reading the newspaper, he drank his coffee.|gleichzeitig → Partizip I
gap|Im Großen und Ganzen [betrachtet], war das Projekt ein Erfolg.|betrachten, Partizip II|Viewed as a whole, the project was a success.|betrachtet
gap|Kurz [gesagt]: Wir brauchen mehr Personal.|sagen, Partizip II|In short: we need more staff.|kurz gesagt
tr|Ersetze den Nebensatz durch eine Partizipialkonstruktion.|Nachdem sie in Rom angekommen war, besuchte sie das Kolosseum.|In Rom angekommen, besuchte sie das Kolosseum.|Having arrived in Rome, she visited the Colosseum.|nachdem … angekommen war → angekommen
tr|Ersetze den Nebensatz durch eine Partizipialkonstruktion.|Während er vor sich hin pfiff, ging er nach Hause.|Vor sich hin pfeifend, ging er nach Hause.|Whistling to himself, he walked home.|gleichzeitig → Partizip I
pick|Welcher Satz ist grammatisch korrekt?|Am Bahnhof angekommen, kaufte sie eine Zeitung.|Am Bahnhof angekommen, war das Wetter schön.;Am Bahnhof angekommen, es regnete.|gedachtes Subjekt = Subjekt des Hauptsatzes
pick|Was bedeutet „Ehrlich gesagt, …“?|Wenn ich ehrlich bin, …|Nachdem er ehrlich war, …;Weil es ehrlich gesagt wurde, …|feste Partizipialwendung
order|Vom Lärm geweckt, stand er auf.|Woken by the noise, he got up.|Partizipgruppe im Vorfeld → Verb
`},
{ id: 'c2_konzessiv', lv: 'C2', t: 'Konzessive Konstruktionen auf hohem Niveau', en: 'Elegant concessive structures: wenngleich, obschon, wiewohl; so … auch, wie … auch (immer), was/wer/wo auch immer; mögen (Mag er auch reich sein, …); ungeachtet dessen, dass; zwar … gleichwohl.', learn: `
<table class="gt"><tr><th>Struktur</th><th>Beispiel</th></tr>
<tr><td>wenngleich / obschon / obgleich / wiewohl (+ Verb am Ende)</td><td>Wenngleich die Kritik berechtigt ist, …</td></tr>
<tr><td><b>so</b> + Adjektiv + … <b>auch</b> (Verb am Ende), Hauptsatz <b>ohne Inversion</b></td><td>So schwer die Aufgabe auch ist, wir schaffen das.</td></tr>
<tr><td><b>wie</b> … <b>auch (immer)</b></td><td>Wie man es auch dreht, das Ergebnis bleibt gleich.</td></tr>
<tr><td><b>was / wer / wo / wann</b> … <b>auch immer</b></td><td>Was auch immer passiert, ich bin für dich da.</td></tr>
<tr><td><b>mögen</b> + … <b>auch</b> (Verb zuerst oder Subjekt zuerst)</td><td>Mag er auch reich sein, glücklich ist er nicht.</td></tr>
<tr><td>ungeachtet dessen, dass / trotz der Tatsache, dass</td><td>Ungeachtet dessen, dass es regnete, fand das Fest statt.</td></tr>
<tr><td>Adverbien: gleichwohl, nichtsdestotrotz, dessen ungeachtet</td><td>Er war krank, gleichwohl erschien er zur Sitzung.</td></tr></table>
<p>Nach konzessiven <b>so … auch / was auch immer</b>-Sätzen folgt der Hauptsatz oft in <b>normaler Wortstellung</b> (Subjekt – Verb).</p>
<ex>So sehr ich mich auch bemühe, ich verstehe es nicht.|However hard I try, I don't understand it.</ex>`, ex: `
mc|So teuer das Hotel auch [ist], es lohnt sich.|ist es;sei;war es|However expensive the hotel is, it's worth it.|so … auch: Verb am Ende
mc|[Was] auch immer du tust, tu es mit Freude.|Wie;Wer;Wenn|Whatever you do, do it with joy.|was auch immer
mc|[Mag] er auch noch so klug sein, er ist arrogant.|Möchte;Muss;Kann|He may be ever so clever, but he's arrogant.|konzessives mögen
mc|[Wenngleich] die Lage ernst ist, besteht kein Grund zur Panik.|Wenn;Gleichwohl;Trotzdem|Although the situation is serious, there's no reason to panic.|wenngleich + Verb am Ende
mc|Er hatte Fieber; [gleichwohl] hielt er den Vortrag.|wenngleich;obschon;wiewohl|He had a fever; nevertheless he gave the talk.|Adverb, Pos. 1 → gleichwohl
mc|Wie sehr sie sich auch [anstrengte], sie kam nicht weiter.|strengte an;anstrengen;strengte sie an|However hard she tried, she got no further.|wie … auch: Verb am Ende
gap|[Wer] auch immer das gesagt hat, er hat unrecht.|Pronomen (Person)|Whoever said that is wrong.|wer auch immer
gap|So spät es auch [ist], ich rufe ihn noch an.|sein|Late as it is, I'll still call him.|Verb am Ende
gap|[Obschon] er reich war, lebte er bescheiden.|= obwohl (gehoben)|Although he was rich, he lived modestly.|obschon
gap|Ungeachtet [dessen], dass es regnete, wurde draußen gefeiert.|Pronomen|Despite the fact that it was raining, the party was held outside.|ungeachtet dessen, dass
tr|Formuliere mit „so … auch“.|Obwohl die Arbeit anstrengend ist, macht sie mir Spaß.|So anstrengend die Arbeit auch ist, sie macht mir Spaß.|However tiring the work is, I enjoy it.|so + Adjektiv … auch, Hauptsatz Subjekt-Verb
tr|Formuliere mit „mögen“.|Obwohl er noch so viel verspricht, ich glaube ihm nicht.|Mag er auch noch so viel versprechen, ich glaube ihm nicht.|However much he may promise, I don't believe him.|Mag + Subjekt + auch … Infinitiv
pick|Welcher Satz ist richtig?|Was auch immer geschieht, wir halten zusammen.|Was auch immer geschieht, halten wir zusammen zusammen.;Was geschieht auch immer, wir halten zusammen.|was auch immer + Verb am Ende; Hauptsatz normal
order|So sehr ich ihn auch mag, diesmal hat er unrecht.|Much as I like him, this time he's wrong.|so … auch; Hauptsatz ohne Inversion
`},
{ id: 'c2_stil', lv: 'C2', t: 'Stilistische Wortstellung: Nachfeld, Spitzenstellung, Inversion', en: 'Stylistic word order: moving elements into the Nachfeld (Ausklammerung), verb-first in jokes and narratives, contrastive fronting, and split constituents (Geld habe ich keins).', learn: `
<h4>Ausklammerung (Nachfeld)</h4>
<p>Elemente können <b>hinter</b> die rechte Satzklammer: Vergleiche mit <i>als/wie</i>, lange Präpositionalgruppen, Nebensätze, Nachträge. Das macht Sätze leichter verständlich.</p>
<ex>Er hat mehr gearbeitet als alle anderen.|He worked more than everyone else.</ex>
<ex>Wir haben lange diskutiert über die Frage, wie es weitergehen soll.|We discussed for a long time the question of how to proceed.</ex>
<h4>Verb-Erst-Stellung (Spitzenstellung)</h4>
<p>In Witzen und lebendigen Erzählungen: <i>Kommt ein Mann in eine Bäckerei …</i>; in Begründungen mit <i>doch</i>: <i>Er blieb zu Hause, war er doch krank.</i> (= denn er war krank)</p>
<h4>Kontrastive Topikalisierung und Spaltung</h4>
<p>Betontes ins Vorfeld, Rest bleibt hinten: <i><b>Geld</b> habe ich keins. <b>Zeit</b> hätte ich schon, aber keine Lust. <b>Gelesen</b> habe ich das Buch, aber nicht verstanden.</i></p>
<p><b>Rechtsversetzung</b> (gesprochen): <i>Der ist echt nett, <b>dein Bruder</b>.</i></p>`, ex: `
mc|Sie ist viel größer geworden [als] ihre Schwester.|wie;denn;so|She's grown much taller than her sister.|Vergleich im Nachfeld: als
mc|Er sagte ab, [hatte] er doch keine Zeit.|weil hatte;er hatte;denn hatte|He declined, as he had no time.|Verb-Erst mit doch = Begründung
mc|[Kommt] ein Pferd in eine Bar …|Es kommt;Ein Pferd kommt;Da kam|A horse walks into a bar …|Witz-Eröffnung: Verb zuerst
mc|[Geld] habe ich keins, aber Zeit.|Keins;Kein Geld;Geld keins|Money I have none, but time I do.|Spaltung: Nomen vorne, kein-Pronomen hinten
mc|[Gelesen] habe ich das Buch schon, aber nicht verstanden.|Lesen;Ich habe;Las|I've read the book, but I didn't understand it.|Partizip kontrastiv im Vorfeld
gap|Ich habe noch nie so gelacht [wie] gestern.|Vergleichswort|I've never laughed as much as yesterday.|Vergleich im Nachfeld: wie
gap|Lust hätte ich schon, aber [Zeit] habe ich keine.|Nomen|I'd like to, but I have no time.|Spaltung: Zeit … keine
gap|Sie schwieg, wusste sie [doch] keine Antwort.|Partikel|She remained silent, since she didn't know an answer.|Verb-Erst + doch = Grund
tr|Klammere den Vergleich aus (ins Nachfeld).|Wir sind schneller als erwartet fertig geworden.|Wir sind schneller fertig geworden als erwartet.|We finished sooner than expected.|als … nach dem Partizip
tr|Stell „Fleisch“ betont ins Vorfeld.|Ich esse kein Fleisch, aber Fisch.|Fleisch esse ich keins, aber Fisch. // Fleisch esse ich keines, aber Fisch.|Meat I don't eat, but fish I do.|Spaltung: Fleisch … keins
pick|Welcher Satz ist stilistisch üblich (Nachfeld)?|Er hat sich gefreut über das Geschenk von seiner Oma.|Er hat über gefreut sich das Geschenk von seiner Oma.;Er hat sich das Geschenk über gefreut von seiner Oma.|Präpositionalgruppe im Nachfeld
pick|Welche Form ist typisch für einen Witz?|Sagt der Lehrer zum Schüler: …|Der Lehrer sagt es zum Schüler: …;Es sagt der Lehrer zum Schüler: …|Verb-Erst-Stellung
order|Das hätte ich nie gedacht von ihm.|I'd never have thought that of him.|Präpositionalgruppe im Nachfeld (gesprochen)
`},
{ id: 'c2_genobj', lv: 'C2', t: 'Verben mit Genitivobjekt und gehobene Rektion', en: 'Formal verbs that take a genitive object: gedenken, bedürfen, sich bedienen, sich enthalten, sich erfreuen, sich vergewissern, sich rühmen, jemanden einer Sache beschuldigen/bezichtigen/verdächtigen/überführen.', learn: `
<p>Einige Verben verlangen ein <b>Genitivobjekt</b> – typisch für Literatur, Recht, Reden und Presse.</p>
<table class="gt"><tr><th>Verb</th><th>Beispiel</th></tr>
<tr><td>gedenken</td><td>Wir gedenken der Opfer.</td></tr>
<tr><td>bedürfen</td><td>Das bedarf einer Erklärung.</td></tr>
<tr><td>sich bedienen</td><td>Er bediente sich eines Tricks.</td></tr>
<tr><td>sich enthalten</td><td>Sie enthielt sich der Stimme.</td></tr>
<tr><td>sich erfreuen</td><td>Das Café erfreut sich großer Beliebtheit.</td></tr>
<tr><td>sich vergewissern</td><td>Er vergewisserte sich der Richtigkeit.</td></tr>
<tr><td>sich schämen (gehoben)</td><td>Er schämt sich seiner Tat.</td></tr>
<tr><td>sich annehmen</td><td>Die Kommission nimmt sich des Problems an.</td></tr>
<tr><td>jdn. (Akk.) + Genitiv: anklagen, beschuldigen, bezichtigen, verdächtigen, überführen, verweisen</td><td>Man beschuldigte ihn des Diebstahls. Er wurde des Landes verwiesen.</td></tr></table>
<p>Gehobene Adjektive mit Genitiv: <b>bewusst, sicher, würdig, schuldig, mächtig, müde, überdrüssig</b>: <i>Ich bin mir des Risikos bewusst. Er ist der deutschen Sprache mächtig.</i></p>
<ex>Dieser Vorschlag bedarf einer gründlichen Prüfung.|This proposal requires thorough examination.</ex>`, ex: `
mc|Am Volkstrauertag gedenkt man [der] Toten.|den;die;dem|On Remembrance Day the dead are commemorated.|gedenken + Genitiv
mc|Diese Behauptung bedarf [eines] Beweises.|einen;einem;ein|This claim requires proof.|bedürfen + Genitiv
mc|Die Angeklagte wurde [des] Betrugs beschuldigt.|den;dem;der|The defendant was accused of fraud.|beschuldigen + Genitiv
mc|Ich bin mir [der] Gefahr durchaus bewusst.|die;den;dem|I am fully aware of the danger.|sich bewusst sein + Genitiv
mc|Der Abgeordnete enthielt sich [der] Stimme.|die;von der;bei der|The MP abstained from voting.|sich der Stimme enthalten
mc|Das Restaurant erfreut sich [großer] Beliebtheit.|große;großen;großem|The restaurant is very popular.|sich erfreuen + Genitiv, feminin ohne Artikel → -er
gap|Er bediente sich [eines] Wörterbuchs.|ein-, das Wörterbuch|He made use of a dictionary.|sich bedienen + Genitiv
gap|Sie ist [des] Wartens müde.|d-, das Warten|She is tired of waiting.|müde + Genitiv (gehoben)
gap|Der Mann wurde [des] Mordes verdächtigt.|d-, der Mord|The man was suspected of murder.|verdächtigen + Genitiv
gap|Vergewissern Sie sich [der] Richtigkeit Ihrer Angaben.|d-, die Richtigkeit|Make sure your details are correct.|sich vergewissern + Genitiv
tr|Ersetze durch ein Verb mit Genitiv („bedürfen“).|Diese Frage braucht keine Antwort.|Diese Frage bedarf keiner Antwort.|This question needs no answer.|bedürfen + Genitiv: keiner Antwort
tr|Formuliere mit „gedenken“.|Wir erinnern heute an die Verstorbenen.|Wir gedenken heute der Verstorbenen.|Today we remember the deceased.|gedenken + Genitiv Plural
pick|Welcher Satz ist korrekt?|Er ist der englischen Sprache mächtig.|Er ist die englische Sprache mächtig.;Er ist der englischen Sprache mächtigen.|mächtig + Genitiv
order|Die Polizei überführte den Verdächtigen des Diebstahls.|The police convicted the suspect of theft.|jdn. (Akk.) + Genitiv
`},
{ id: 'c2_formeln', lv: 'C2', t: 'Feste Formen: Dativ-e, erstarrte Genitive, archaische Wendungen', en: 'Fossilised forms still used today: the dative -e (zu Hause, im Grunde, nach Hause), frozen genitives (eines Tages, meines Erachtens, letzten Endes), and archaic phrases (dem Manne kann geholfen werden, an Kindes statt).', learn: `
<h4>Dativ-e</h4>
<p>Früher hatten viele maskuline und neutrale Nomen im Dativ ein <b>-e</b>. Es lebt in festen Wendungen weiter: <i>zu Hause, nach Hause, im Grunde, im Laufe der Zeit, zu Tode, am Tage, im Sinne, bei Tage, auf dem Lande, zu Gunsten</i>.</p>
<h4>Erstarrte Genitive (adverbial)</h4>
<table class="gt"><tr><th>Wendung</th><th>Bedeutung</th></tr>
<tr><td>eines Tages / eines Abends</td><td>one day / one evening</td></tr>
<tr><td>meines Erachtens / meines Wissens</td><td>in my opinion / to my knowledge</td></tr>
<tr><td>letzten Endes</td><td>ultimately</td></tr>
<tr><td>guten Mutes, schweren Herzens</td><td>in good spirits, with a heavy heart</td></tr>
<tr><td>unverrichteter Dinge</td><td>without having achieved anything</td></tr>
<tr><td>allen Ernstes</td><td>in all seriousness</td></tr>
<tr><td>des Weiteren, des Öfteren</td><td>furthermore, frequently</td></tr></table>
<p><b>Archaisches</b> in Zitaten und Sprichwörtern: <i>Dem Manne kann geholfen werden. Wes Brot ich ess, des Lied ich sing. Hoffen und Harren macht manchen zum Narren.</i></p>
<ex>Meines Erachtens ist das ein Fehler.|In my view, that's a mistake.</ex>
<ex>Schweren Herzens verließ sie ihre Heimat.|With a heavy heart she left her homeland.</ex>`, ex: `
mc|[Eines] Tages wirst du mich verstehen.|Ein;Einen;Einem|One day you'll understand me.|erstarrter Genitiv: eines Tages
mc|[Meines] Erachtens ist die Entscheidung falsch.|Mein;Meinem;Meinen|In my opinion the decision is wrong.|meines Erachtens
mc|Letzten [Endes] zählt nur das Ergebnis.|Ende;Enden;Endes Ende|Ultimately only the result counts.|letzten Endes
mc|Sie verabschiedete sich schweren [Herzens].|Herzen;Herz;Herzes|She said goodbye with a heavy heart.|Genitiv von Herz: Herzens
mc|Im [Grunde] hast du recht.|Grund;Grundes;Gründen|Basically you're right.|Dativ-e: im Grunde
mc|Die Polizei kam und ging unverrichteter [Dinge].|Ding;Dingen;Dinges|The police came and left without achieving anything.|unverrichteter Dinge
gap|Er macht das [des] Öfteren.|Artikel|He does that quite often.|des Öfteren
gap|Meinst du das allen [Ernstes]?|der Ernst, Genitiv|Do you mean that in all seriousness?|allen Ernstes
gap|[Meines] Wissens ist der Termin verschoben worden.|mein-|To my knowledge the appointment has been postponed.|meines Wissens
gap|Im Laufe der Zeit hat sich vieles verändert, [im] Sinne einer Verbesserung.|Präposition + Artikel|Over time much has changed, in the sense of an improvement.|im Sinne (Dativ-e)
tr|Ersetze „ich finde“ durch einen erstarrten Genitiv.|Ich finde, das Projekt ist zu teuer.|Meines Erachtens ist das Projekt zu teuer.|In my view the project is too expensive.|meines Erachtens + Inversion
tr|Ersetze „irgendwann einmal“ durch einen erstarrten Genitiv.|Irgendwann einmal klingelte es an der Tür.|Eines Tages klingelte es an der Tür.|One day the doorbell rang.|eines Tages
pick|Was bedeutet „guten Mutes“?|zuversichtlich|wütend;müde|guten Mutes = optimistisch
pick|Welche Form ist eine feste Wendung mit Dativ-e?|nach Hause|nach dem Haus;zu dem Hause gehen|zu/nach Hause
order|Des Weiteren möchte ich auf einen Punkt hinweisen.|Furthermore, I would like to point out one thing.|des Weiteren im Vorfeld
`},
{ id: 'c2_fokus', lv: 'C2', t: 'Grad- und Fokuspartikeln', en: 'Focus particles change the meaning of the word they precede: erst vs. nur vs. schon, sogar/selbst, ausgerechnet, gerade, lediglich, allein, eben. Their position decides the meaning.', learn: `
<p>Fokuspartikeln beziehen sich auf das Wort <b>direkt danach</b> (manchmal davor). Ihre Position verändert die Bedeutung!</p>
<table class="gt"><tr><th>Partikel</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td><b>erst</b></td><td>später/weniger als erwartet (Zeit, Reihenfolge, Zahl die wächst)</td><td>Er ist erst 18. Ich komme erst um 10.</td></tr>
<tr><td><b>nur</b></td><td>nicht mehr als</td><td>Ich habe nur 5 Euro.</td></tr>
<tr><td><b>schon</b></td><td>früher/mehr als erwartet</td><td>Er ist schon 18. Ich bin schon da.</td></tr>
<tr><td><b>sogar / selbst</b></td><td>überraschend, Steigerung</td><td>Sogar mein Opa hat ein Smartphone.</td></tr>
<tr><td><b>ausgerechnet</b></td><td>gerade dieses (ärgerlich)</td><td>Ausgerechnet heute regnet es!</td></tr>
<tr><td><b>gerade / eben</b></td><td>genau dieses; soeben</td><td>Gerade du solltest das wissen.</td></tr>
<tr><td><b>lediglich / bloß / allein</b></td><td>nur (gehoben / umgangssprachlich)</td><td>Es fehlt lediglich eine Unterschrift. Allein der Gedanke macht mir Angst.</td></tr>
<tr><td><b>auch / ebenfalls</b></td><td>zusätzlich</td><td>Auch ich bin dafür.</td></tr></table>
<p>„Ich habe <b>nur</b> zwei Kinder“ (nicht mehr) ≠ „Ich habe <b>erst</b> zwei Kinder“ (vielleicht kommen noch mehr).</p>
<ex>Selbst die Experten waren überrascht.|Even the experts were surprised.</ex>`, ex: `
mc|Es ist [erst] sechs Uhr – wir haben noch Zeit.|schon;nur;sogar|It's only six o'clock – we still have time.|früher als gedacht (Zeit) → erst
mc|Es ist [schon] Mitternacht – ich muss ins Bett!|erst;nur;lediglich|It's already midnight – I must go to bed!|später als gedacht → schon
mc|[Sogar] meine Großmutter benutzt jetzt WhatsApp.|Erst;Nur;Schon|Even my grandmother uses WhatsApp now.|überraschend → sogar
mc|[Ausgerechnet] am Hochzeitstag hat es geregnet!|Lediglich;Erst;Ebenfalls|Of all days, it rained on the wedding day!|ärgerlich, gerade dieser → ausgerechnet
mc|Für den Antrag fehlt [lediglich] noch Ihre Unterschrift.|ausgerechnet;sogar;erst recht|All that's missing from the application is your signature.|nur (gehoben) → lediglich
mc|Ich habe [erst] drei Kapitel gelesen, das Buch hat zwanzig.|nur noch;schon;sogar|I've only read three chapters so far; the book has twenty.|Zahl wird noch wachsen → erst
gap|[Selbst/Sogar] der Chef wusste keine Antwort.|überraschend|Even the boss didn't know the answer.|selbst/sogar
gap|Er ist [schon] 30 und wohnt noch bei seinen Eltern.|mehr als erwartet|He's already 30 and still lives with his parents.|schon
gap|[Allein] der Gedanke daran macht mich nervös.|nur, gehoben|The mere thought of it makes me nervous.|allein = nur
gap|[Gerade] du solltest das besser wissen!|genau du|You of all people should know better!|gerade
pick|Was bedeutet „Ich habe erst zwei Tassen Kaffee getrunken“?|Es werden wahrscheinlich noch mehr.|Mehr trinke ich nie.;Ich habe zu viel getrunken.|erst = bis jetzt, es kann mehr werden
pick|Welcher Satz drückt Ärger über einen ungünstigen Zufall aus?|Ausgerechnet heute ist mein Auto kaputt.|Erst heute ist mein Auto kaputt.;Lediglich heute ist mein Auto kaputt.|ausgerechnet
tr|Drück aus, dass es mehr hätte sein sollen (mit „nur“).|Zur Party kamen zehn Leute.|Zur Party kamen nur zehn Leute.|Only ten people came to the party.|nur = nicht mehr als
order|Sogar die Kinder haben die Stille genossen.|Even the children enjoyed the silence.|Fokuspartikel direkt vor dem Bezugswort
`},
{ id: 'c2_demonstr', lv: 'C2', t: 'Demonstrativa und Verweise: derjenige, derselbe, jener, solch', en: 'Precise reference words: derjenige (+ relative clause), derselbe vs. der gleiche, jener (formal contrast with dieser), solch-, ebendieser; der/die/das as demonstratives (dessen, deren, derer).', learn: `
<table class="gt"><tr><th>Wort</th><th>Verwendung</th><th>Beispiel</th></tr>
<tr><td><b>derjenige, diejenige, dasjenige</b></td><td>kündigt einen Relativsatz an (betont)</td><td>Diejenigen, die zu spät kommen, müssen warten.</td></tr>
<tr><td><b>derselbe</b> (identisch)</td><td>genau dasselbe Objekt</td><td>Wir wohnen im selben Haus.</td></tr>
<tr><td><b>der gleiche</b></td><td>gleiche Art (ein zweites Exemplar)</td><td>Sie trägt das gleiche Kleid wie ich.</td></tr>
<tr><td><b>dieser – jener</b></td><td>näher – ferner; Kontrast (gehoben)</td><td>Dieser Vorschlag ist günstiger, jener aber nachhaltiger.</td></tr>
<tr><td><b>solch-</b> / so ein</td><td>Art, Intensität</td><td>Solche Fehler passieren. Bei solchem Wetter bleiben wir drinnen.</td></tr>
<tr><td><b>derer</b> (Gen. Pl. vor Relativsatz)</td><td>gehoben</td><td>die Zahl derer, die teilnehmen</td></tr></table>
<p><b>derjenige / derselbe</b> deklinieren beide Teile: <i>desjenigen, demselben, denjenigen</i>. Mit Präposition verschmolzen: <i>im selben, zur selben Zeit, am selben Tag</i>.</p>
<p><b>dessen/deren</b> als Demonstrativ vermeidet Unklarheit: <i>Er traf seinen Kollegen und dessen Frau.</i> (= die Frau des Kollegen, nicht seine eigene)</p>
<ex>Das ist dieselbe Frau, die ich gestern gesehen habe.|That's the same woman I saw yesterday.</ex>`, ex: `
mc|[Diejenigen], die sich angemeldet haben, bekommen eine E-Mail.|Denjenigen;Dieselben;Jene, die die|Those who have registered will receive an email.|derjenige + Relativsatz
mc|Wir sind am [selben] Tag geboren.|gleichen Tag am;selbe;demselben|We were born on the same day.|identisch, am + selben
mc|Mein Kollege fährt das [gleiche] Auto wie ich, aber in Blau.|selbe;dasselbe;solche|My colleague drives the same car as me, but in blue.|gleiche Art, zweites Exemplar → gleich
mc|Sie kam mit ihrer Schwester und [deren] Mann.|ihrem;seinem;dessen|She came with her sister and her sister's husband.|deren = der Mann der Schwester
mc|[Solche] Probleme kennen wir gut.|Solch;Solchen;Solcher|We know problems like that well.|solch- + Plural Nom. → solche
mc|Die Zahl [derer], die arbeitslos sind, steigt.|deren;denen;die|The number of those who are unemployed is rising.|Gen. Pl. vor Relativsatz → derer
gap|Das ist genau [dasselbe] Problem wie letztes Jahr.|derselbe, Neutrum|That's exactly the same problem as last year.|identisch → dasselbe
gap|Ich danke [denjenigen], die geholfen haben.|derjenige, Dativ Plural|I thank those who helped.|danken + Dativ → denjenigen
gap|Bei [solchem] Wetter gehe ich nicht raus.|solch-, Dativ neutral|I'm not going out in weather like this.|solch- ohne Artikel → -em
gap|Er sprach mit dem Direktor und [dessen] Sekretärin.|Demonstrativ, Genitiv|He spoke to the director and the director's secretary.|dessen = des Direktors
tr|Verwende „derjenige“.|Wer die Prüfung besteht, bekommt ein Zertifikat.|Derjenige, der die Prüfung besteht, bekommt ein Zertifikat.|The one who passes the exam gets a certificate.|derjenige, der …
pick|Welcher Satz meint ein identisches Objekt?|Wir haben im selben Hotel übernachtet.|Wir haben im gleichen Hotel wie in einer anderen Stadt übernachtet.;Wir haben in solchem Hotel übernachtet.|derselbe = identisch
pick|Welcher Satz ist eindeutig?|Anna besuchte ihre Freundin und deren Kinder.|Anna besuchte ihre Freundin und ihre Kinder.;Anna besuchte ihre Freundin und seine Kinder.|deren = der Freundin (eindeutig)
order|Dieser Weg ist kürzer, jener aber schöner.|This path is shorter, but that one is more beautiful.|dieser – jener: Kontrast
`},
{ id: 'c2_rede', lv: 'C2', t: 'Redewiedergabe mit Nuancen', en: 'Reporting speech with fine nuances: verbs of saying (behaupten, einräumen, beteuern, bestreiten), distancing with Subjunctive I/II, sollen/wollen, angeblich/vermeintlich, and laut/gemäß/zufolge.', learn: `
<h4>Verben des Sagens – sie verraten die Haltung</h4>
<table class="gt"><tr><th>Verb</th><th>Bedeutung</th></tr>
<tr><td>behaupten</td><td>sagen, dass etwas wahr ist (Zweifel möglich)</td></tr>
<tr><td>einräumen / zugeben</td><td>etwas Ungünstiges zugeben</td></tr>
<tr><td>beteuern / versichern</td><td>nachdrücklich versichern</td></tr>
<tr><td>bestreiten / dementieren</td><td>sagen, dass etwas nicht stimmt</td></tr>
<tr><td>betonen / hervorheben</td><td>als wichtig darstellen</td></tr>
<tr><td>andeuten</td><td>indirekt zu verstehen geben</td></tr></table>
<h4>Distanz signalisieren</h4>
<ul><li><b>Konjunktiv I</b>: neutral wiedergeben – <i>Er sagt, er sei unschuldig.</i></li>
<li><b>Konjunktiv II</b> statt möglichem Konj. I: oft <b>Zweifel</b> – <i>Er sagt, er wäre unschuldig.</i></li>
<li><b>sollen</b> (Hörensagen), <b>wollen</b> (Behauptung des Subjekts), <b>angeblich</b> (Zweifel), <b>vermeintlich</b> (fälschlich angenommen).</li>
<li><b>laut / gemäß / zufolge</b> + Quelle: <i>Laut Polizei … Dem Bericht zufolge …</i></li></ul>
<ex>Der Minister räumte ein, Fehler gemacht zu haben.|The minister admitted to having made mistakes.</ex>
<ex>Der Angeklagte bestreitet, am Tatort gewesen zu sein.|The defendant denies having been at the scene.</ex>`, ex: `
mc|Der Politiker [räumte] ein, dass er sich geirrt habe.|beteuerte;bestritt;behauptete|The politician conceded that he had been wrong.|Ungünstiges zugeben → einräumen
mc|Die Firma [dementierte] die Berichte über Entlassungen.|räumte ein;betonte;deutete an|The company denied the reports of redundancies.|offiziell zurückweisen → dementieren
mc|Er [beteuerte] immer wieder seine Unschuld.|bestritt;räumte;dementierte|He protested his innocence again and again.|nachdrücklich versichern → beteuern
mc|Der [angebliche] Experte hatte keine Ahnung.|vermeintlich;sogenannt;bekannte|The supposed expert had no idea.|Zweifel → angeblich
mc|[Laut] Wetterbericht soll es morgen schneien.|Zufolge;Gemäß dem;Nach laut|According to the weather report it's supposed to snow tomorrow.|laut + Quelle (ohne Artikel)
mc|Sie [will] von nichts gewusst haben.|soll;muss;wollte|She claims to have known nothing.|Behauptung des Subjekts → will
gap|Der Angeklagte [bestreitet] die Tat.|leugnen, verneinen|The defendant denies the crime.|bestreiten
gap|Der Chef [betonte], wie wichtig Pünktlichkeit sei.|als wichtig darstellen|The boss emphasised how important punctuality was.|betonen
gap|Der [vermeintliche] Sieger musste den Pokal zurückgeben.|fälschlich angenommen|The supposed winner had to return the trophy.|vermeintlich
gap|Dem Bericht [zufolge] gab es keine Verletzten.|Präposition, nachgestellt|According to the report, nobody was injured.|zufolge + Dativ (nachgestellt)
tr|Gib die Aussage mit „einräumen“ und Infinitiv Perfekt wieder.|Der Trainer: „Ich habe Fehler gemacht.“|Der Trainer räumte ein, Fehler gemacht zu haben.|The coach admitted to having made mistakes.|einräumen + zu haben
tr|Drück Hörensagen mit „sollen“ aus.|Man sagt, der Schauspieler habe geheiratet.|Der Schauspieler soll geheiratet haben.|The actor is said to have got married.|soll + Infinitiv Perfekt
pick|Welcher Satz drückt am meisten Zweifel aus?|Er behauptet, er wäre den ganzen Abend zu Hause gewesen.|Er sagt, er sei den ganzen Abend zu Hause gewesen.;Er versicherte uns, dass er zu Hause war.|behaupten + Konj. II = Distanz/Zweifel
order|Die Sprecherin wies darauf hin, dass die Ergebnisse vorläufig seien.|The spokeswoman pointed out that the results were provisional.|indirekte Rede im Konjunktiv I
`}
);
