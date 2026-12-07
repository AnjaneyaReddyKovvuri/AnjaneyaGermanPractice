// Branche: Technik, Produktion & Ingenieurwesen
(function () {
const TOPICS = { te_prod: '🏭 Produktion & Fertigung', te_qm: '🦺 Qualität & Arbeitssicherheit' };
const VOCAB = `
te_prod|n|Fertigung|f|-|manufacturing|Die [Fertigung] läuft im Dreischichtbetrieb.|Manufacturing runs in three shifts.
te_prod|n|Fließband|n|Fließbänder|assembly line|Am [Fließband] arbeiten zwanzig Leute.|Twenty people work on the assembly line.
te_prod|n|Anlage|f|Anlagen|plant, installation|Die [Anlage] wird gewartet.|The installation is being serviced.
te_prod|n|Werkzeug|n|Werkzeuge|tool|Das [Werkzeug] ist abgenutzt.|The tool is worn out.
te_prod|n|Bauteil|n|Bauteile|component|Ein [Bauteil] fehlt.|A component is missing.
te_prod|n|Zeichnung|f|Zeichnungen|technical drawing|Laut [Zeichnung] ist das Maß falsch.|According to the drawing the dimension is wrong.
te_prod|n|Toleranz|f|Toleranzen|tolerance|Das Teil liegt außerhalb der [Toleranz].|The part is outside the tolerance.
te_prod|n|Stillstand|m|-|downtime, standstill|Der [Stillstand] kostet uns Tausende Euro pro Stunde.|The downtime costs us thousands of euros an hour.
te_prod|n|Wartung|f|Wartungen|maintenance|Die [Wartung] ist für Samstag geplant.|Maintenance is planned for Saturday.
te_prod|n|Stückzahl|f|Stückzahlen|quantity, number of units|Die [Stückzahl] wurde erhöht.|The number of units was increased.
te_prod|n|Rohstoff|m|Rohstoffe|raw material|Die Preise für [Rohstoffe] steigen.|Prices for raw materials are rising.
te_prod|n|Schicht|f|Schichten|shift|Die [Schicht] beginnt um sechs Uhr.|The shift starts at six o'clock.
te_prod|n|Automatisierung|f|-|automation|Die [Automatisierung] spart Kosten.|Automation saves costs.
te_prod|n|Prototyp|m|Prototypen|prototype|Der [Prototyp] wird nächste Woche getestet.|The prototype will be tested next week.
te_prod|n|Inbetriebnahme|f|-|commissioning|Die [Inbetriebnahme] der Maschine verzögert sich.|The commissioning of the machine is delayed.
te_prod|v|montieren|to assemble, to mount|Die Teile werden von Hand [montiert].|The parts are assembled by hand.
te_prod|v|fertigen|to manufacture|Wir [fertigen] die Teile selbst.|We manufacture the parts ourselves.
te_prod|v|warten|to service, to maintain|Die Maschine muss regelmäßig [gewartet] werden.|The machine must be serviced regularly.
te_prod|v|einstellen|to adjust, to set|Die Temperatur ist falsch [eingestellt].|The temperature is set incorrectly.
te_prod|v|ausfallen|to break down|Die Pumpe ist [ausgefallen].|The pump has broken down.
te_prod|adj|störungsfrei|trouble-free|Die Anlage läuft [störungsfrei].|The plant is running trouble-free.
te_prod|adj|verschlissen|worn out|Die Lager sind [verschlissen].|The bearings are worn out.
te_qm|n|Qualitätskontrolle|f|-|quality control|In der [Qualitätskontrolle] wurde der Fehler entdeckt.|The defect was discovered in quality control.
te_qm|n|Ausschuss|m|-|scrap, rejects|Der [Ausschuss] liegt bei drei Prozent.|The scrap rate is three percent.
te_qm|n|Fehlerquote|f|Fehlerquoten|error rate|Wir müssen die [Fehlerquote] senken.|We must reduce the error rate.
te_qm|n|Prüfprotokoll|n|Prüfprotokolle|inspection report|Bitte füllen Sie das [Prüfprotokoll] aus.|Please fill in the inspection report.
te_qm|n|Norm|f|Normen|standard|Das Produkt entspricht der [Norm].|The product meets the standard.
te_qm|n|Zertifizierung|f|Zertifizierungen|certification|Die [Zertifizierung] nach ISO 9001 steht an.|ISO 9001 certification is coming up.
te_qm|n|Audit|n|Audits|audit|Nächste Woche ist das [Audit].|The audit is next week.
te_qm|n|Ursache|f|Ursachen|cause|Wir suchen noch die [Ursache] des Fehlers.|We're still looking for the cause of the defect.
te_qm|n|Maßnahme|f|Maßnahmen|measure, action|Welche [Maßnahmen] schlagen Sie vor?|What measures do you propose?
te_qm|n|Arbeitsschutz|m|-|occupational safety|Der [Arbeitsschutz] hat höchste Priorität.|Occupational safety has top priority.
te_qm|n|Schutzbrille|f|Schutzbrillen|safety goggles|Ohne [Schutzbrille] darf niemand an die Maschine.|No one may use the machine without safety goggles.
te_qm|n|Unfall|m|Unfälle|accident|Der [Unfall] muss gemeldet werden.|The accident must be reported.
te_qm|n|Gefährdungsbeurteilung|f|Gefährdungsbeurteilungen|risk assessment|Für jeden Arbeitsplatz gibt es eine [Gefährdungsbeurteilung].|There is a risk assessment for every workplace.
te_qm|n|Unterweisung|f|Unterweisungen|safety briefing|Die jährliche [Unterweisung] ist Pflicht.|The annual safety briefing is mandatory.
te_qm|n|Notausgang|m|Notausgänge|emergency exit|Der [Notausgang] muss frei bleiben.|The emergency exit must be kept clear.
te_qm|v|prüfen|to inspect, to test|Jedes Teil wird einzeln [geprüft].|Every part is inspected individually.
te_qm|v|beanstanden|to object to, to reject|Der Kunde hat die Lieferung [beanstandet].|The customer rejected the delivery.
te_qm|v|beheben|to fix, to rectify|Der Fehler wurde [behoben].|The defect was rectified.
te_qm|v|melden|to report|Bitte [melden] Sie jeden Unfall sofort.|Please report every accident immediately.
te_qm|adj|fehlerhaft|faulty|Die Charge ist [fehlerhaft].|The batch is faulty.
te_qm|adj|vorschriftsmäßig|in accordance with regulations|Die Leiter wurde nicht [vorschriftsmäßig] benutzt.|The ladder was not used in accordance with regulations.
`;
const PHRASES = `
te_prod|Die Maschine steht seit heute Morgen still.|The machine has been at a standstill since this morning.
te_prod|Wir brauchen dringend ein Ersatzteil.|We urgently need a spare part.
te_prod|Die Produktion läuft wieder.|Production is running again.
te_prod|Wir schaffen die Stückzahl bis Freitag nicht.|We won't manage the quantity by Friday.
te_prod|Die Wartung dauert etwa vier Stunden.|The maintenance takes about four hours.
te_qm|Die Teile liegen außerhalb der Toleranz.|The parts are outside the tolerance.
te_qm|Wir haben die Ursache gefunden.|We have found the cause.
te_qm|Bitte tragen Sie hier immer Schutzkleidung.|Please always wear protective clothing here.
te_qm|Wir sperren die ganze Charge.|We're blocking the whole batch.
te_qm|Ich schlage folgende Maßnahmen vor.|I propose the following measures.
te_qm|Der Unfall wurde ordnungsgemäß gemeldet.|The accident was reported properly.
`;
const TALKS = `
te_prod|Schichtleiter|Warum steht Linie zwei?|A motor has broken down, the spare part arrives tomorrow morning.|Ein Motor ist ausgefallen. Das Ersatzteil kommt morgen früh.
te_prod|Produktionsleiterin|Schaffen wir die 5000 Stück bis Freitag?|Say only if you add an extra shift on Saturday.|Nur wenn wir am Samstag eine Zusatzschicht einlegen.
te_qm|Qualitätsmanager|Was ist bei der letzten Lieferung schiefgelaufen?|Explain a tool was worn out, so the dimensions were wrong; it has been replaced.|Ein Werkzeug war verschlissen, deshalb stimmten die Maße nicht. Wir haben es inzwischen ausgetauscht.
te_qm|Sicherheitsbeauftragte|Warum tragen Sie keine Schutzbrille?|Apologise and say you'll put it on immediately.|Entschuldigung, ich setze sie sofort auf.
`;
const DIALOGS = [
 { topic: 'te_prod', title: 'Störung an der Fertigungslinie', lines: `
Herr Becker: Frau Wolf, Linie drei steht seit einer halben Stunde. Was ist los?
Frau Wolf: Die Hydraulikpumpe ist ausgefallen. Der Druck ist plötzlich abgefallen.
Herr Becker: Haben wir eine Ersatzpumpe auf Lager?
Frau Wolf: Leider nein. Ich habe beim Hersteller angerufen, die Pumpe kann morgen um acht geliefert werden.
Herr Becker: Und bis dahin? Wir haben einen wichtigen Auftrag, der am Freitag rausgehen muss.
Frau Wolf: Wir könnten einen Teil der Produktion auf Linie eins verlagern. Dort ist noch Kapazität frei.
Herr Becker: Gut, machen Sie das. Und planen Sie für Samstag eine Zusatzschicht ein, falls es knapp wird.`,
  qs: [['Was ist kaputt?', 'Die Hydraulikpumpe', 'Das Fließband', 'Die Software'],
       ['Wann kommt die Ersatzpumpe?', 'Morgen um acht', 'Heute Nachmittag', 'Am Freitag'],
       ['Was schlägt Frau Wolf vor?', 'Produktion auf Linie eins verlagern', 'Den Auftrag absagen', 'Eine neue Maschine kaufen']] },
 { topic: 'te_qm', title: 'Reklamation: Fehlerhafte Teile', lines: `
Herr Schmid: Wir haben eine Reklamation von unserem größten Kunden bekommen. Zwei Prozent der Teile sind fehlerhaft.
Frau Lee: Ich habe mir die Teile angesehen. Die Bohrungen liegen außerhalb der Toleranz.
Herr Schmid: Wissen wir schon, woran es liegt?
Frau Lee: Ja. Ein Bohrer war verschlissen und wurde zu spät gewechselt. Außerdem wurde bei der Prüfung nur jedes fünfzigste Teil kontrolliert.
Herr Schmid: Welche Maßnahmen schlagen Sie vor?
Frau Lee: Erstens: Wir sperren die betroffene Charge und prüfen alle Teile. Zweitens: Die Werkzeuge werden künftig nach festen Intervallen gewechselt. Drittens: Wir prüfen vorübergehend jedes zehnte Teil.
Herr Schmid: Gut. Bitte schreiben Sie das in einen Bericht für den Kunden.`,
  qs: [['Wie viele Teile sind fehlerhaft?', 'Zwei Prozent', 'Zehn Prozent', 'Fünfzig Teile'],
       ['Was war die Ursache?', 'Ein verschlissener Bohrer', 'Falsches Material', 'Ein Fehler in der Zeichnung'],
       ['Wie oft wird jetzt vorübergehend geprüft?', 'Jedes zehnte Teil', 'Jedes fünfzigste Teil', 'Gar nicht']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'tech', name: '⚙️ Technik & Produktion', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
