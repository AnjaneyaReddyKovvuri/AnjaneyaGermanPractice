// Vocabulary data. Format (one entry per line, fields separated by "|"):
//   Nouns:  word|gender(m/f/n)|plural ("-" = no plural)|English|German example with [target form]|English example
//   Others: word|English|German example with [target form]|English example
// Add your own words by appending lines in the same format.
window.VOCAB_RAW = {
B1: {
n: `
Erfahrung|f|Erfahrungen|experience|Ich habe viel [Erfahrung] in diesem Bereich.|I have a lot of experience in this field.
Gesundheit|f|-|health|Regelmäßiger Sport ist gut für die [Gesundheit].|Regular exercise is good for your health.
Umwelt|f|-|environment|Wir müssen die [Umwelt] besser schützen.|We must protect the environment better.
Bewerbung|f|Bewerbungen|application (for a job)|Ich habe meine [Bewerbung] gestern abgeschickt.|I sent off my application yesterday.
Vertrag|m|Verträge|contract|Hast du den [Vertrag] schon unterschrieben?|Have you already signed the contract?
Termin|m|Termine|appointment|Ich habe morgen einen [Termin] beim Arzt.|I have a doctor's appointment tomorrow.
Rechnung|f|Rechnungen|bill, invoice|Die [Rechnung] muss bis Freitag bezahlt werden.|The bill must be paid by Friday.
Unterschied|m|Unterschiede|difference|Was ist der [Unterschied] zwischen den beiden Angeboten?|What is the difference between the two offers?
Vorteil|m|Vorteile|advantage|Ein großer [Vorteil] ist die zentrale Lage.|A big advantage is the central location.
Nachteil|m|Nachteile|disadvantage|Der einzige [Nachteil] ist der hohe Preis.|The only disadvantage is the high price.
Meinung|f|Meinungen|opinion|Meiner [Meinung] nach hast du recht.|In my opinion you are right.
Entscheidung|f|Entscheidungen|decision|Das war eine schwierige [Entscheidung].|That was a difficult decision.
Gelegenheit|f|Gelegenheiten|opportunity, occasion|Bei der nächsten [Gelegenheit] rufe ich dich an.|I'll call you at the next opportunity.
Verkehr|m|-|traffic|Heute Morgen war sehr viel [Verkehr] auf der Autobahn.|There was a lot of traffic on the motorway this morning.
Wohnung|f|Wohnungen|apartment, flat|Die [Wohnung] hat drei Zimmer und einen Balkon.|The apartment has three rooms and a balcony.
Miete|f|Mieten|rent|Die [Miete] ist in München sehr hoch.|The rent in Munich is very high.
Nachbar|m|Nachbarn|neighbour|Unser [Nachbar] hilft uns oft im Garten.|Our neighbour often helps us in the garden.
Gebühr|f|Gebühren|fee|Für die Anmeldung zahlt man eine kleine [Gebühr].|You pay a small fee for registration.
Ausbildung|f|Ausbildungen|vocational training|Sie macht eine [Ausbildung] zur Krankenpflegerin.|She is training to be a nurse.
Abteilung|f|Abteilungen|department|Er arbeitet in der [Abteilung] für Marketing.|He works in the marketing department.
Kollege|m|Kollegen|colleague|Mein [Kollege] ist heute leider krank.|My colleague is unfortunately ill today.
Gehalt|n|Gehälter|salary|Das [Gehalt] wird am Monatsende überwiesen.|The salary is transferred at the end of the month.
Urlaub|m|Urlaube|holiday, vacation|Wir fahren im Sommer in den [Urlaub].|We're going on holiday in the summer.
Verspätung|f|Verspätungen|delay|Der Zug hat zwanzig Minuten [Verspätung].|The train is twenty minutes late.
Fahrkarte|f|Fahrkarten|ticket|Ich kaufe die [Fahrkarte] am Automaten.|I'll buy the ticket at the machine.
Ausflug|m|Ausflüge|excursion, outing|Am Wochenende machen wir einen [Ausflug] in die Berge.|At the weekend we're taking a trip to the mountains.
Gefühl|n|Gefühle|feeling|Ich habe ein gutes [Gefühl] bei dieser Sache.|I have a good feeling about this.
Erinnerung|f|Erinnerungen|memory|Ich habe schöne [Erinnerungen] an meine Kindheit.|I have lovely memories of my childhood.
Ziel|n|Ziele|goal, destination|Mein [Ziel] ist es, fließend Deutsch zu sprechen.|My goal is to speak German fluently.
Lösung|f|Lösungen|solution|Wir müssen schnell eine [Lösung] finden.|We have to find a solution quickly.
Grund|m|Gründe|reason|Aus welchem [Grund] hast du gekündigt?|For what reason did you quit?
Beziehung|f|Beziehungen|relationship|Die beiden haben eine sehr gute [Beziehung].|The two of them have a very good relationship.
Gesellschaft|f|Gesellschaften|society; company|Die [Gesellschaft] verändert sich ständig.|Society is constantly changing.
Zukunft|f|-|future|In der [Zukunft] möchte ich im Ausland arbeiten.|In the future I would like to work abroad.
Ernährung|f|-|nutrition, diet|Eine gesunde [Ernährung] ist sehr wichtig.|A healthy diet is very important.
Krankheit|f|Krankheiten|illness, disease|Wegen einer [Krankheit] konnte er nicht kommen.|Because of an illness he couldn't come.
Versicherung|f|Versicherungen|insurance|Die [Versicherung] bezahlt den Schaden.|The insurance pays for the damage.
Behörde|f|Behörden|public authority|Für den Antrag muss ich zur [Behörde] gehen.|I have to go to the authorities for the application.
Antrag|m|Anträge|application (form), request|Ich habe einen [Antrag] auf Kindergeld gestellt.|I have applied for child benefit.
Werbung|f|-|advertising|Im Fernsehen gibt es zu viel [Werbung].|There is too much advertising on TV.
Angebot|n|Angebote|offer|Das [Angebot] gilt nur bis Sonntag.|The offer is only valid until Sunday.
Geschenk|n|Geschenke|gift, present|Vielen Dank für das schöne [Geschenk]!|Thank you very much for the lovely present!
Veranstaltung|f|Veranstaltungen|event|Die [Veranstaltung] beginnt um 19 Uhr.|The event starts at 7 pm.
Mitglied|n|Mitglieder|member|Ich bin [Mitglied] in einem Sportverein.|I am a member of a sports club.
Zeugnis|n|Zeugnisse|certificate, report card|Sie hat ein sehr gutes [Zeugnis] bekommen.|She got a very good report.
Kenntnis|f|Kenntnisse|knowledge (pl: skills)|Er hat gute [Kenntnisse] in Informatik.|He has good knowledge of computer science.
`,
v: `
sich bewerben|to apply|Ich möchte mich um die Stelle [bewerben].|I would like to apply for the position.
sich beschweren|to complain|Er hat sich beim Chef über den Lärm [beschwert].|He complained to the boss about the noise.
sich erinnern|to remember|Ich kann mich nicht an seinen Namen [erinnern].|I can't remember his name.
sich kümmern|to take care of|Wer [kümmert] sich um die Kinder?|Who is taking care of the children?
sich entscheiden|to decide|Ich habe mich für das blaue Kleid [entschieden].|I decided on the blue dress.
vergleichen|to compare|Man sollte die Preise immer [vergleichen].|You should always compare prices.
erklären|to explain|Kannst du mir die Aufgabe noch einmal [erklären]?|Can you explain the task to me again?
empfehlen|to recommend|Welches Restaurant kannst du mir [empfehlen]?|Which restaurant can you recommend to me?
verlangen|to demand|Der Vermieter [verlangt] eine hohe Kaution.|The landlord is demanding a high deposit.
bestätigen|to confirm|Bitte [bestätigen] Sie den Termin per E-Mail.|Please confirm the appointment by e-mail.
unterschreiben|to sign|Sie müssen hier unten [unterschreiben].|You have to sign down here.
kündigen|to quit; to cancel (a contract)|Er hat seinen Job letzte Woche [gekündigt].|He quit his job last week.
verdienen|to earn|Wie viel [verdienst] du im Monat?|How much do you earn per month?
sparen|to save (money)|Wir [sparen] für ein neues Auto.|We are saving for a new car.
ausgeben|to spend (money)|Ich habe im Urlaub zu viel Geld [ausgegeben].|I spent too much money on holiday.
leihen|to lend, to borrow|Kannst du mir dein Fahrrad [leihen]?|Can you lend me your bike?
reparieren|to repair|Der Mechaniker hat das Auto schnell [repariert].|The mechanic repaired the car quickly.
erreichen|to reach, to achieve|Ich habe mein Ziel endlich [erreicht].|I have finally reached my goal.
verbessern|to improve|Ich möchte mein Deutsch [verbessern].|I would like to improve my German.
teilnehmen|to take part|Ich möchte an dem Kurs [teilnehmen].|I would like to take part in the course.
vorschlagen|to suggest|Was würdest du [vorschlagen]?|What would you suggest?
überzeugen|to convince|Seine Argumente haben mich [überzeugt].|His arguments convinced me.
zweifeln|to doubt|Ich [zweifle] nicht an deiner Ehrlichkeit.|I don't doubt your honesty.
vermeiden|to avoid|Man sollte Stress möglichst [vermeiden].|You should avoid stress as much as possible.
behaupten|to claim|Er [behauptet], dass er nichts gewusst hat.|He claims that he didn't know anything.
sich gewöhnen|to get used to|Ich habe mich an das Wetter [gewöhnt].|I have got used to the weather.
sich verabreden|to arrange to meet|Wir haben uns für Samstag [verabredet].|We have arranged to meet on Saturday.
besichtigen|to visit, view (sights, flat)|Morgen wollen wir das Schloss [besichtigen].|Tomorrow we want to visit the castle.
umziehen|to move (house)|Wir wollen nächsten Monat nach Berlin [umziehen].|We want to move to Berlin next month.
sich anmelden|to register, sign up|Hast du dich schon für den Kurs [angemeldet]?|Have you already signed up for the course?
schaffen|to manage (to do)|Wir haben es gerade noch [geschafft].|We just about managed it.
erlauben|to allow|Meine Eltern haben es mir nicht [erlaubt].|My parents didn't allow me.
`,
adj: `
zuverlässig|reliable|Sie ist eine sehr [zuverlässige] Mitarbeiterin.|She is a very reliable employee.
pünktlich|punctual, on time|Der Zug ist heute ausnahmsweise [pünktlich].|For once the train is on time today.
ehrlich|honest|Sei bitte [ehrlich] zu mir.|Please be honest with me.
geduldig|patient|Mit kleinen Kindern muss man [geduldig] sein.|You have to be patient with small children.
neugierig|curious|Ich bin [neugierig], wie der Film endet.|I'm curious how the film ends.
selbstständig|independent; self-employed|Er arbeitet seit zwei Jahren [selbstständig].|He has been self-employed for two years.
gefährlich|dangerous|Diese Straße ist nachts [gefährlich].|This street is dangerous at night.
anstrengend|exhausting, strenuous|Die Arbeit war heute sehr [anstrengend].|Work was very exhausting today.
günstig|inexpensive; favourable|Im Internet habe ich ein [günstiges] Angebot gefunden.|I found a cheap offer on the internet.
bequem|comfortable|Diese Schuhe sind sehr [bequem].|These shoes are very comfortable.
zufrieden|satisfied|Bist du mit deiner neuen Stelle [zufrieden]?|Are you satisfied with your new job?
enttäuscht|disappointed|Ich war von dem Konzert ziemlich [enttäuscht].|I was quite disappointed by the concert.
überrascht|surprised|Wir waren sehr [überrascht] über die Nachricht.|We were very surprised by the news.
notwendig|necessary|Ist das wirklich [notwendig]?|Is that really necessary?
möglich|possible|Ist es [möglich], den Termin zu verschieben?|Is it possible to postpone the appointment?
ähnlich|similar|Die beiden Schwestern sehen sich sehr [ähnlich].|The two sisters look very similar.
verantwortlich|responsible|Wer ist für dieses Projekt [verantwortlich]?|Who is responsible for this project?
höflich|polite|Der Kellner war sehr [höflich].|The waiter was very polite.
fleißig|hard-working, diligent|Sie ist eine sehr [fleißige] Studentin.|She is a very hard-working student.
schmutzig|dirty|Deine Hose ist ganz [schmutzig].|Your trousers are all dirty.
gemütlich|cosy|Das Café ist klein und [gemütlich].|The café is small and cosy.
erfolgreich|successful|Das Projekt war sehr [erfolgreich].|The project was very successful.
eilig|urgent, hurried|Tut mir leid, ich habe es [eilig].|Sorry, I'm in a hurry.
wichtig|important|Es ist mir [wichtig], dass du pünktlich bist.|It's important to me that you are on time.
`,
adv: `
trotzdem|nevertheless, anyway|Es regnet, aber wir gehen [trotzdem] spazieren.|It's raining, but we're going for a walk anyway.
deshalb|therefore, that's why|Ich bin müde, [deshalb] gehe ich früh ins Bett.|I'm tired, that's why I'm going to bed early.
außerdem|besides, furthermore|Die Wohnung ist groß, [außerdem] ist sie günstig.|The flat is big; besides, it's cheap.
sofort|immediately|Komm bitte [sofort] her!|Please come here immediately!
inzwischen|meanwhile, by now|[Inzwischen] wohne ich in Hamburg.|By now I live in Hamburg.
manchmal|sometimes|[Manchmal] fahre ich mit dem Fahrrad zur Arbeit.|Sometimes I cycle to work.
ziemlich|quite, rather|Der Test war [ziemlich] schwer.|The test was quite hard.
leider|unfortunately|[Leider] kann ich morgen nicht kommen.|Unfortunately I can't come tomorrow.
damals|back then|[Damals] gab es noch keine Handys.|Back then there were no mobile phones.
unterwegs|on the way, out and about|Ich bin gerade [unterwegs] nach Hause.|I'm on my way home right now.
eigentlich|actually|[Eigentlich] wollte ich heute zu Hause bleiben.|Actually I wanted to stay at home today.
wahrscheinlich|probably|Morgen wird es [wahrscheinlich] regnen.|It will probably rain tomorrow.
sowieso|anyway|Ich muss [sowieso] noch in die Stadt.|I have to go into town anyway.
bisher|so far, until now|[Bisher] läuft alles gut.|So far everything is going well.
endlich|finally, at last|[Endlich] ist das Wochenende da!|Finally the weekend is here!
überall|everywhere|Ich habe [überall] nach meinem Schlüssel gesucht.|I looked everywhere for my key.
`
},
B2: {
n: `
Voraussetzung|f|Voraussetzungen|prerequisite, requirement|Gute Deutschkenntnisse sind eine [Voraussetzung] für die Stelle.|Good German is a requirement for the job.
Herausforderung|f|Herausforderungen|challenge|Der Umzug ins Ausland war eine große [Herausforderung].|Moving abroad was a big challenge.
Auswirkung|f|Auswirkungen|effect, impact|Der Klimawandel hat [Auswirkungen] auf die Landwirtschaft.|Climate change has effects on agriculture.
Maßnahme|f|Maßnahmen|measure (action)|Die Regierung hat neue [Maßnahmen] beschlossen.|The government has decided on new measures.
Ursache|f|Ursachen|cause|Die [Ursache] des Unfalls ist noch unklar.|The cause of the accident is still unclear.
Zusammenhang|m|Zusammenhänge|connection, context|In diesem [Zusammenhang] möchte ich noch etwas erwähnen.|In this context I'd like to mention something else.
Verantwortung|f|Verantwortungen|responsibility|Eltern tragen die [Verantwortung] für ihre Kinder.|Parents bear responsibility for their children.
Einfluss|m|Einflüsse|influence|Soziale Medien haben großen [Einfluss] auf Jugendliche.|Social media has a big influence on young people.
Ergebnis|n|Ergebnisse|result|Das [Ergebnis] der Studie ist überraschend.|The result of the study is surprising.
Entwicklung|f|Entwicklungen|development|Die [Entwicklung] der Technik geht sehr schnell.|Technology is developing very fast.
Bedingung|f|Bedingungen|condition|Unter dieser [Bedingung] bin ich einverstanden.|On this condition I agree.
Gewohnheit|f|Gewohnheiten|habit|Rauchen ist eine schlechte [Gewohnheit].|Smoking is a bad habit.
Vorurteil|n|Vorurteile|prejudice|Wir sollten unsere [Vorurteile] überwinden.|We should overcome our prejudices.
Zustand|m|Zustände|condition, state|Das Haus ist in einem schlechten [Zustand].|The house is in poor condition.
Vorgang|m|Vorgänge|process, procedure|Der ganze [Vorgang] dauert etwa zwei Wochen.|The whole process takes about two weeks.
Unternehmen|n|Unternehmen|company, enterprise|Das [Unternehmen] beschäftigt 500 Mitarbeiter.|The company employs 500 people.
Arbeitgeber|m|Arbeitgeber|employer|Mein [Arbeitgeber] bezahlt die Fortbildung.|My employer pays for the further training.
Kündigung|f|Kündigungen|dismissal; notice|Er hat gestern seine [Kündigung] bekommen.|He got his notice yesterday.
Steuer|f|Steuern|tax|Die [Steuern] in Deutschland sind relativ hoch.|Taxes in Germany are relatively high.
Gesetz|n|Gesetze|law|Das neue [Gesetz] tritt im Januar in Kraft.|The new law comes into force in January.
Regierung|f|Regierungen|government|Die [Regierung] plant eine Reform des Rentensystems.|The government is planning a pension reform.
Wahl|f|Wahlen|election; choice|Die nächste [Wahl] findet im Herbst statt.|The next election takes place in autumn.
Forschung|f|Forschungen|research|Die [Forschung] auf diesem Gebiet ist noch jung.|Research in this field is still young.
Umfrage|f|Umfragen|survey, poll|Laut einer [Umfrage] sind die meisten Menschen zufrieden.|According to a survey, most people are satisfied.
Anteil|m|Anteile|share, proportion|Der [Anteil] der Frauen in Führungspositionen steigt.|The proportion of women in leadership positions is rising.
Rückgang|m|Rückgänge|decline, decrease|Experten erwarten einen [Rückgang] der Arbeitslosigkeit.|Experts expect a decline in unemployment.
Anstieg|m|Anstiege|rise, increase|Der [Anstieg] der Preise belastet viele Familien.|The rise in prices is a burden on many families.
Wettbewerb|m|Wettbewerbe|competition|Der [Wettbewerb] auf dem Markt ist hart.|Competition on the market is tough.
Nachfrage|f|Nachfragen|demand|Die [Nachfrage] nach Elektroautos wächst.|Demand for electric cars is growing.
Lebensqualität|f|-|quality of life|Die [Lebensqualität] in kleinen Städten ist oft hoch.|Quality of life in small towns is often high.
Gleichberechtigung|f|-|equal rights, equality|Sie kämpft für die [Gleichberechtigung] von Mann und Frau.|She fights for equal rights for men and women.
Vielfalt|f|-|diversity, variety|Die kulturelle [Vielfalt] der Stadt ist beeindruckend.|The cultural diversity of the city is impressive.
Bedürfnis|n|Bedürfnisse|need|Jedes Kind hat andere [Bedürfnisse].|Every child has different needs.
Absicht|f|Absichten|intention|Entschuldigung, das war keine [Absicht]!|Sorry, that wasn't intentional!
Vorschlag|m|Vorschläge|suggestion, proposal|Hast du einen besseren [Vorschlag]?|Do you have a better suggestion?
Kompromiss|m|Kompromisse|compromise|Nach langer Diskussion haben wir einen [Kompromiss] gefunden.|After a long discussion we found a compromise.
Zweifel|m|Zweifel|doubt|Ich habe [Zweifel] an seiner Geschichte.|I have doubts about his story.
Aufwand|m|-|effort, expense|Der [Aufwand] hat sich gelohnt.|The effort was worth it.
Rücksicht|f|-|consideration|Nimm bitte [Rücksicht] auf die Nachbarn.|Please be considerate of the neighbours.
Beitrag|m|Beiträge|contribution; fee; post|Jeder kann einen [Beitrag] zum Umweltschutz leisten.|Everyone can contribute to protecting the environment.
Gegenteil|n|Gegenteile|opposite|Im [Gegenteil], ich finde die Idee super!|On the contrary, I think the idea is great!
Eindruck|m|Eindrücke|impression|Er hat einen guten [Eindruck] auf mich gemacht.|He made a good impression on me.
Hinweis|m|Hinweise|hint, notice, tip|Vielen Dank für den [Hinweis].|Thanks a lot for the tip.
Aufenthalt|m|Aufenthalte|stay|Wir wünschen Ihnen einen angenehmen [Aufenthalt].|We wish you a pleasant stay.
Leistung|f|Leistungen|performance, achievement|Ihre [Leistungen] in der Schule sind sehr gut.|Her achievements at school are very good.
`,
v: `
sich auseinandersetzen|to deal with, grapple with|Wir müssen uns mit diesem Thema [auseinandersetzen].|We have to deal with this topic.
beeinflussen|to influence|Werbung [beeinflusst] unser Kaufverhalten.|Advertising influences our buying behaviour.
berücksichtigen|to take into account|Man sollte auch die Kosten [berücksichtigen].|You should also take the costs into account.
beitragen|to contribute|Jeder kann zum Klimaschutz [beitragen].|Everyone can contribute to climate protection.
bewältigen|to cope with, to manage|Sie hat die schwierige Situation gut [bewältigt].|She coped well with the difficult situation.
darstellen|to depict, represent|Die Grafik soll die Entwicklung der Preise [darstellen].|The chart is meant to show the development of prices.
entsprechen|to correspond to, meet|Das Ergebnis [entspricht] nicht unseren Erwartungen.|The result doesn't meet our expectations.
ermöglichen|to make possible|Das Stipendium hat mir das Studium [ermöglicht].|The scholarship made my studies possible.
erwähnen|to mention|Er hat das Problem gar nicht [erwähnt].|He didn't mention the problem at all.
fördern|to promote, support|Die Stadt [fördert] junge Künstler.|The city supports young artists.
gewährleisten|to guarantee, ensure|Die Sicherheit der Gäste muss [gewährleistet] werden.|The safety of guests must be ensured.
herstellen|to produce, manufacture|In dieser Fabrik werden Autoteile [hergestellt].|Car parts are manufactured in this factory.
nachweisen|to prove, provide evidence|Sie müssen Ihre Sprachkenntnisse [nachweisen].|You have to provide proof of your language skills.
sich beziehen|to refer to|Ich [beziehe] mich auf Ihre E-Mail vom 3. Mai.|I am referring to your e-mail of 3 May.
sich durchsetzen|to prevail, assert oneself|Am Ende hat sich die bessere Idee [durchgesetzt].|In the end the better idea prevailed.
sich einsetzen|to stand up for, campaign for|Er hat sich immer für die Rechte der Arbeiter [eingesetzt].|He always stood up for workers' rights.
überwinden|to overcome|Er hat seine Angst vor dem Fliegen [überwunden].|He has overcome his fear of flying.
unterstützen|to support|Meine Familie hat mich immer [unterstützt].|My family has always supported me.
verursachen|to cause|Der Sturm hat große Schäden [verursacht].|The storm caused great damage.
verzichten|to do without, give up|Ich kann auf Kaffee nicht [verzichten].|I can't do without coffee.
vorkommen|to occur, happen|So etwas darf nicht wieder [vorkommen].|Something like that must not happen again.
zunehmen|to increase; gain weight|Die Zahl der Touristen hat stark [zugenommen].|The number of tourists has risen sharply.
abnehmen|to decrease; lose weight|Ich möchte bis zum Sommer fünf Kilo [abnehmen].|I want to lose five kilos by summer.
ablehnen|to reject, decline|Der Antrag wurde leider [abgelehnt].|The application was unfortunately rejected.
auffallen|to strike, be noticeable|Mir ist [aufgefallen], dass du müde aussiehst.|I noticed that you look tired.
beantragen|to apply for|Ich muss ein Visum [beantragen].|I have to apply for a visa.
sich verlassen|to rely on|Auf ihn kann man sich immer [verlassen].|You can always rely on him.
befürchten|to fear|Ich [befürchte], dass wir zu spät kommen.|I fear we'll be late.
erfordern|to require|Diese Arbeit [erfordert] viel Geduld.|This work requires a lot of patience.
vermuten|to suspect, assume|Die Polizei [vermutet] einen Einbruch.|The police suspect a burglary.
widersprechen|to contradict|Da muss ich Ihnen leider [widersprechen].|I'm afraid I have to contradict you there.
`,
adj: `
nachhaltig|sustainable, lasting|Wir brauchen eine [nachhaltige] Energiepolitik.|We need a sustainable energy policy.
umfangreich|extensive|Das Buch ist sehr [umfangreich].|The book is very extensive.
vielfältig|diverse, varied|Das kulturelle Angebot ist sehr [vielfältig].|The cultural offering is very diverse.
selbstverständlich|self-evident, of course|Das ist doch [selbstverständlich]!|That goes without saying!
wesentlich|essential, considerable|Das ist ein [wesentlicher] Unterschied.|That is an essential difference.
erheblich|considerable, significant|Die Kosten sind [erheblich] gestiegen.|The costs have risen considerably.
zuständig|responsible, in charge|Wer ist für die Anmeldung [zuständig]?|Who is in charge of registration?
vorsichtig|careful|Sei [vorsichtig], die Straße ist glatt!|Be careful, the road is slippery!
gleichzeitig|simultaneous(ly)|Ich kann nicht zwei Dinge [gleichzeitig] machen.|I can't do two things at the same time.
offensichtlich|obvious(ly)|Es ist [offensichtlich], dass er lügt.|It is obvious that he is lying.
umstritten|controversial|Das neue Gesetz ist sehr [umstritten].|The new law is very controversial.
vorläufig|provisional, temporary|Das ist nur eine [vorläufige] Lösung.|That's only a temporary solution.
anspruchsvoll|demanding, sophisticated|Der Job ist [anspruchsvoll], aber interessant.|The job is demanding but interesting.
gründlich|thorough|Lies den Vertrag [gründlich] durch.|Read through the contract thoroughly.
sinnvoll|sensible, meaningful|Es ist [sinnvoll], früh anzufangen.|It makes sense to start early.
überflüssig|superfluous, unnecessary|Diese Diskussion ist völlig [überflüssig].|This discussion is completely unnecessary.
ausreichend|sufficient|Wir haben nicht [ausreichend] Zeit.|We don't have enough time.
bewusst|conscious, aware|Mir ist das Risiko durchaus [bewusst].|I am fully aware of the risk.
abhängig|dependent|Der Erfolg ist [abhängig] vom Wetter.|Success depends on the weather.
eindeutig|clear, unambiguous|Die Antwort ist [eindeutig].|The answer is clear.
fähig|capable|Sie ist zu allem [fähig].|She is capable of anything.
zahlreich|numerous|[Zahlreiche] Besucher kamen zur Eröffnung.|Numerous visitors came to the opening.
geeignet|suitable|Der Film ist nicht für Kinder [geeignet].|The film is not suitable for children.
verständlich|understandable|Seine Reaktion ist durchaus [verständlich].|His reaction is quite understandable.
`,
adv: `
allerdings|however, though|Das Essen war gut, [allerdings] etwas teuer.|The food was good, though a bit expensive.
dennoch|nevertheless|Es war kalt, [dennoch] gingen wir schwimmen.|It was cold; nevertheless we went swimming.
folglich|consequently|Er hat nicht gelernt, [folglich] ist er durchgefallen.|He didn't study; consequently he failed.
ohnehin|anyway, in any case|Ich wollte [ohnehin] gerade gehen.|I was about to leave anyway.
keineswegs|by no means|Das ist [keineswegs] selbstverständlich.|That is by no means a matter of course.
zumindest|at least|Du könntest [zumindest] anrufen.|You could at least call.
nämlich|namely; you see|Ich kann nicht kommen, ich bin [nämlich] krank.|I can't come — I'm ill, you see.
zunächst|first, initially|[Zunächst] möchte ich mich kurz vorstellen.|First I'd like to introduce myself briefly.
schließlich|finally; after all|[Schließlich] haben wir uns doch geeinigt.|In the end we did reach an agreement.
ebenfalls|likewise, also|Ich wünsche Ihnen [ebenfalls] ein schönes Wochenende.|I wish you a nice weekend too.
vermutlich|presumably|Er hat den Zug [vermutlich] verpasst.|He presumably missed the train.
tatsächlich|actually, really|Hat er das [tatsächlich] gesagt?|Did he actually say that?
stattdessen|instead|Ich trinke keinen Kaffee, [stattdessen] trinke ich Tee.|I don't drink coffee; I drink tea instead.
mittlerweile|meanwhile, by now|[Mittlerweile] spreche ich fast fließend.|By now I speak almost fluently.
überhaupt|at all|Das interessiert mich [überhaupt] nicht.|That doesn't interest me at all.
`
},
C1: {
n: `
Beeinträchtigung|f|Beeinträchtigungen|impairment|Der Lärm stellt eine erhebliche [Beeinträchtigung] dar.|The noise is a considerable impairment.
Gegebenheit|f|Gegebenheiten|circumstance, given condition|Man muss sich den örtlichen [Gegebenheiten] anpassen.|You have to adapt to local conditions.
Erkenntnis|f|Erkenntnisse|insight, finding|Die neuen [Erkenntnisse] der Forschung sind bahnbrechend.|The new research findings are groundbreaking.
Bestandteil|m|Bestandteile|component, part|Sport ist ein fester [Bestandteil] meines Alltags.|Sport is a fixed part of my everyday life.
Grundlage|f|Grundlagen|basis, foundation|Vertrauen ist die [Grundlage] jeder Beziehung.|Trust is the foundation of every relationship.
Ansatz|m|Ansätze|approach|Das ist ein vielversprechender [Ansatz].|That is a promising approach.
Abwägung|f|Abwägungen|weighing up|Nach sorgfältiger [Abwägung] haben wir uns dagegen entschieden.|After careful consideration we decided against it.
Auseinandersetzung|f|Auseinandersetzungen|dispute; engagement with|Es kam zu einer heftigen [Auseinandersetzung].|There was a fierce argument.
Bewältigung|f|-|coping with, overcoming|Die [Bewältigung] der Krise erfordert Geduld.|Overcoming the crisis requires patience.
Gewissheit|f|Gewissheiten|certainty|Ich möchte [Gewissheit] haben, bevor ich entscheide.|I want certainty before I decide.
Rahmenbedingung|f|Rahmenbedingungen|general condition, framework|Die politischen [Rahmenbedingungen] haben sich verändert.|The political framework has changed.
Tragweite|f|-|scope, implications|Die [Tragweite] dieser Entscheidung ist enorm.|The implications of this decision are enormous.
Stellenwert|m|-|status, importance|Bildung hat in unserer Gesellschaft einen hohen [Stellenwert].|Education has high status in our society.
Spannungsfeld|n|Spannungsfelder|area of tension|Das Projekt bewegt sich im [Spannungsfeld] zwischen Kunst und Kommerz.|The project sits in the tension between art and commerce.
Vorgehensweise|f|Vorgehensweisen|procedure, approach|Die [Vorgehensweise] der Behörde wurde scharf kritisiert.|The authority's approach was sharply criticised.
Nachhaltigkeit|f|-|sustainability|[Nachhaltigkeit] spielt eine immer größere Rolle.|Sustainability plays an ever greater role.
Wahrnehmung|f|Wahrnehmungen|perception|Die [Wahrnehmung] der Realität ist subjektiv.|The perception of reality is subjective.
Bereitschaft|f|-|willingness, readiness|Die [Bereitschaft] zur Zusammenarbeit ist groß.|The willingness to cooperate is high.
Einschränkung|f|Einschränkungen|restriction, limitation|Ich stimme Ihnen ohne [Einschränkung] zu.|I agree with you without reservation.
Anliegen|n|Anliegen|concern, request|Was ist Ihr [Anliegen]?|What is your concern?
Gegensatz|m|Gegensätze|contrast, opposite|Im [Gegensatz] zu seinem Bruder ist er sehr ruhig.|In contrast to his brother he is very quiet.
Widerspruch|m|Widersprüche|contradiction; objection|Seine Aussagen stehen im [Widerspruch] zueinander.|His statements contradict each other.
Befürworter|m|Befürworter|supporter, advocate|Die [Befürworter] des Gesetzes argumentieren mit der Sicherheit.|Supporters of the law argue on grounds of safety.
Kritiker|m|Kritiker|critic|[Kritiker] bemängeln die hohen Kosten.|Critics complain about the high costs.
Aufschwung|m|Aufschwünge|upswing, boom|Die Wirtschaft erlebt einen kräftigen [Aufschwung].|The economy is experiencing a strong upswing.
Verhältnis|n|Verhältnisse|relationship; ratio|Das [Verhältnis] zwischen Preis und Leistung stimmt.|The price-performance ratio is right.
Errungenschaft|f|Errungenschaften|achievement|Die Demokratie ist eine wichtige [Errungenschaft].|Democracy is an important achievement.
Folge|f|Folgen|consequence|Die [Folgen] des Krieges sind noch heute spürbar.|The consequences of the war can still be felt today.
Vorbehalt|m|Vorbehalte|reservation|Ich habe gewisse [Vorbehalte] gegen diesen Plan.|I have certain reservations about this plan.
Anforderung|f|Anforderungen|requirement, demand|Die [Anforderungen] im Beruf steigen ständig.|The demands at work keep increasing.
Angelegenheit|f|Angelegenheiten|matter, affair|Das ist eine private [Angelegenheit].|That is a private matter.
Mangel|m|Mängel|lack; defect|Es herrscht ein [Mangel] an Fachkräften.|There is a shortage of skilled workers.
Überlegung|f|Überlegungen|consideration, thought|Nach reiflicher [Überlegung] nehme ich das Angebot an.|After careful thought I accept the offer.
Verpflichtung|f|Verpflichtungen|obligation, commitment|Ich habe leider familiäre [Verpflichtungen].|Unfortunately I have family commitments.
Zugang|m|Zugänge|access|Nicht alle Menschen haben [Zugang] zu Bildung.|Not everyone has access to education.
Fortschritt|m|Fortschritte|progress|Du machst große [Fortschritte]!|You are making great progress!
Wohlstand|m|-|prosperity, wealth|Der [Wohlstand] ist ungleich verteilt.|Wealth is unequally distributed.
Ausmaß|n|Ausmaße|extent, scale|Das [Ausmaß] der Zerstörung war erschreckend.|The extent of the destruction was shocking.
Schwerpunkt|m|Schwerpunkte|focus, main emphasis|Der [Schwerpunkt] des Studiums liegt auf Wirtschaft.|The focus of the degree is on economics.
Gesichtspunkt|m|Gesichtspunkte|aspect, point of view|Unter diesem [Gesichtspunkt] hast du recht.|From this point of view you are right.
`,
v: `
beeinträchtigen|to impair, affect|Der Lärm [beeinträchtigt] die Konzentration.|The noise impairs concentration.
hervorheben|to emphasise, highlight|Ich möchte besonders seine Zuverlässigkeit [hervorheben].|I would particularly like to highlight his reliability.
erörtern|to discuss (in depth)|In diesem Aufsatz werde ich die Vor- und Nachteile [erörtern].|In this essay I will discuss the pros and cons.
veranschaulichen|to illustrate|Das Beispiel [veranschaulicht] das Problem sehr gut.|The example illustrates the problem very well.
bemängeln|to criticise, find fault with|Viele Kunden [bemängeln] den schlechten Service.|Many customers complain about the poor service.
befürworten|to advocate, endorse|Ich [befürworte] diesen Vorschlag voll und ganz.|I fully endorse this proposal.
sich auswirken|to have an effect|Schlafmangel kann sich negativ auf die Gesundheit [auswirken].|Lack of sleep can have a negative effect on health.
sich abzeichnen|to emerge, become apparent|Eine Lösung hat sich bereits [abgezeichnet].|A solution has already emerged.
ausschließen|to rule out, exclude|Ein technischer Fehler ist nicht [auszuschließen].|A technical fault cannot be ruled out.
abwägen|to weigh up|Man muss die Risiken sorgfältig [abwägen].|One has to weigh up the risks carefully.
anstreben|to strive for, aim at|Das Unternehmen will die Marktführung [anstreben].|The company wants to aim for market leadership.
beanspruchen|to claim; take up|Das Projekt wird viel Zeit [beanspruchen].|The project will take up a lot of time.
bewirken|to bring about|Seine Rede hat viel [bewirkt].|His speech achieved a lot.
erfassen|to grasp; record|Er hat die Situation sofort [erfasst].|He grasped the situation immediately.
gestalten|to shape, design|Wir wollen die Zukunft aktiv [gestalten].|We want to actively shape the future.
verdeutlichen|to make clear|Diese Zahlen [verdeutlichen] den Trend.|These figures make the trend clear.
vernachlässigen|to neglect|Er hat seine Freunde lange [vernachlässigt].|He neglected his friends for a long time.
verfügen|to have at one's disposal|Das Hotel [verfügt] über 200 Zimmer.|The hotel has 200 rooms.
zurückführen|to attribute to, trace back|Der Erfolg ist auf harte Arbeit [zurückzuführen].|The success can be attributed to hard work.
umsetzen|to implement|Die Pläne wurden erfolgreich [umgesetzt].|The plans were successfully implemented.
einräumen|to concede, admit|Er musste seinen Fehler [einräumen].|He had to admit his mistake.
sich herausstellen|to turn out|Es hat sich [herausgestellt], dass er recht hatte.|It turned out that he was right.
unterliegen|to be subject to|Diese Daten [unterliegen] dem Datenschutz.|This data is subject to data protection.
beimessen|to attach (importance)|Man sollte dem nicht zu viel Bedeutung [beimessen].|You shouldn't attach too much importance to that.
gedeihen|to thrive|Die Pflanzen [gedeihen] in diesem Klima prächtig.|The plants thrive in this climate.
bestreiten|to deny, dispute|Der Angeklagte [bestreitet] die Tat.|The defendant denies the crime.
anprangern|to denounce|Journalisten haben die Missstände [angeprangert].|Journalists denounced the abuses.
sich bewähren|to prove itself|Die Methode hat sich in der Praxis [bewährt].|The method has proven itself in practice.
untermauern|to back up, underpin|Er konnte seine These mit Daten [untermauern].|He was able to back up his thesis with data.
`,
adj: `
ausschlaggebend|decisive|Der Preis war [ausschlaggebend] für meine Entscheidung.|The price was decisive for my decision.
fragwürdig|questionable, dubious|Diese Methode ist ethisch [fragwürdig].|This method is ethically questionable.
nachvollziehbar|comprehensible, understandable|Ihre Argumentation ist gut [nachvollziehbar].|Your argument is easy to follow.
unumgänglich|unavoidable|Eine Reform ist [unumgänglich].|A reform is unavoidable.
zwangsläufig|inevitable, necessarily|Das führt [zwangsläufig] zu Problemen.|That inevitably leads to problems.
gravierend|serious, grave|Es gab [gravierende] Fehler bei der Planung.|There were serious mistakes in the planning.
maßgeblich|decisive, significant|Sie war [maßgeblich] am Erfolg beteiligt.|She played a decisive part in the success.
ambivalent|ambivalent|Meine Gefühle sind eher [ambivalent].|My feelings are rather ambivalent.
voreingenommen|biased, prejudiced|Ein Richter darf nicht [voreingenommen] sein.|A judge must not be biased.
beträchtlich|considerable|Der Schaden ist [beträchtlich].|The damage is considerable.
vielversprechend|promising|Die ersten Ergebnisse sind [vielversprechend].|The first results are promising.
zurückhaltend|reserved, restrained|Er ist eher [zurückhaltend].|He is rather reserved.
eigenständig|independent(ly)|Die Studierenden sollen [eigenständig] arbeiten.|The students should work independently.
sachlich|objective, factual|Bleib bitte [sachlich]!|Please stay objective!
ausgewogen|balanced|Eine [ausgewogene] Ernährung ist wichtig.|A balanced diet is important.
anschaulich|vivid, clear|Der Lehrer erklärt sehr [anschaulich].|The teacher explains very vividly.
verbindlich|binding; courteous|Die Anmeldung ist [verbindlich].|The registration is binding.
erforderlich|required|Für die Einreise ist ein Visum [erforderlich].|A visa is required for entry.
weitreichend|far-reaching|Die Reform hat [weitreichende] Folgen.|The reform has far-reaching consequences.
fundiert|well-founded, sound|Er hat [fundierte] Kenntnisse in Statistik.|He has sound knowledge of statistics.
hinfällig|invalid, obsolete|Damit ist der ursprüngliche Plan [hinfällig].|That makes the original plan obsolete.
zeitgemäß|up to date, contemporary|Diese Regeln sind nicht mehr [zeitgemäß].|These rules are no longer up to date.
`,
adv: `
gleichwohl|nevertheless|Die Lage ist schwierig, [gleichwohl] bleiben wir optimistisch.|The situation is difficult; nevertheless we remain optimistic.
infolgedessen|as a result|Es regnete stark; [infolgedessen] fiel das Konzert aus.|It rained heavily; as a result the concert was cancelled.
schlichtweg|simply, quite simply|Das ist [schlichtweg] falsch.|That is simply wrong.
zweifellos|undoubtedly|Sie ist [zweifellos] die beste Kandidatin.|She is undoubtedly the best candidate.
weitgehend|largely, extensively|Die Arbeiten sind [weitgehend] abgeschlossen.|The work is largely complete.
ausdrücklich|expressly, explicitly|Ich habe [ausdrücklich] darum gebeten.|I explicitly asked for it.
keinesfalls|under no circumstances|Das darf [keinesfalls] passieren.|That must not happen under any circumstances.
mitunter|at times, occasionally|[Mitunter] ist die Kommunikation schwierig.|At times communication is difficult.
vorwiegend|predominantly|Die Gäste waren [vorwiegend] jung.|The guests were predominantly young.
demnach|accordingly, according to that|[Demnach] hätten wir mehr Zeit gebraucht.|According to that, we would have needed more time.
insofern|in that respect|[Insofern] hast du recht.|In that respect you are right.
nichtsdestotrotz|nonetheless|[Nichtsdestotrotz] sollten wir es versuchen.|Nonetheless we should try.
diesbezüglich|in this regard|[Diesbezüglich] habe ich noch eine Frage.|I have another question in this regard.
geradezu|downright, virtually|Das ist [geradezu] lächerlich.|That is downright ridiculous.
`
}
};
