// Branche: Marketing, Medien & Kommunikation
(function () {
const TOPICS = { mk_mkt: '📣 Marketing & Werbung', mk_energie: '⚡ Energie & Umwelt' };
const VOCAB = `
mk_mkt|n|Kampagne|f|Kampagnen|campaign|Die [Kampagne] startet im Mai.|The campaign starts in May.
mk_mkt|n|Werbung|f|-|advertising|Wir geben viel Geld für [Werbung] aus.|We spend a lot of money on advertising.
mk_mkt|n|Marke|f|Marken|brand|Die [Marke] ist sehr bekannt.|The brand is very well known.
mk_mkt|n|Marktanteil|m|Marktanteile|market share|Unser [Marktanteil] ist gewachsen.|Our market share has grown.
mk_mkt|n|Reichweite|f|Reichweiten|reach|Die [Reichweite] auf Instagram ist hoch.|The reach on Instagram is high.
mk_mkt|n|Zielgruppe|f|Zielgruppen|target group|Wer ist die [Zielgruppe]?|Who is the target group?
mk_mkt|n|Umfrage|f|Umfragen|survey|Eine [Umfrage] unter Kunden ist geplant.|A customer survey is planned.
mk_mkt|n|Pressemitteilung|f|Pressemitteilungen|press release|Die [Pressemitteilung] geht morgen raus.|The press release goes out tomorrow.
mk_mkt|n|Werbebudget|n|Werbebudgets|advertising budget|Das [Werbebudget] wurde gekürzt.|The advertising budget was cut.
mk_mkt|n|Messe|f|Messen|trade fair|Wir stellen auf der [Messe] aus.|We're exhibiting at the trade fair.
mk_mkt|n|Auftritt|m|Auftritte|presence, appearance|Unser [Auftritt] in den sozialen Medien muss besser werden.|Our social media presence needs to improve.
mk_mkt|n|Slogan|m|Slogans|slogan|Der neue [Slogan] kommt gut an.|The new slogan is going down well.
mk_mkt|n|Kennzahl|f|Kennzahlen|key figure, KPI|Die wichtigste [Kennzahl] ist die Conversion-Rate.|The most important KPI is the conversion rate.
mk_mkt|n|Imagepflege|f|-|image management|Die Spende dient vor allem der [Imagepflege].|The donation mainly serves image management.
mk_mkt|v|bewerben|to advertise, to promote|Das Produkt wird im Fernsehen [beworben].|The product is advertised on TV.
mk_mkt|v|positionieren|to position|Wir wollen uns als Premiummarke [positionieren].|We want to position ourselves as a premium brand.
mk_mkt|v|ansprechen|to appeal to, to address|Die Werbung soll junge Leute [ansprechen].|The advertising is meant to appeal to young people.
mk_mkt|v|einführen|to launch|Das Produkt wird im Herbst [eingeführt].|The product will be launched in the autumn.
mk_mkt|adj|zielgruppengerecht|tailored to the target group|Die Texte sind nicht [zielgruppengerecht].|The texts aren't tailored to the target group.
mk_mkt|adj|nachhaltig|sustainable|Wir werben mit [nachhaltigen] Produkten.|We advertise sustainable products.
mk_energie|n|Energiewende|f|-|energy transition|Die [Energiewende] kostet viel Geld.|The energy transition costs a lot of money.
mk_energie|n|Solaranlage|f|Solaranlagen|solar installation|Auf dem Dach ist eine [Solaranlage].|There's a solar installation on the roof.
mk_energie|n|Windkraft|f|-|wind power|[Windkraft] liefert einen großen Teil des Stroms.|Wind power supplies a large part of the electricity.
mk_energie|n|Wärmepumpe|f|Wärmepumpen|heat pump|Wir haben eine [Wärmepumpe] eingebaut.|We've installed a heat pump.
mk_energie|n|Emission|f|Emissionen|emission|Die [Emissionen] sollen halbiert werden.|Emissions are to be halved.
mk_energie|n|Klimaschutz|m|-|climate protection|Der [Klimaschutz] ist ein zentrales Thema.|Climate protection is a central issue.
mk_energie|n|Stromverbrauch|m|-|electricity consumption|Der [Stromverbrauch] ist gesunken.|Electricity consumption has fallen.
mk_energie|n|Netzausbau|m|-|grid expansion|Der [Netzausbau] geht zu langsam voran.|Grid expansion is progressing too slowly.
mk_energie|n|Speicher|m|Speicher|storage (battery)|Ohne [Speicher] geht der Solarstrom verloren.|Without storage the solar power is lost.
mk_energie|n|Recycling|n|-|recycling|[Recycling] spart Rohstoffe.|Recycling saves raw materials.
mk_energie|n|Abfall|m|Abfälle|waste|Der [Abfall] wird getrennt.|The waste is separated.
mk_energie|n|Fördergeld|n|Fördergelder|subsidy|Für die Sanierung gibt es [Fördergelder].|There are subsidies for the renovation.
mk_energie|n|Kohleausstieg|m|-|coal phase-out|Der [Kohleausstieg] ist für 2038 geplant.|The coal phase-out is planned for 2038.
mk_energie|v|einsparen|to save|Wir wollen zwanzig Prozent Energie [einsparen].|We want to save twenty percent energy.
mk_energie|v|erzeugen|to generate|Die Anlage [erzeugt] Strom für 500 Haushalte.|The plant generates electricity for 500 households.
mk_energie|v|verringern|to reduce|Wir müssen den CO₂-Ausstoß [verringern].|We need to reduce CO₂ emissions.
mk_energie|adj|erneuerbar|renewable|[Erneuerbare] Energien werden immer wichtiger.|Renewable energies are becoming ever more important.
mk_energie|adj|klimaneutral|climate-neutral|Das Unternehmen will bis 2030 [klimaneutral] sein.|The company wants to be climate-neutral by 2030.
mk_energie|adj|energieeffizient|energy-efficient|Das Gebäude ist sehr [energieeffizient].|The building is very energy-efficient.
`;
const PHRASES = `
mk_mkt|Unsere Zielgruppe sind Berufstätige zwischen 25 und 40.|Our target group is working people between 25 and 40.
mk_mkt|Die Kampagne hat die Erwartungen übertroffen.|The campaign exceeded expectations.
mk_mkt|Wir sollten stärker auf soziale Medien setzen.|We should focus more on social media.
mk_mkt|Die Klickzahlen sind um dreißig Prozent gestiegen.|The click numbers have risen by thirty percent.
mk_mkt|Wie messen wir den Erfolg?|How do we measure success?
mk_energie|Wir müssen den Energieverbrauch senken.|We need to reduce energy consumption.
mk_energie|Die Solaranlage hat sich nach acht Jahren amortisiert.|The solar installation paid for itself after eight years.
mk_energie|Für die Wärmepumpe gibt es staatliche Förderung.|There is government funding for the heat pump.
mk_energie|Das Unternehmen will bis 2030 klimaneutral werden.|The company wants to become climate-neutral by 2030.
mk_energie|Der Strompreis ist deutlich gestiegen.|The electricity price has risen significantly.
`;
const TALKS = `
mk_mkt|Marketingleiterin|Wie lief die Kampagne im letzten Monat?|Say reach doubled, but sales only rose by five percent.|Die Reichweite hat sich verdoppelt, aber der Umsatz ist nur um fünf Prozent gestiegen.
mk_mkt|Agentur|Welche Zielgruppe wollen Sie ansprechen?|Say mainly young families who care about sustainability.|Vor allem junge Familien, denen Nachhaltigkeit wichtig ist.
mk_energie|Nachbar|Lohnt sich eine Solaranlage wirklich?|Say yes, yours paid for itself in nine years and you also got funding.|Ja, unsere hat sich nach neun Jahren amortisiert, und wir haben außerdem Fördergeld bekommen.
mk_energie|Chef|Wie können wir im Büro Energie sparen?|Suggest switching to LED lights and turning off computers at night.|Wir könnten auf LED-Lampen umstellen und die Computer nachts ausschalten.
`;
const DIALOGS = [
 { topic: 'mk_mkt', title: 'Planung einer Produktkampagne', lines: `
Frau Jung: Also, das neue Fitnessarmband kommt im September auf den Markt. Wie wollen wir es bewerben?
Herr Brandt: Ich schlage vor, dass wir uns auf soziale Medien konzentrieren. Unsere Zielgruppe ist zwischen zwanzig und fünfunddreißig – die erreichen wir am besten über Instagram und TikTok.
Frau Jung: Und Fernsehwerbung?
Herr Brandt: Die ist zu teuer für unser Budget. Lieber arbeiten wir mit ein paar Influencern zusammen.
Frau Jung: Gut, aber ich möchte, dass wir den Erfolg genau messen. Welche Kennzahlen schlagen Sie vor?
Herr Brandt: Reichweite, Klickrate und natürlich die Verkaufszahlen im Onlineshop.
Frau Jung: Einverstanden. Bitte bereiten Sie bis nächste Woche einen Zeitplan und eine Budgetübersicht vor.`,
  qs: [['Wann kommt das Produkt auf den Markt?', 'Im September', 'Im Mai', 'Nächste Woche'],
       ['Warum keine Fernsehwerbung?', 'Sie ist zu teuer.', 'Die Zielgruppe sieht nicht fern.', 'Die Chefin mag sie nicht.'],
       ['Was soll Herr Brandt vorbereiten?', 'Einen Zeitplan und eine Budgetübersicht', 'Einen Werbespot', 'Eine Pressemitteilung']] },
 { topic: 'mk_energie', title: 'Energieberatung für ein Einfamilienhaus', lines: `
Energieberater: Ihr Haus ist von 1975. Die größten Verluste haben Sie über das Dach und die alten Fenster.
Frau Ali: Was würden Sie zuerst machen?
Energieberater: Zuerst die Dämmung des Daches. Das kostet etwa fünfzehntausend Euro und spart bis zu zwanzig Prozent Heizkosten.
Frau Ali: Und eine Wärmepumpe? Unsere Ölheizung ist schon über zwanzig Jahre alt.
Energieberater: Eine Wärmepumpe lohnt sich, aber erst nach der Dämmung. Sonst arbeitet sie nicht effizient. Für beides gibt es staatliche Fördergelder – bei der Wärmepumpe bis zu fünfzig Prozent.
Frau Ali: Das klingt gut. Können Sie mir einen Sanierungsfahrplan erstellen?
Energieberater: Gern. Den schicke ich Ihnen in zwei Wochen.`,
  qs: [['Wo verliert das Haus die meiste Energie?', 'Über das Dach und die Fenster', 'Über den Keller', 'Über die Türen'],
       ['Was soll zuerst gemacht werden?', 'Das Dach dämmen', 'Eine Wärmepumpe einbauen', 'Eine Solaranlage installieren'],
       ['Wie viel Förderung gibt es für die Wärmepumpe?', 'Bis zu 50 Prozent', 'Bis zu 20 Prozent', 'Keine']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'mkt', name: '📣 Marketing, Energie & Umwelt', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
