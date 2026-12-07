// Branche: Gesundheit & Pflege
(function () {
const TOPICS = { med_praxis: '🩺 Arztpraxis & Klinik', med_pflege: '🛏️ Pflege & Station' };
const VOCAB = `
med_praxis|n|Überweisung|f|Überweisungen|referral|Für den Facharzt brauchen Sie eine [Überweisung].|You need a referral for the specialist.
med_praxis|n|Rezept|n|Rezepte|prescription|Ich stelle Ihnen ein [Rezept] aus.|I'll write you a prescription.
med_praxis|n|Krankschreibung|f|Krankschreibungen|sick note|Ich brauche eine [Krankschreibung] für meinen Arbeitgeber.|I need a sick note for my employer.
med_praxis|n|Beschwerde|f|Beschwerden|symptom, complaint|Seit wann haben Sie die [Beschwerden]?|Since when have you had the symptoms?
med_praxis|n|Befund|m|Befunde|findings, results|Der [Befund] ist unauffällig.|The findings are normal.
med_praxis|n|Diagnose|f|Diagnosen|diagnosis|Die [Diagnose] steht noch nicht fest.|The diagnosis is not yet certain.
med_praxis|n|Blutabnahme|f|Blutabnahmen|blood sample|Zur [Blutabnahme] kommen Sie bitte nüchtern.|Please come fasting for the blood test.
med_praxis|n|Nebenwirkung|f|Nebenwirkungen|side effect|Das Medikament hat kaum [Nebenwirkungen].|The medication has hardly any side effects.
med_praxis|n|Dosierung|f|Dosierungen|dosage|Halten Sie sich genau an die [Dosierung].|Keep exactly to the dosage.
med_praxis|n|Versichertenkarte|f|Versichertenkarten|health insurance card|Haben Sie Ihre [Versichertenkarte] dabei?|Do you have your health insurance card with you?
med_praxis|n|Facharzt|m|Fachärzte|specialist|Sie sollten zu einem [Facharzt] gehen.|You should see a specialist.
med_praxis|n|Notaufnahme|f|Notaufnahmen|emergency department|Er wurde in die [Notaufnahme] gebracht.|He was taken to the emergency department.
med_praxis|n|Vorsorgeuntersuchung|f|Vorsorgeuntersuchungen|check-up, screening|Die [Vorsorgeuntersuchung] wird von der Kasse bezahlt.|The check-up is paid for by the insurer.
med_praxis|n|Impfung|f|Impfungen|vaccination|Ihre [Impfung] sollte aufgefrischt werden.|Your vaccination should be boosted.
med_praxis|n|Allergie|f|Allergien|allergy|Haben Sie eine [Allergie] gegen Medikamente?|Do you have an allergy to medications?
med_praxis|n|Eingriff|m|Eingriffe|procedure, operation|Der [Eingriff] dauert etwa eine Stunde.|The procedure takes about an hour.
med_praxis|v|verschreiben|to prescribe|Der Arzt hat mir Antibiotika [verschrieben].|The doctor prescribed me antibiotics.
med_praxis|v|untersuchen|to examine|Ich muss Sie kurz [untersuchen].|I need to examine you briefly.
med_praxis|v|abhören|to listen (with stethoscope)|Ich [höre] mal Ihre Lunge ab.|I'll listen to your lungs.
med_praxis|v|überweisen|to refer|Ich [überweise] Sie zum Kardiologen.|I'm referring you to the cardiologist.
med_praxis|adj|chronisch|chronic|Er hat eine [chronische] Erkrankung.|He has a chronic illness.
med_praxis|adj|ansteckend|contagious|Die Krankheit ist sehr [ansteckend].|The disease is very contagious.
med_praxis|adj|nüchtern|fasting, on an empty stomach|Bitte kommen Sie morgen [nüchtern].|Please come tomorrow on an empty stomach.
med_pflege|n|Pflegekraft|f|Pflegekräfte|nurse, carer|Es fehlen überall [Pflegekräfte].|Carers are lacking everywhere.
med_pflege|n|Station|f|Stationen|ward|Der Patient liegt auf [Station] drei.|The patient is on ward three.
med_pflege|n|Schichtdienst|m|-|shift work|Im [Schichtdienst] ist das Familienleben schwierig.|Family life is difficult with shift work.
med_pflege|n|Übergabe|f|Übergaben|handover|Bei der [Übergabe] informieren wir die Nachtschicht.|At the handover we inform the night shift.
med_pflege|n|Pflegedokumentation|f|-|care documentation|Die [Pflegedokumentation] muss vollständig sein.|The care documentation must be complete.
med_pflege|n|Vitalzeichen|n|Vitalzeichen|vital signs|Wir kontrollieren alle vier Stunden die [Vitalzeichen].|We check the vital signs every four hours.
med_pflege|n|Blutdruck|m|-|blood pressure|Der [Blutdruck] ist zu hoch.|The blood pressure is too high.
med_pflege|n|Infusion|f|Infusionen|drip, infusion|Die [Infusion] läuft noch eine Stunde.|The drip will run for another hour.
med_pflege|n|Wundversorgung|f|-|wound care|Die [Wundversorgung] erfolgt täglich.|Wound care takes place daily.
med_pflege|n|Angehöriger|m|Angehörige|relative|Die [Angehörigen] möchten mit dem Arzt sprechen.|The relatives would like to speak to the doctor.
med_pflege|n|Entlassung|f|Entlassungen|discharge|Die [Entlassung] ist für Freitag geplant.|Discharge is planned for Friday.
med_pflege|n|Pflegeheim|n|Pflegeheime|care home|Ihre Mutter lebt in einem [Pflegeheim].|Her mother lives in a care home.
med_pflege|n|Bettlägerigkeit|f|-|being bedridden|Bei [Bettlägerigkeit] droht ein Druckgeschwür.|Being bedridden risks a pressure sore.
med_pflege|n|Sturzgefahr|f|-|risk of falling|Bei dem Patienten besteht [Sturzgefahr].|The patient is at risk of falling.
med_pflege|n|Schmerzskala|f|Schmerzskalen|pain scale|Auf der [Schmerzskala] gibt sie eine Sieben an.|On the pain scale she gives a seven.
med_pflege|v|lagern|to position (a patient)|Der Patient muss alle zwei Stunden [gelagert] werden.|The patient must be repositioned every two hours.
med_pflege|v|verabreichen|to administer|Die Tabletten werden morgens [verabreicht].|The tablets are administered in the morning.
med_pflege|v|mobilisieren|to mobilize|Wir [mobilisieren] den Patienten nach der OP.|We mobilize the patient after the operation.
med_pflege|v|dokumentieren|to document|Alles muss [dokumentiert] werden.|Everything must be documented.
med_pflege|adj|pflegebedürftig|in need of care|Ihr Vater ist [pflegebedürftig].|Her father is in need of care.
med_pflege|adj|stabil|stable|Der Zustand ist [stabil].|The condition is stable.
`;
const PHRASES = `
med_praxis|Was führt Sie zu mir?|What brings you to me?
med_praxis|Wo genau tut es weh?|Where exactly does it hurt?
med_praxis|Seit wann haben Sie diese Beschwerden?|Since when have you had these symptoms?
med_praxis|Nehmen Sie regelmäßig Medikamente ein?|Do you take medication regularly?
med_praxis|Bitte machen Sie den Oberkörper frei.|Please undress to the waist.
med_praxis|Nehmen Sie die Tabletten zweimal täglich nach dem Essen.|Take the tablets twice a day after meals.
med_praxis|Ich möchte einen Termin vereinbaren.|I'd like to make an appointment.
med_praxis|Wenn es nicht besser wird, kommen Sie bitte wieder.|If it doesn't get better, please come back.
med_pflege|Haben Sie Schmerzen? Auf einer Skala von eins bis zehn?|Are you in pain? On a scale of one to ten?
med_pflege|Ich helfe Ihnen beim Aufstehen.|I'll help you get up.
med_pflege|Bitte klingeln Sie, wenn Sie etwas brauchen.|Please ring if you need anything.
med_pflege|Der Patient in Zimmer vier hat schlecht geschlafen.|The patient in room four slept badly.
med_pflege|Der Blutdruck war in der Nacht stabil.|Blood pressure was stable during the night.
med_pflege|Der Arzt kommt gleich zur Visite.|The doctor is coming on the ward round shortly.
med_pflege|Ich habe das in der Dokumentation vermerkt.|I've noted that in the documentation.
`;
const TALKS = `
med_praxis|Ärztin|Was kann ich für Sie tun?|You've had a sore throat and fever for three days.|Ich habe seit drei Tagen Halsschmerzen und Fieber.
med_praxis|Arzthelferin|Wann hätten Sie Zeit für einen Termin?|Say you can only come after five, ideally on Tuesday or Thursday.|Ich kann leider erst nach siebzehn Uhr, am besten am Dienstag oder Donnerstag.
med_praxis|Arzt|Haben Sie Allergien?|Say you are allergic to penicillin.|Ja, ich bin allergisch gegen Penicillin.
med_pflege|Stationsleitung|Wie geht es Herrn Braun heute?|He slept badly, his blood pressure is stable, but he has pain in his leg.|Er hat schlecht geschlafen. Der Blutdruck ist stabil, aber er hat Schmerzen im Bein.
med_pflege|Angehörige|Wann darf meine Mutter nach Hause?|Say the doctor will decide on the ward round, probably at the end of the week.|Das entscheidet der Arzt bei der Visite, wahrscheinlich Ende der Woche.
`;
const DIALOGS = [
 { topic: 'med_praxis', title: 'In der Hausarztpraxis', lines: `
Dr. Schulz: Guten Tag, Herr Kaya. Was führt Sie zu mir?
Herr Kaya: Guten Tag. Ich habe seit etwa einer Woche starke Rückenschmerzen, vor allem morgens.
Dr. Schulz: Haben Sie etwas Schweres gehoben oder sich verletzt?
Herr Kaya: Nein, aber ich sitze den ganzen Tag am Schreibtisch.
Dr. Schulz: Ich untersuche Sie kurz. Bitte machen Sie den Oberkörper frei. … Die Muskulatur ist sehr verspannt. Das ist zum Glück nichts Ernstes.
Herr Kaya: Was kann ich dagegen tun?
Dr. Schulz: Ich verschreibe Ihnen sechs Termine Physiotherapie. Außerdem sollten Sie öfter aufstehen und sich bewegen. Gegen die Schmerzen können Sie für ein paar Tage Ibuprofen nehmen.
Herr Kaya: Brauche ich auch eine Krankschreibung?
Dr. Schulz: Ich schreibe Sie bis Freitag krank. Wenn es dann nicht besser ist, kommen Sie bitte wieder.`,
  qs: [['Welche Beschwerden hat Herr Kaya?', 'Rückenschmerzen, vor allem morgens', 'Kopfschmerzen', 'Fieber und Husten'],
       ['Was verschreibt die Ärztin?', 'Physiotherapie', 'Eine Operation', 'Ein Antibiotikum'],
       ['Bis wann ist er krankgeschrieben?', 'Bis Freitag', 'Für zwei Wochen', 'Gar nicht']] },
 { topic: 'med_pflege', title: 'Übergabe an die Nachtschicht', lines: `
Pfleger Jan: Hallo Maria, dann machen wir die Übergabe. Zimmer zwei, Frau Lehmann: Sie wurde heute an der Hüfte operiert.
Schwester Maria: Wie geht es ihr?
Pfleger Jan: Sie ist stabil, hat aber noch Schmerzen. Um zweiundzwanzig Uhr bekommt sie das nächste Schmerzmittel. Achtung, es besteht Sturzgefahr – sie darf nur mit Hilfe aufstehen.
Schwester Maria: Alles klar. Und Herr Yilmaz in Zimmer fünf?
Pfleger Jan: Sein Blutdruck war am Nachmittag zu hoch. Der Arzt hat die Dosierung erhöht. Bitte miss den Blutdruck um Mitternacht noch einmal.
Schwester Maria: Mache ich. Gibt es sonst noch etwas?
Pfleger Jan: Die Tochter von Frau Lehmann ruft heute Abend wahrscheinlich an. Sie darf Auskunft bekommen, das steht in der Dokumentation.`,
  qs: [['Was wurde bei Frau Lehmann gemacht?', 'Eine Hüftoperation', 'Eine Blutabnahme', 'Eine Impfung'],
       ['Worauf muss Maria bei Frau Lehmann achten?', 'Sturzgefahr – nur mit Hilfe aufstehen', 'Sie darf nichts essen', 'Sie hat Fieber'],
       ['Was soll Maria um Mitternacht tun?', 'Den Blutdruck von Herrn Yilmaz messen', 'Die Tochter anrufen', 'Den Arzt wecken']] },
];
(window.SECTOR_DEFS = window.SECTOR_DEFS || []).push({ key: 'med', name: '🏥 Gesundheit & Pflege', TOPICS, VOCAB, PHRASES, TALKS, DIALOGS });
})();
