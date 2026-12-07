// Branche: Bau, Handwerk & Immobilien
(function () {
const TOPICS = { bau_site: '🏗️ Baustelle & Handwerk', bau_immo: '🏠 Immobilien & Wohnen' };
const VOCAB = `
bau_site|n|Baustelle|f|Baustellen|construction site|Auf der [Baustelle] ist Helmpflicht.|Hard hats are mandatory on the construction site.
bau_site|n|Bauleiter|m|Bauleiter|site manager|Der [Bauleiter] kommt um sieben.|The site manager comes at seven.
bau_site|n|Bauplan|m|Baupläne|building plan|Laut [Bauplan] kommt hier eine Tür hin.|According to the plan a door goes here.
bau_site|n|Baugenehmigung|f|Baugenehmigungen|building permit|Die [Baugenehmigung] liegt noch nicht vor.|The building permit hasn't been issued yet.
bau_site|n|Gerüst|n|Gerüste|scaffolding|Das [Gerüst] wird morgen abgebaut.|The scaffolding will be taken down tomorrow.
bau_site|n|Handwerker|m|Handwerker|tradesman, craftsman|Die [Handwerker] kommen am Montag.|The tradesmen are coming on Monday.
bau_site|n|Kostenvoranschlag|m|Kostenvoranschläge|cost estimate|Können Sie uns einen [Kostenvoranschlag] machen?|Can you give us a cost estimate?
bau_site|n|Mangel|m|Mängel|defect|Bei der Abnahme wurden drei [Mängel] festgestellt.|Three defects were found at acceptance.
bau_site|n|Abnahme|f|Abnahmen|acceptance (of work)|Die [Abnahme] findet nächste Woche statt.|The acceptance inspection takes place next week.
bau_site|n|Beton|m|-|concrete|Der [Beton] muss trocknen.|The concrete has to dry.
bau_site|n|Leitung|f|Leitungen|pipe, cable|Die [Leitung] ist undicht.|The pipe is leaking.
bau_site|n|Fliese|f|Fliesen|tile|Die [Fliesen] im Bad sind gesprungen.|The tiles in the bathroom have cracked.
bau_site|n|Dämmung|f|-|insulation|Die [Dämmung] spart Heizkosten.|The insulation saves heating costs.
bau_site|n|Bauverzögerung|f|Bauverzögerungen|construction delay|Wegen des Wetters gibt es eine [Bauverzögerung].|There's a construction delay because of the weather.
bau_site|v|sanieren|to renovate|Das Dach wird [saniert].|The roof is being renovated.
bau_site|v|verlegen|to lay (tiles, cables)|Die Fliesen werden morgen [verlegt].|The tiles will be laid tomorrow.
bau_site|v|abdichten|to seal|Das Fenster muss neu [abgedichtet] werden.|The window has to be resealed.
bau_site|v|abreißen|to demolish|Das alte Haus wird [abgerissen].|The old house is being demolished.
bau_site|v|nachbessern|to rework, to fix|Die Firma muss die Mängel [nachbessern].|The company must fix the defects.
bau_site|adj|undicht|leaking|Das Dach ist [undicht].|The roof is leaking.
bau_site|adj|tragend|load-bearing|Das ist eine [tragende] Wand.|That's a load-bearing wall.
bau_immo|n|Mietvertrag|m|Mietverträge|tenancy agreement|Der [Mietvertrag] ist unbefristet.|The tenancy agreement is open-ended.
bau_immo|n|Kaltmiete|f|Kaltmieten|rent excluding utilities|Die [Kaltmiete] beträgt 800 Euro.|The basic rent is 800 euros.
bau_immo|n|Nebenkosten|f|-|utilities, service charges|Die [Nebenkosten] sind gestiegen.|The service charges have gone up.
bau_immo|n|Kaution|f|Kautionen|deposit|Die [Kaution] beträgt drei Monatsmieten.|The deposit is three months' rent.
bau_immo|n|Vermieter|m|Vermieter|landlord|Der [Vermieter] repariert die Heizung.|The landlord is repairing the heating.
bau_immo|n|Makler|m|Makler|estate agent|Der [Makler] zeigt uns die Wohnung.|The estate agent is showing us the flat.
bau_immo|n|Besichtigung|f|Besichtigungen|viewing|Die [Besichtigung] ist am Samstag.|The viewing is on Saturday.
bau_immo|n|Grundriss|m|Grundrisse|floor plan|Der [Grundriss] gefällt mir.|I like the floor plan.
bau_immo|n|Eigentümer|m|Eigentümer|owner|Der [Eigentümer] will die Wohnung verkaufen.|The owner wants to sell the flat.
bau_immo|n|Hausverwaltung|f|Hausverwaltungen|property management|Melden Sie den Schaden der [Hausverwaltung].|Report the damage to the property management.
bau_immo|n|Nebenkostenabrechnung|f|Nebenkostenabrechnungen|service charge statement|Die [Nebenkostenabrechnung] kommt einmal im Jahr.|The service charge statement comes once a year.
bau_immo|n|Mieterhöhung|f|Mieterhöhungen|rent increase|Wir haben eine [Mieterhöhung] bekommen.|We've received a rent increase.
bau_immo|n|Schimmel|m|-|mould|Im Bad ist [Schimmel].|There's mould in the bathroom.
bau_immo|n|Grundstück|n|Grundstücke|plot of land|Sie haben ein [Grundstück] gekauft.|They've bought a plot of land.
bau_immo|v|vermieten|to rent out|Die Wohnung ist schon [vermietet].|The flat has already been let.
bau_immo|v|renovieren|to renovate, to redecorate|Beim Auszug muss ich [renovieren].|I have to redecorate when I move out.
bau_immo|v|besichtigen|to view|Können wir die Wohnung [besichtigen]?|Can we view the flat?
bau_immo|adj|möbliert|furnished|Die Wohnung ist [möbliert].|The flat is furnished.
bau_immo|adj|renovierungsbedürftig|in need of renovation|Das Haus ist [renovierungsbedürftig].|The house needs renovating.
bau_immo|adj|provisionsfrei|commission-free|Die Wohnung ist [provisionsfrei].|The flat is commission-free.
`;
const PHRASES = `
bau_site|Wann können Sie mit den Arbeiten anfangen?|When can you start the work?
bau_site|Das war so nicht vereinbart.|That's not what was agreed.
bau_site|Die Arbeiten verzögern sich um eine Woche.|The work is delayed by a week.
bau_site|Bitte beheben Sie die Mängel bis Ende des Monats.|Please rectify the defects by the end of the month.
bau_site|Ist das im Kostenvoranschlag enthalten?|Is that included in the cost estimate?
bau_immo|Ist die Wohnung noch frei?|Is the flat still available?
bau_immo|Wie hoch sind die Nebenkosten?|How high are the service charges?
bau_immo|Ab wann ist die Wohnung bezugsfertig?|From when is the flat ready to move into?
bau_immo|Die Heizung ist seit gestern kaputt.|The heating has been broken since yesterday.
bau_immo|Sind Haustiere erlaubt?|Are pets allowed?
`;
const TALKS = `
bau_site|Kunde|Wann sind Sie mit dem Bad fertig?|Say the tiles arrive late, so you'll finish next Wednesday instead of Friday.|Die Fliesen kommen leider später, deshalb sind wir erst nächsten Mittwoch statt Freitag fertig.
bau_site|Bauleiterin|Haben Sie die Mängelliste gesehen?|Say yes, you'll fix the leaking window tomorrow and the rest by Friday.|Ja, das undichte Fenster bessern wir morgen nach, den Rest bis Freitag.
bau_immo|Vermieter|Was kann ich für Sie tun?|Report mould in the bathroom and ask for someone to come and look.|Im Bad ist Schimmel. Könnten Sie bitte jemanden vorbeischicken, der sich das ansieht?
bau_immo|Maklerin|Haben Sie noch Fragen zur Wohnung?|Ask how high the service charges are and whether a parking space is included.|Wie hoch sind die Nebenkosten, und ist ein Stellplatz dabei?
`;
const DIALOGS = [
 { topic: 'bau_site', title: 'Badsanierung: Gespräch mit dem Handwerker', lines: `
Frau Hoffmann: Herr Kowalski, wie weit sind Sie mit dem Bad?
Herr Kowalski: Die neuen Leitungen sind verlegt, und die Wände sind abgedichtet. Morgen fangen wir mit den Fliesen an.
Frau Hoffmann: Sehr schön. Und bleibt es beim Termin nächsten Freitag?
Herr Kowalski: Leider nein. Beim Öffnen der Wand haben wir gesehen, dass ein Wasserrohr korrodiert ist. Das müssen wir auch austauschen.
Frau Hoffmann: Oh. Was kostet das zusätzlich?
Herr Kowalski: Ungefähr vierhundert Euro, und es dauert zwei Tage länger. Ich schicke Ihnen heute noch einen Nachtrag zum Kostenvoranschlag.
Frau Hoffmann: Gut, aber bitte fangen Sie erst an, wenn ich ihn unterschrieben habe.`,
  qs: [['Was wurde schon gemacht?', 'Leitungen verlegt und Wände abgedichtet', 'Die Fliesen verlegt', 'Gar nichts'],
       ['Welches Problem gibt es?', 'Ein Wasserrohr ist korrodiert.', 'Die Fliesen sind falsch.', 'Der Handwerker ist krank.'],
       ['Was kostet das zusätzlich?', 'Etwa 400 Euro', 'Etwa 4000 Euro', 'Nichts']] },
 { topic: 'bau_immo', title: 'Wohnungsbesichtigung', lines: `
Makler: Hier ist das Wohnzimmer, gut dreißig Quadratmeter, mit Blick auf den Park.
Interessentin: Sehr hell! Wie hoch ist die Miete genau?
Makler: Die Kaltmiete beträgt tausendzweihundert Euro, dazu kommen etwa zweihundertfünfzig Euro Nebenkosten.
Interessentin: Und die Kaution?
Makler: Drei Kaltmieten. Die Wohnung ist ab dem ersten März frei.
Interessentin: Ist ein Stellplatz dabei?
Makler: Ein Tiefgaragenstellplatz kann für achtzig Euro im Monat dazugemietet werden.
Interessentin: Gut. Welche Unterlagen brauchen Sie von mir?
Makler: Eine Selbstauskunft, die letzten drei Gehaltsnachweise und eine Schufa-Auskunft.`,
  qs: [['Wie hoch ist die Kaltmiete?', '1.200 Euro', '250 Euro', '1.450 Euro'],
       ['Ab wann ist die Wohnung frei?', 'Ab dem ersten März', 'Sofort', 'Ab dem ersten Mai'],
       ['Was kostet der Stellplatz?', '80 Euro im Monat', 'Er ist kostenlos', '250 Euro']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'bau', name: '🏗️ Bau, Handwerk & Wohnen', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
