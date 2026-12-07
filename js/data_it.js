// IT & Beruf – German for software teams: projects, deadlines, timesheets, management, architecture, operations.
(function () {
const TOPICS = {
  pm: '📅 Projekte & Deadlines',
  zeit: '⏱️ Zeiterfassung, Urlaub & Organisation',
  scrum: '🔄 Agile, Daily & Meetings',
  mgmt: '👔 Gespräche mit dem Management',
  arch: '🏗️ Softwarearchitektur',
  ops: '🚨 Betrieb, Störungen & Deployment',
  dev: '💻 Entwicklung & Code Review'
};

// topic|n|word|gender|plural|English|example with [target]|English example
// topic|v/adj/adv|word|English|example with [target]|English example
const VOCAB = `
pm|n|Frist|f|Fristen|deadline (formal)|Die [Frist] für die Abgabe endet am Freitag.|The deadline for submission ends on Friday.
pm|n|Deadline|f|Deadlines|deadline|Wir schaffen die [Deadline] nur, wenn wir den Umfang reduzieren.|We'll only meet the deadline if we reduce the scope.
pm|n|Meilenstein|m|Meilensteine|milestone|Der erste [Meilenstein] ist der Prototyp Ende März.|The first milestone is the prototype at the end of March.
pm|n|Anforderung|f|Anforderungen|requirement|Die [Anforderungen] des Kunden haben sich geändert.|The client's requirements have changed.
pm|n|Aufwandsschätzung|f|Aufwandsschätzungen|effort estimate|Kannst du mir bis morgen eine [Aufwandsschätzung] schicken?|Can you send me an effort estimate by tomorrow?
pm|n|Umfang|m|-|scope|Der [Umfang] des Projekts ist zu groß für drei Monate.|The scope of the project is too big for three months.
pm|n|Verzögerung|f|Verzögerungen|delay|Wegen einer [Verzögerung] beim Zulieferer verschiebt sich der Start.|Because of a delay at the supplier, the start is postponed.
pm|n|Abhängigkeit|f|Abhängigkeiten|dependency|Es gibt eine [Abhängigkeit] zum Team Zahlungsverkehr.|There is a dependency on the payments team.
pm|n|Risiko|n|Risiken|risk|Das größte [Risiko] ist die fehlende Testumgebung.|The biggest risk is the missing test environment.
pm|n|Auftraggeber|m|Auftraggeber|client (who commissions the work)|Der [Auftraggeber] möchte jede Woche einen Statusbericht.|The client wants a status report every week.
pm|n|Lastenheft|n|Lastenhefte|requirements specification (by the client)|Im [Lastenheft] steht, dass die App offline funktionieren muss.|The requirements spec says the app must work offline.
pm|n|Pflichtenheft|n|Pflichtenhefte|functional specification (by the contractor)|Das [Pflichtenheft] beschreibt, wie wir die Anforderungen umsetzen.|The functional spec describes how we implement the requirements.
pm|v|priorisieren|to prioritise|Wir müssen die offenen Punkte neu [priorisieren].|We need to reprioritise the open items.
pm|v|verschieben|to postpone, move|Der Go-live wird um zwei Wochen [verschoben].|The go-live is postponed by two weeks.
pm|v|einhalten|to meet, keep (a deadline)|Wir konnten den Termin leider nicht [einhalten].|Unfortunately we couldn't meet the deadline.
pm|v|abschätzen|to estimate|Den Aufwand kann ich noch nicht genau [abschätzen].|I can't estimate the effort exactly yet.
pm|adj|termingerecht|on time, on schedule|Das Projekt wurde [termingerecht] abgeschlossen.|The project was completed on schedule.
pm|adj|machbar|feasible|Ohne zusätzliche Entwickler ist das nicht [machbar].|That's not feasible without additional developers.
zeit|n|Zeiterfassung|f|-|time tracking (system)|Bitte trag deine Stunden bis Freitag in die [Zeiterfassung] ein.|Please enter your hours in the time tracking by Friday.
zeit|n|Stundenzettel|m|Stundenzettel|timesheet|Hast du deinen [Stundenzettel] schon abgegeben?|Have you handed in your timesheet yet?
zeit|n|Überstunde|f|Überstunden|overtime hour|Ich habe diesen Monat zwölf [Überstunden] gemacht.|I've done twelve hours of overtime this month.
zeit|n|Arbeitszeit|f|Arbeitszeiten|working hours|Wir haben flexible [Arbeitszeiten].|We have flexible working hours.
zeit|n|Gleitzeit|f|-|flexitime|Dank [Gleitzeit] kann ich meine Kinder morgens zur Schule bringen.|Thanks to flexitime I can take my kids to school in the morning.
zeit|n|Urlaubsantrag|m|Urlaubsanträge|holiday request|Mein [Urlaubsantrag] wurde schon genehmigt.|My holiday request has already been approved.
zeit|n|Krankmeldung|f|Krankmeldungen|sick note|Ab dem dritten Tag brauchst du eine [Krankmeldung] vom Arzt.|From the third day you need a sick note from the doctor.
zeit|n|Projektnummer|f|Projektnummern|project code|Auf welche [Projektnummer] soll ich die Stunden buchen?|Which project code should I book the hours to?
zeit|n|Vertretung|f|Vertretungen|cover, substitute|Während meines Urlaubs übernimmt Jana meine [Vertretung].|Jana covers for me during my holiday.
zeit|n|Abwesenheit|f|Abwesenheiten|absence|Bitte trag deine [Abwesenheit] in den Teamkalender ein.|Please enter your absence in the team calendar.
zeit|v|buchen|to book (hours)|Ich habe vier Stunden auf das Kundenprojekt [gebucht].|I booked four hours to the client project.
zeit|v|genehmigen|to approve|Die Teamleiterin muss die Stunden noch [genehmigen].|The team lead still has to approve the hours.
zeit|v|abrechnen|to bill, charge|Diese Stunden können wir beim Kunden nicht [abrechnen].|We can't bill these hours to the client.
zeit|v|sich krankmelden|to call in sick|Ich muss mich heute leider [krankmelden].|Unfortunately I have to call in sick today.
zeit|v|eintragen|to enter (into a system)|Ich habe meine Stunden schon [eingetragen].|I've already entered my hours.
zeit|v|abbauen|to reduce (overtime)|Im Dezember möchte ich ein paar Überstunden [abbauen].|In December I'd like to take off some overtime.
zeit|adj|abwesend|absent|Ich bin nächste Woche [abwesend].|I'm away next week.
zeit|adj|erreichbar|reachable, available|Im Homeoffice bin ich über Teams [erreichbar].|When working from home I'm reachable via Teams.
scrum|n|Besprechung|f|Besprechungen|meeting|Die [Besprechung] wurde auf 14 Uhr verlegt.|The meeting was moved to 2 pm.
scrum|n|Tagesordnung|f|Tagesordnungen|agenda|Was steht heute auf der [Tagesordnung]?|What's on the agenda today?
scrum|n|Protokoll|n|Protokolle|minutes|Wer schreibt heute das [Protokoll]?|Who's taking the minutes today?
scrum|n|Sprint|m|Sprints|sprint|Im nächsten [Sprint] kümmern wir uns um die Suchfunktion.|In the next sprint we'll take care of the search function.
scrum|n|Retrospektive|f|Retrospektiven|retrospective|In der [Retrospektive] sprechen wir offen über Probleme.|In the retrospective we talk openly about problems.
scrum|n|Backlog|n|Backlogs|backlog|Das Ticket liegt noch im [Backlog].|The ticket is still in the backlog.
scrum|n|Ticket|n|Tickets|ticket|Ich habe für den Fehler ein [Ticket] angelegt.|I've created a ticket for the bug.
scrum|n|Hindernis|n|Hindernisse|impediment, blocker|Gibt es gerade ein [Hindernis], das euch blockiert?|Is there an impediment blocking you right now?
scrum|n|Abnahme|f|Abnahmen|acceptance, sign-off|Die [Abnahme] durch den Fachbereich ist für Montag geplant.|Sign-off by the business department is planned for Monday.
scrum|n|Fachbereich|m|Fachbereiche|business department|Der [Fachbereich] testet die neue Version.|The business department is testing the new version.
scrum|v|blockieren|to block|Das fehlende Zugriffsrecht [blockiert] mich gerade.|The missing access right is blocking me at the moment.
scrum|v|sich abstimmen|to coordinate, align|Ich muss mich noch mit dem Backend-Team [abstimmen].|I still need to align with the backend team.
scrum|v|anlegen|to create (ticket, account)|Kannst du dafür bitte ein Ticket [anlegen]?|Can you please create a ticket for that?
scrum|v|zuweisen|to assign|Ich habe dir das Ticket [zugewiesen].|I've assigned the ticket to you.
scrum|v|übernehmen|to take over|Ich kann die Aufgabe gern [übernehmen].|I'm happy to take over the task.
mgmt|n|Statusbericht|m|Statusberichte|status report|Den [Statusbericht] schicke ich jeden Freitag an die Geschäftsführung.|I send the status report to management every Friday.
mgmt|n|Geschäftsführung|f|Geschäftsführungen|executive management|Die [Geschäftsführung] hat das Budget freigegeben.|Management has approved the budget.
mgmt|n|Budget|n|Budgets|budget|Das [Budget] für dieses Jahr ist bereits ausgeschöpft.|This year's budget is already used up.
mgmt|n|Eskalation|f|Eskalationen|escalation|Ohne Lösung bis Montag ist eine [Eskalation] unvermeidlich.|Without a solution by Monday an escalation is unavoidable.
mgmt|n|Entscheidungsvorlage|f|Entscheidungsvorlagen|decision paper|Ich bereite eine [Entscheidungsvorlage] mit zwei Optionen vor.|I'm preparing a decision paper with two options.
mgmt|n|Kennzahl|f|Kennzahlen|metric, KPI|Die wichtigste [Kennzahl] ist die Verfügbarkeit des Systems.|The most important metric is system availability.
mgmt|n|Mehraufwand|m|-|additional effort|Der [Mehraufwand] beträgt etwa zehn Personentage.|The additional effort is about ten person-days.
mgmt|n|Personentag|m|Personentage|person-day|Wir rechnen mit vierzig [Personentagen].|We're expecting forty person-days.
mgmt|n|Zuständigkeit|f|Zuständigkeiten|responsibility, remit|Das liegt leider nicht in meiner [Zuständigkeit].|Unfortunately that's not my responsibility.
mgmt|n|Rückmeldung|f|Rückmeldungen|feedback, response|Ich warte noch auf eine [Rückmeldung] vom Kunden.|I'm still waiting for a response from the client.
mgmt|n|Freigabe|f|Freigaben|approval, release|Wir brauchen noch die [Freigabe] vom Datenschutz.|We still need approval from data protection.
mgmt|v|eskalieren|to escalate|Wenn das nicht klappt, müssen wir das Thema [eskalieren].|If that doesn't work, we'll have to escalate the issue.
mgmt|v|freigeben|to approve, release|Der Chef hat das Budget [freigegeben].|The boss has approved the budget.
mgmt|v|rechtfertigen|to justify|Wie können wir die Mehrkosten [rechtfertigen]?|How can we justify the extra costs?
mgmt|v|berichten|to report|Ich [berichte] direkt an den CTO.|I report directly to the CTO.
mgmt|v|zusagen|to commit, promise|Das kann ich Ihnen bis Freitag [zusagen].|I can commit to that by Friday.
arch|n|Schnittstelle|f|Schnittstellen|interface, API|Die [Schnittstelle] zum ERP-System ist noch nicht dokumentiert.|The interface to the ERP system isn't documented yet.
arch|n|Architektur|f|Architekturen|architecture|Wir stellen die [Architektur] auf Microservices um.|We're switching the architecture to microservices.
arch|n|Datenbank|f|Datenbanken|database|Jeder Service hat seine eigene [Datenbank].|Every service has its own database.
arch|n|Skalierbarkeit|f|-|scalability|Die [Skalierbarkeit] war bei der Entscheidung ausschlaggebend.|Scalability was decisive for the decision.
arch|n|Ausfallsicherheit|f|-|fault tolerance, resilience|Für die [Ausfallsicherheit] betreiben wir zwei Rechenzentren.|For resilience we run two data centres.
arch|n|Engpass|m|Engpässe|bottleneck|Die Datenbank ist im Moment der größte [Engpass].|The database is currently the biggest bottleneck.
arch|n|Komponente|f|Komponenten|component|Diese [Komponente] ist für die Authentifizierung zuständig.|This component is responsible for authentication.
arch|n|Anbindung|f|Anbindungen|integration, connection|Die [Anbindung] an das Altsystem ist aufwendig.|The integration with the legacy system is complex.
arch|n|Altsystem|n|Altsysteme|legacy system|Das [Altsystem] soll bis Ende des Jahres abgelöst werden.|The legacy system is to be replaced by the end of the year.
arch|n|Entwurf|m|Entwürfe|design, draft|Ich schicke dir morgen einen ersten [Entwurf] der Architektur.|I'll send you a first draft of the architecture tomorrow.
arch|n|Lastverteiler|m|Lastverteiler|load balancer|Der [Lastverteiler] verteilt die Anfragen auf drei Server.|The load balancer distributes requests across three servers.
arch|n|Zwischenspeicher|m|Zwischenspeicher|cache|Wir legen die Ergebnisse in einem [Zwischenspeicher] ab.|We store the results in a cache.
arch|v|entkoppeln|to decouple|Wir wollen die Services stärker [entkoppeln].|We want to decouple the services more.
arch|v|ablösen|to replace (a system)|Das neue System soll das alte [ablösen].|The new system is to replace the old one.
arch|v|skalieren|to scale|Der Dienst muss bei Lastspitzen automatisch [skalieren].|The service must scale automatically during load peaks.
arch|v|auslagern|to move out, outsource|Wir haben die Bildverarbeitung in einen eigenen Service [ausgelagert].|We moved image processing into a separate service.
arch|adj|aufwendig|costly, complex, elaborate|Die Migration ist sehr [aufwendig].|The migration is very complex.
arch|adj|wartbar|maintainable|Der Code muss langfristig [wartbar] bleiben.|The code must remain maintainable in the long term.
ops|n|Störung|f|Störungen|outage, disruption|Seit 9 Uhr gibt es eine [Störung] im Bezahlsystem.|There's been an outage in the payment system since 9.
ops|n|Ausfall|m|Ausfälle|failure, downtime|Der [Ausfall] dauerte etwa 40 Minuten.|The downtime lasted about 40 minutes.
ops|n|Rufbereitschaft|f|-|on-call duty|Diese Woche habe ich [Rufbereitschaft].|I'm on call this week.
ops|n|Fehlermeldung|f|Fehlermeldungen|error message|Kannst du mir die genaue [Fehlermeldung] schicken?|Can you send me the exact error message?
ops|n|Logdatei|f|Logdateien|log file|In der [Logdatei] sieht man viele Timeouts.|You can see a lot of timeouts in the log file.
ops|n|Auslieferung|f|Auslieferungen|deployment, delivery|Die [Auslieferung] der neuen Version ist für heute Abend geplant.|The rollout of the new version is planned for tonight.
ops|n|Wartungsfenster|n|Wartungsfenster|maintenance window|Das Update spielen wir im [Wartungsfenster] am Sonntag ein.|We'll install the update in the maintenance window on Sunday.
ops|n|Ursachenanalyse|f|Ursachenanalysen|root cause analysis|Nach dem Vorfall machen wir eine gründliche [Ursachenanalyse].|After the incident we'll do a thorough root cause analysis.
ops|n|Vorfall|m|Vorfälle|incident|Der [Vorfall] wurde um 10:15 Uhr gemeldet.|The incident was reported at 10:15.
ops|n|Sicherung|f|Sicherungen|backup|Die letzte [Sicherung] ist von heute Nacht.|The last backup is from last night.
ops|n|Verfügbarkeit|f|-|availability|Wir garantieren eine [Verfügbarkeit] von 99,9 Prozent.|We guarantee an availability of 99.9 percent.
ops|n|Rechenzentrum|n|Rechenzentren|data centre|Die Server stehen in einem [Rechenzentrum] in Frankfurt.|The servers are in a data centre in Frankfurt.
ops|v|zurückrollen|to roll back|Wir müssen das Update sofort [zurückrollen].|We have to roll back the update immediately.
ops|v|einspielen|to install, deploy (a patch)|Heute Nacht wird ein Sicherheitsupdate [eingespielt].|A security update will be installed tonight.
ops|v|beheben|to fix, resolve|Der Fehler wurde inzwischen [behoben].|The bug has since been fixed.
ops|v|überwachen|to monitor|Wir [überwachen] die Server rund um die Uhr.|We monitor the servers around the clock.
ops|v|ausfallen|to fail, go down|Gestern ist der Mailserver zwei Stunden [ausgefallen].|Yesterday the mail server was down for two hours.
dev|n|Quellcode|m|-|source code|Der [Quellcode] liegt in unserem Git-Repository.|The source code is in our Git repository.
dev|n|Fehler|m|Fehler|bug, error|Ich habe den [Fehler] lokal reproduziert.|I reproduced the bug locally.
dev|n|Anpassung|f|Anpassungen|change, adjustment|Nach dem Review sind noch kleine [Anpassungen] nötig.|A few small changes are still needed after the review.
dev|n|Entwicklungsumgebung|f|Entwicklungsumgebungen|development environment|Die [Entwicklungsumgebung] lässt sich mit einem Befehl starten.|The development environment can be started with one command.
dev|n|Testumgebung|f|Testumgebungen|test environment|Die neue Version läuft schon auf der [Testumgebung].|The new version is already running on the test environment.
dev|n|Testabdeckung|f|-|test coverage|Die [Testabdeckung] liegt bei 80 Prozent.|Test coverage is at 80 percent.
dev|n|Branch|m|Branches|branch|Ich habe einen neuen [Branch] für das Feature erstellt.|I've created a new branch for the feature.
dev|n|Anwendung|f|Anwendungen|application|Die [Anwendung] läuft in einem Docker-Container.|The application runs in a Docker container.
dev|n|Benutzeroberfläche|f|Benutzeroberflächen|user interface|Die [Benutzeroberfläche] wird komplett überarbeitet.|The user interface is being completely redesigned.
dev|n|Abwärtskompatibilität|f|-|backward compatibility|Wir müssen die [Abwärtskompatibilität] der API sicherstellen.|We must ensure the API's backward compatibility.
dev|v|reproduzieren|to reproduce|Ich kann den Fehler leider nicht [reproduzieren].|Unfortunately I can't reproduce the bug.
dev|v|überarbeiten|to rework, revise|Ich habe den Code nach deinem Feedback [überarbeitet].|I've reworked the code after your feedback.
dev|v|mergen|to merge|Sobald die Tests grün sind, kann ich den Pull Request [mergen].|As soon as the tests are green I can merge the pull request.
dev|v|absichern|to safeguard, cover|Wir sollten die Änderung mit Tests [absichern].|We should cover the change with tests.
dev|v|bereitstellen|to provide, deploy|Die neue Version wird morgen [bereitgestellt].|The new version will be deployed tomorrow.
dev|adj|fehlerhaft|faulty, incorrect|Die Eingabe war [fehlerhaft].|The input was invalid.
dev|adj|veraltet|outdated|Die Dokumentation ist leider [veraltet].|Unfortunately the documentation is outdated.
`;

// Useful phrases (Redemittel): topic|German|English
const PHRASES = `
pm|Wir liegen im Zeitplan.|We're on schedule.
pm|Wir hängen etwa eine Woche hinter dem Zeitplan.|We're about a week behind schedule.
pm|Die Deadline ist so nicht mehr zu halten.|The deadline can no longer be met like this.
pm|Können wir den Umfang reduzieren, um den Termin zu halten?|Can we reduce the scope to keep the date?
pm|Ich sehe hier ein Risiko für den Go-live.|I see a risk for the go-live here.
pm|Bis wann brauchen Sie das Ergebnis?|By when do you need the result?
pm|Das ist ohne zusätzliche Ressourcen nicht machbar.|That's not feasible without additional resources.
pm|Wir haben den Meilenstein planmäßig erreicht.|We reached the milestone as planned.
zeit|Auf welches Projekt soll ich diese Stunden buchen?|Which project should I book these hours to?
zeit|Ich habe meinen Stundenzettel für diese Woche eingereicht.|I've submitted my timesheet for this week.
zeit|Ich würde gern einen Tag Überstunden abbauen.|I'd like to take a day off against my overtime.
zeit|Ich bin ab Montag zwei Wochen im Urlaub.|I'm on holiday for two weeks from Monday.
zeit|Wer übernimmt während meiner Abwesenheit die Vertretung?|Who will cover during my absence?
zeit|Ich bin heute leider krank und melde mich ab.|Unfortunately I'm ill today and calling in sick.
zeit|Ich arbeite heute im Homeoffice und bin über Teams erreichbar.|I'm working from home today and reachable via Teams.
zeit|Die Stunden müssen bis Monatsende freigegeben werden.|The hours have to be approved by the end of the month.
scrum|Gestern habe ich am Login-Fehler gearbeitet.|Yesterday I worked on the login bug.
scrum|Heute kümmere ich mich um die Code-Reviews.|Today I'll take care of the code reviews.
scrum|Ich bin gerade blockiert, weil mir der Zugriff fehlt.|I'm blocked right now because I don't have access.
scrum|Können wir das nach dem Daily kurz besprechen?|Can we discuss that briefly after the daily?
scrum|Das Ticket ist fertig und wartet auf das Review.|The ticket is done and waiting for review.
scrum|Ich schätze den Aufwand auf etwa drei Tage.|I estimate the effort at about three days.
scrum|Lasst uns das in die nächste Sprintplanung mitnehmen.|Let's take that into the next sprint planning.
scrum|Wer kann dazu etwas sagen?|Who can say something about this?
mgmt|Ich möchte Ihnen kurz den aktuellen Stand vorstellen.|I'd like to briefly present the current status.
mgmt|Kurz zusammengefasst: Wir liegen im Budget, aber nicht im Zeitplan.|In short: we're within budget but not on schedule.
mgmt|Dafür bräuchte ich bis Freitag eine Entscheidung von Ihnen.|For that I'd need a decision from you by Friday.
mgmt|Ich schlage vor, dass wir zwei Optionen gegenüberstellen.|I suggest we compare two options.
mgmt|Das würde etwa zwanzig Personentage Mehraufwand bedeuten.|That would mean about twenty person-days of extra effort.
mgmt|Aus technischer Sicht empfehle ich Option B.|From a technical point of view I recommend option B.
mgmt|Ich möchte ein Risiko frühzeitig ansprechen.|I'd like to raise a risk early.
mgmt|Ich kümmere mich darum und melde mich bis morgen bei Ihnen.|I'll take care of it and get back to you by tomorrow.
arch|Wir haben uns bewusst gegen einen Monolithen entschieden.|We deliberately decided against a monolith.
arch|Die Services kommunizieren asynchron über eine Message-Queue.|The services communicate asynchronously via a message queue.
arch|Der größte Nachteil dieses Ansatzes ist die höhere Komplexität.|The biggest disadvantage of this approach is the higher complexity.
arch|Diese Entscheidung sollten wir schriftlich festhalten.|We should record this decision in writing.
arch|Wie stellen wir sicher, dass das System horizontal skaliert?|How do we make sure the system scales horizontally?
arch|Bei hoher Last wird die Datenbank zum Engpass.|Under high load the database becomes the bottleneck.
arch|Wir sollten die Schnittstelle versionieren, um abwärtskompatibel zu bleiben.|We should version the API to stay backward compatible.
arch|Kurzfristig ist das ein Workaround, langfristig brauchen wir eine saubere Lösung.|Short term it's a workaround; long term we need a clean solution.
ops|Seit etwa zehn Uhr ist der Dienst nicht erreichbar.|The service has been unreachable since about ten.
ops|Wir haben die Ursache gefunden und arbeiten an einem Fix.|We've found the cause and are working on a fix.
ops|Können wir auf die vorherige Version zurückrollen?|Can we roll back to the previous version?
ops|Das Deployment ist heute um 22 Uhr im Wartungsfenster geplant.|The deployment is planned for 10 pm today in the maintenance window.
ops|Bitte schick mir die Logs der letzten Stunde.|Please send me the logs from the last hour.
ops|Der Speicherplatz auf dem Server ist fast voll.|The disk space on the server is almost full.
ops|Die Störung ist behoben, wir beobachten das System weiter.|The outage is resolved; we're continuing to monitor the system.
ops|Wer hat diese Woche Rufbereitschaft?|Who is on call this week?
dev|Ich habe einen Pull Request erstellt, kannst du ihn dir anschauen?|I've created a pull request, can you take a look?
dev|Der Build schlägt fehl, weil ein Test rot ist.|The build is failing because a test is red.
dev|Auf meinem Rechner funktioniert es.|It works on my machine.
dev|Könntest du diese Methode etwas verständlicher benennen?|Could you give this method a clearer name?
dev|Ich konnte den Fehler lokal reproduzieren.|I was able to reproduce the bug locally.
dev|Wir sollten das refaktorisieren, bevor wir neue Features einbauen.|We should refactor this before adding new features.
dev|Die Tests laufen jetzt alle grün durch.|All tests are passing now.
dev|Hast du die Änderung schon auf die Testumgebung deployt?|Have you deployed the change to the test environment yet?
`;

// Speaking role-play: topic|who is speaking to you|what they say (you hear it)|what you should answer (English hint)|model answer
const TALKS = `
pm|Projektleiterin|Wie sieht es mit dem Termin für den Release aus?|You're about one week behind because the payment API came late. Suggest reducing the scope.|Wir liegen leider etwa eine Woche hinter dem Plan, weil die Zahlungsschnittstelle später kam. Ich schlage vor, dass wir den Umfang für den ersten Release reduzieren.
pm|Kunde|Können Sie die neue Exportfunktion noch bis Freitag liefern?|Say that's not realistic, you need to estimate the effort first, and you'll get back with a date tomorrow.|Bis Freitag ist das leider nicht realistisch. Ich muss den Aufwand erst abschätzen und melde mich morgen mit einem konkreten Termin.
pm|Teamleiter|Welche Risiken siehst du für das Projekt?|Name the missing test environment and the dependency on the payments team.|Das größte Risiko ist die fehlende Testumgebung. Außerdem haben wir eine Abhängigkeit zum Team Zahlungsverkehr.
zeit|Teamleiterin|Du hast deine Stunden für letzte Woche noch nicht eingetragen.|Apologise, say you'll do it today and ask which project code to use for the workshop.|Entschuldigung, das mache ich heute noch. Auf welche Projektnummer soll ich die Stunden für den Workshop buchen?
zeit|Kollege|Bist du nächste Woche da? Wir wollten doch das Review machen.|You're on holiday Monday to Wednesday, back on Thursday. Suggest Thursday afternoon.|Ich bin von Montag bis Mittwoch im Urlaub, aber ab Donnerstag wieder da. Wollen wir das Review am Donnerstagnachmittag machen?
zeit|Chefin|Kannst du am Wochenende beim Go-live unterstützen?|Say yes and ask whether the weekend hours count as overtime.|Ja, das kann ich machen. Werden die Stunden am Wochenende als Überstunden erfasst?
scrum|Scrum Master|Was hast du gestern gemacht, was machst du heute, und gibt es Blocker?|Yesterday: login bug. Today: tests for it. Blocked: no database access.|Gestern habe ich am Login-Fehler gearbeitet. Heute schreibe ich die Tests dafür. Ich bin allerdings blockiert, weil mir noch der Zugriff auf die Datenbank fehlt.
scrum|Product Owner|Wie viele Story Points würdest du für dieses Ticket schätzen?|Say five points, because the API is not documented yet.|Ich würde fünf Punkte schätzen, weil die Schnittstelle noch nicht dokumentiert ist.
scrum|Kollegin|Was sollten wir in der Retro ansprechen?|Say there are too many meetings; suggest two hours of daily focus time.|Ich finde, wir haben zu viele Meetings. Ich schlage vor, dass wir jeden Tag zwei Stunden Fokuszeit ohne Termine einplanen.
mgmt|Abteilungsleiter|Warum brauchen Sie mehr Budget?|The requirements have grown a lot since the start; about twenty extra person-days are needed.|Die Anforderungen sind seit dem Projektstart deutlich gewachsen. Wir rechnen mit etwa zwanzig Personentagen Mehraufwand.
mgmt|Geschäftsführerin|Fassen Sie mir bitte in zwei Sätzen zusammen, wo wir stehen.|Within budget, about two weeks behind. Biggest go-live risk: data migration.|Wir liegen im Budget, aber etwa zwei Wochen hinter dem Zeitplan. Das größte Risiko für den Go-live ist die Datenmigration.
mgmt|CTO|Welche Option empfehlen Sie, A oder B?|Recommend B: more expensive short term, but more maintainable and scalable long term.|Ich empfehle Option B. Sie ist kurzfristig teurer, aber langfristig besser wartbar und skalierbar.
arch|Architekt|Warum habt ihr euch für Microservices entschieden?|Teams can deploy independently, and individual services can be scaled.|Weil die Teams ihre Services unabhängig voneinander ausliefern können. Außerdem können wir einzelne Services gezielt skalieren.
arch|Kollege|Was ist der Nachteil von eurer Lösung?|Higher operational complexity and harder debugging across services.|Der Nachteil ist die höhere Komplexität im Betrieb. Außerdem ist die Fehlersuche über mehrere Services hinweg schwieriger.
arch|Teamleiterin|Wie würdest du das Altsystem anbinden?|Suggest an adapter layer with a REST interface and a step-by-step migration.|Ich würde eine Adapterschicht mit einer REST-Schnittstelle bauen und die Funktionen dann Schritt für Schritt migrieren.
ops|Kollege aus dem Betrieb|Seit heute Morgen sind die Antwortzeiten sehr hoch. Habt ihr gestern etwas deployt?|Yes, a new version yesterday evening. Suggest rolling back and checking the logs in parallel.|Ja, wir haben gestern Abend eine neue Version ausgeliefert. Ich schlage vor, dass wir zurückrollen und uns parallel die Logs anschauen.
ops|Rufbereitschaft|Der Server meldet, dass die Festplatte fast voll ist. Was sollen wir tun?|First delete old log files; tomorrow extend the storage permanently.|Bitte löscht zuerst die alten Logdateien. Morgen erweitern wir dann den Speicherplatz dauerhaft.
ops|Teamleiter Betrieb|Wann können wir das Update einspielen?|Suggest the Sunday maintenance window at 10 pm, with a full backup beforehand.|Am besten im Wartungsfenster am Sonntag um 22 Uhr. Vorher machen wir natürlich eine vollständige Sicherung.
dev|Kollegin|Ich habe deinen Pull Request kommentiert. Hast du Zeit, das kurz durchzugehen?|Say yes, in fifteen minutes; you've already fixed the method names.|Ja, gern, in fünfzehn Minuten habe ich Zeit. Die Benennung der Methoden habe ich schon angepasst.
dev|Tester|Ich kann den Fehler auf der Testumgebung reproduzieren. Du nicht?|Say it works on your machine; ask for the exact steps and the error message.|Auf meinem Rechner funktioniert es. Kannst du mir bitte die genauen Schritte und die Fehlermeldung schicken?
dev|Teamleiter|Warum ist der Build heute Morgen fehlgeschlagen?|A test was red because a configuration had changed; it's fixed and the build is green again.|Ein Test war rot, weil sich eine Konfiguration geändert hatte. Ich habe das inzwischen behoben, der Build läuft wieder grün.
`;

// Dialogues: each line is "Speaker: text"; questions [question, correct, wrong, wrong]
const DIALOGS = [
 { topic: 'pm', title: 'Statusmeeting: Der Termin wackelt', lines: `
Frau Weber: Guten Morgen, Daniel. Wie ist der Stand beim Kundenportal?
Daniel: Guten Morgen. Das Frontend ist fast fertig, aber bei der Anbindung an das Bezahlsystem gibt es Probleme.
Frau Weber: Was für Probleme genau?
Daniel: Die Schnittstelle des Zahlungsanbieters ist schlecht dokumentiert. Wir brauchen mindestens eine Woche länger als geplant.
Frau Weber: Eine Woche? Der Go-live ist in drei Wochen. Ist der Termin noch zu halten?
Daniel: Nur, wenn wir den Umfang reduzieren. Die Ratenzahlung könnten wir zum Beispiel in den zweiten Release verschieben.
Frau Weber: Das muss ich mit dem Kunden abstimmen. Kannst du mir bis morgen eine kurze Aufwandsschätzung schicken?
Daniel: Klar, die schicke ich dir bis morgen Mittag.`,
  qs: [['Wo gibt es Probleme?', 'Bei der Anbindung an das Bezahlsystem', 'Beim Frontend', 'Bei der Datenbank'],
       ['Was schlägt Daniel vor?', 'Die Ratenzahlung in den zweiten Release zu verschieben', 'Den Go-live um drei Wochen zu verschieben', 'Mehr Entwickler einzustellen'],
       ['Was soll Daniel bis morgen Mittag schicken?', 'Eine Aufwandsschätzung', 'Den Quellcode', 'Einen Statusbericht an den Kunden']] },
 { topic: 'zeit', title: 'Stunden, Überstunden und Urlaub', lines: `
Lisa: Ahmed, hast du kurz Zeit? Mir ist aufgefallen, dass deine Stunden für letzte Woche noch fehlen.
Ahmed: Oh, stimmt, das tut mir leid. Ich war mir nicht sicher, auf welche Projektnummer ich den Workshop buchen soll.
Lisa: Den Workshop buchst du bitte auf das interne Projekt, nicht auf den Kunden. Den können wir nicht abrechnen.
Ahmed: Alles klar. Und noch eine Frage: Ich habe im Moment ungefähr zwanzig Überstunden. Kann ich am Freitag einen Tag abbauen?
Lisa: Grundsätzlich ja. Aber am Freitag ist das Release. Ginge auch der Montag danach?
Ahmed: Ja, Montag passt auch. Dann stelle ich den Antrag gleich heute im System.
Lisa: Super. Und denk bitte daran, deine Stunden bis Monatsende einzutragen, sonst kann ich sie nicht freigeben.`,
  qs: [['Warum fehlten Ahmeds Stunden?', 'Er wusste nicht, auf welche Projektnummer er buchen sollte.', 'Er war krank.', 'Das System war ausgefallen.'],
       ['Wohin soll der Workshop gebucht werden?', 'Auf das interne Projekt', 'Auf das Kundenprojekt', 'Gar nicht'],
       ['Wann baut Ahmed Überstunden ab?', 'Am Montag nach dem Release', 'Am Freitag', 'Am Monatsende']] },
 { topic: 'scrum', title: 'Daily Stand-up', lines: `
Sarah: Guten Morgen zusammen. Jonas, fängst du an?
Jonas: Gern. Gestern habe ich die Suchfunktion fertiggestellt. Heute kümmere ich mich um die Code-Reviews. Keine Blocker.
Sarah: Danke. Mei?
Mei: Gestern habe ich am Fehler beim Login gearbeitet, aber ich bin noch nicht fertig. Ich bin gerade blockiert, weil ich keinen Zugriff auf die Produktionslogs habe.
Sarah: Okay, das kläre ich direkt nach dem Daily mit dem Betrieb.
Jonas: Mei, ich hatte letzten Monat ein ähnliches Problem. Wollen wir uns danach kurz zusammensetzen?
Mei: Ja, sehr gern, danke!
Sarah: Prima, dann sind wir durch. Denkt bitte daran, dass morgen um zehn die Sprintplanung ist.`,
  qs: [['Was macht Jonas heute?', 'Code-Reviews', 'Die Suchfunktion', 'Die Sprintplanung'],
       ['Warum ist Mei blockiert?', 'Sie hat keinen Zugriff auf die Produktionslogs.', 'Ihr Rechner ist kaputt.', 'Jonas hat ihr Ticket übernommen.'],
       ['Wann ist die Sprintplanung?', 'Morgen um zehn', 'Heute nach dem Daily', 'Nächste Woche']] },
 { topic: 'mgmt', title: 'Budgetgespräch mit der Geschäftsführung', lines: `
Herr Krüger: Frau Novak, Sie wollten mit mir über das Budget für das CRM-Projekt sprechen.
Frau Novak: Ja, danke, dass Sie sich Zeit nehmen. Kurz zusammengefasst: Die Anforderungen sind seit dem Start deutlich gewachsen. Mit dem aktuellen Budget schaffen wir nur etwa siebzig Prozent des Umfangs.
Herr Krüger: Und was schlagen Sie vor?
Frau Novak: Ich sehe zwei Optionen. Entweder wir erhöhen das Budget um rund sechzigtausend Euro, oder wir konzentrieren uns auf die Kernfunktionen und verschieben den Rest auf das nächste Jahr.
Herr Krüger: Was empfehlen Sie persönlich?
Frau Novak: Ich empfehle die zweite Option. Die Kernfunktionen bringen den größten Nutzen, und wir sammeln erst einmal Erfahrungen mit dem System.
Herr Krüger: Das klingt vernünftig. Schicken Sie mir bitte bis Donnerstag eine Entscheidungsvorlage, dann bespreche ich das mit dem Vorstand.`,
  qs: [['Welches Problem schildert Frau Novak?', 'Mit dem Budget schafft man nur etwa 70 % des Umfangs.', 'Das Team ist zu klein.', 'Das CRM-System ist veraltet.'],
       ['Was empfiehlt sie?', 'Sich auf die Kernfunktionen zu konzentrieren', 'Das Budget um 60.000 Euro zu erhöhen', 'Das Projekt zu stoppen'],
       ['Was soll sie bis Donnerstag schicken?', 'Eine Entscheidungsvorlage', 'Einen Vertrag', 'Eine Rechnung']] },
 { topic: 'arch', title: 'Architektur-Review: Der neue Bestellservice', lines: `
Tobias: Elena, du hast den Entwurf für den neuen Bestellservice vorbereitet. Magst du ihn kurz vorstellen?
Elena: Gern. Wir lösen die Bestellabwicklung aus dem Monolithen heraus und bauen einen eigenen Service mit einer eigenen Datenbank.
Tobias: Wie kommuniziert der Service mit dem Rest des Systems?
Elena: Synchron nur für Abfragen über eine REST-Schnittstelle. Alles andere läuft asynchron über Events in einer Message-Queue. So sind die Systeme besser entkoppelt.
Tobias: Und was passiert, wenn die Queue ausfällt?
Elena: Die Events werden lokal zwischengespeichert und später erneut gesendet. Dadurch geht nichts verloren.
Tobias: Gut. Wie sieht es mit der Skalierbarkeit aus? Zu Weihnachten haben wir das Zehnfache an Bestellungen.
Elena: Der Service läuft in Kubernetes und skaliert automatisch. Der Engpass könnte eher die Datenbank sein. Deshalb schlage ich vorher einen Lasttest vor.
Tobias: Einverstanden. Bitte halte die Entscheidungen schriftlich fest.`,
  qs: [['Was wird aus dem Monolithen herausgelöst?', 'Die Bestellabwicklung', 'Die Benutzerverwaltung', 'Die Datenbank'],
       ['Was passiert, wenn die Queue ausfällt?', 'Die Events werden zwischengespeichert und später gesendet.', 'Die Bestellungen gehen verloren.', 'Der Monolith übernimmt alles.'],
       ['Was schlägt Elena wegen der Datenbank vor?', 'Einen Lasttest', 'Eine zweite Queue', 'Mehr Arbeitsspeicher']] },
 { topic: 'ops', title: 'Störung am Montagmorgen', lines: `
Kai: Sophie, hier ist Kai vom Betrieb. Seit halb neun bekommen wir viele Fehlermeldungen aus dem Bestellsystem.
Sophie: Oh nein. Was für Fehler genau?
Kai: Vor allem Timeouts bei der Verbindung zur Datenbank. Etwa ein Drittel der Bestellungen schlägt fehl.
Sophie: Wir haben gestern Abend eine neue Version ausgeliefert. Das könnte damit zusammenhängen.
Kai: Sollen wir auf die alte Version zurückrollen?
Sophie: Ja, das ist im Moment die sicherste Lösung. Kannst du mir parallel die Logs der letzten zwei Stunden schicken?
Kai: Mache ich. Das Rollback dauert etwa zehn Minuten.
Sophie: Danke. Sobald das System wieder stabil läuft, machen wir eine Ursachenanalyse und informieren die Kunden.`,
  qs: [['Seit wann gibt es Probleme?', 'Seit halb neun', 'Seit gestern Abend', 'Seit zehn Minuten'],
       ['Wie viele Bestellungen schlagen fehl?', 'Etwa ein Drittel', 'Alle', 'Etwa die Hälfte'],
       ['Was beschließen die beiden?', 'Auf die alte Version zurückzurollen', 'Einen neuen Server zu kaufen', 'Erst einmal abzuwarten']] },
 { topic: 'dev', title: 'Code-Review', lines: `
Anna: Hi Felix, ich habe mir deinen Pull Request angeschaut. Insgesamt sieht das gut aus.
Felix: Danke! Gibt es noch etwas, das ich anpassen sollte?
Anna: Ein paar Kleinigkeiten. Die Methode zum Verarbeiten der Bestellungen ist ziemlich lang. Könntest du sie in kleinere Methoden aufteilen?
Felix: Ja, das macht Sinn. Sonst noch etwas?
Anna: Für den Sonderfall mit leeren Eingaben fehlt noch ein Test. Und einige Variablennamen sind nicht ganz verständlich.
Felix: Stimmt, den Test schreibe ich heute noch. Wann könntest du nochmal drüberschauen?
Anna: Morgen früh. Wenn dann alles grün ist, kannst du den Pull Request mergen.`,
  qs: [['Was soll Felix mit der langen Methode machen?', 'Sie in kleinere Methoden aufteilen', 'Sie löschen', 'Sie dokumentieren'],
       ['Wofür fehlt ein Test?', 'Für leere Eingaben', 'Für die Datenbank', 'Für die Benutzeroberfläche'],
       ['Wann schaut Anna nochmal drüber?', 'Morgen früh', 'Heute Abend', 'Nächste Woche']] },
];

// ---- parse ----
const L = s => s.split('\n').map(x => x.trim()).filter(Boolean);
const ART = { m: 'der', f: 'die', n: 'das' };
const vocab = L(VOCAB).map(l => {
  const f = l.split('|'); const topic = f[0], pos = f[1]; let it;
  if (pos === 'n') { const [, , word, g, pl, en, ex, exEn] = f; it = { word, gender: g, plural: pl === '-' ? null : pl, en, ex, exEn, de: ART[g] + ' ' + word }; }
  else { const [, , word, en, ex, exEn] = f; it = { word, en, ex, exEn, de: word }; }
  Object.assign(it, { pos, topic, level: 'IT', id: 'it:' + topic + ':' + it.word });
  const m = it.ex.match(/\[([^\]]+)\]/); it.blank = m ? m[1] : it.word; it.exPlain = it.ex.replace(/[\[\]]/g, '');
  return it;
});
const phrases = L(PHRASES).map(l => { const [topic, de, en] = l.split('|'); return { topic, de, en, id: 'itp:' + de.slice(0, 40) }; });
const talks = L(TALKS).map(l => { const [topic, who, says, hint, model] = l.split('|'); return { topic, who, says, hint, model, id: 'itt:' + says.slice(0, 40) }; });
const dialogs = DIALOGS.map(d => {
  const lines = L(d.lines).map(x => { const i = x.indexOf(':'); return { who: x.slice(0, i).trim(), text: x.slice(i + 1).trim() }; });
  const speakers = [...new Set(lines.map(x => x.who))];
  return Object.assign({}, d, { lines, speakers, id: 'itd:' + d.title });
});
window.IT = { TOPICS, vocab, phrases, talks, dialogs };
})();
