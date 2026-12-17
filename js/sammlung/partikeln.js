// Modalpartikeln. "# Partikel|Erklärung", danach je Satz:
// Partikel|Wirkung|Niveau|Satz mit [Partikel]|Example (EN)|falsche Partikeln (Komma)|Hinweis (optional)
// Falsche Partikeln müssen im Satz wirklich nicht passen – viele Partikeln sind austauschbar, dann nicht als falsch aufführen.
window.PART_RAW = window.PART_RAW || [];
PART_RAW.push(`
# doch|Das Multitalent: freundliche Aufforderung, „du weißt das eigentlich“, Widerspruch, Wunsch. Unbetont im Satz.
doch|freundliche Aufforderung|A2|Setzen Sie sich [doch]!|Do sit down!|denn,wohl,etwa
doch|freundliche Aufforderung|B1|Komm [doch] mit ins Kino!|Why don't you come along to the cinema!|denn,etwa,wohl
doch|Widerspruch: Das musst du eigentlich wissen|B1|Das habe ich dir [doch] gestern schon gesagt!|But I already told you that yesterday!|denn,etwa,mal
doch|Widerspruch: Das musst du eigentlich wissen|B1|Du weißt [doch], dass ich keinen Fisch esse.|You know I don't eat fish.|denn,etwa,mal
doch|Hoffnung auf Zustimmung|B1|Du kommst [doch] morgen, oder?|You are coming tomorrow, aren't you?|denn,etwa,bloß|Mit Aussagesatz + oder? / nicht wahr?
doch|dringender Wunsch|B2|Wenn er [doch] endlich anrufen würde!|If only he'd finally call!|denn,etwa,ruhig|In Wunschsätzen auch: nur, bloß.
doch|Ja auf eine negative Frage|A1|Kommst du nicht mit? – [Doch], natürlich!|Aren't you coming along? – Yes, of course I am!|Ja,Mal,Denn|Hier ist doch ein Antwortwort und betont, keine Modalpartikel.

# mal|Macht Bitten und Aufforderungen locker und kurz: „nur ein bisschen, kein Problem“.
mal|macht eine Bitte locker|A2|Kannst du mir [mal] helfen?|Can you give me a hand?|ja,doch,halt
mal|macht eine Bitte locker|A2|Schau [mal], da ist ein Reh!|Look, there's a deer!|denn,wohl,etwa
mal|macht eine Bitte locker|A2|Warte [mal] kurz!|Wait a second!|denn,wohl,etwa
mal|unverbindlich, irgendwann|B1|Wir sollten uns [mal] wieder treffen.|We should meet up again some time.|denn,etwa,bloß
doch mal|freundlicher Vorschlag, kein Druck|B1|Ruf mich [doch mal] an!|Give me a call some time!|denn mal,ja wohl,etwa mal|Kombinationen haben eine feste Reihenfolge: doch mal, nicht „mal doch“.

# denn|Nur in Fragen! Zeigt Interesse und macht die Frage freundlicher – oder erstaunter.
denn|freundliches Interesse in der Frage|A2|Wie heißt du [denn]?|So what's your name?|halt,ja,eben
denn|freundliches Interesse in der Frage|A2|Was machst du [denn] hier?|What are you doing here?|ja,eben,halt
denn|freundliches Interesse in der Frage|B1|Wo wohnst du [denn] jetzt?|So where do you live now?|ja,halt,eben
denn|Überraschung oder Vorwurf in der Frage|B1|Was ist [denn] hier passiert?|What on earth has happened here?|ja,eben,halt
denn|Überraschung oder Vorwurf in der Frage|B2|Hast du [denn] gar nichts gelernt?|Have you learnt nothing at all?|ja,eben,halt

# ja|„Das wissen wir beide“ oder Überraschung. Betontes JA ist eine Warnung.
ja|gemeinsames Wissen: Das wissen wir beide|B1|Du weißt [ja], wie er ist.|You know what he's like.|denn,etwa,mal
ja|gemeinsames Wissen: Das wissen wir beide|B1|Wir haben [ja] noch Zeit.|After all, we still have time.|denn,etwa,mal
ja|Überraschung|B1|Das ist [ja] toll!|That's really great!|denn,etwa,mal
ja|Überraschung|B1|Es schneit [ja]!|Oh look, it's snowing!|denn,etwa,mal
ja|Warnung, Drohung (betont)|B2|Fass das [ja] nicht an!|Don't you dare touch that!|denn,etwa,halt|JA wird hier stark betont. Ebenso: bloß, nur.

# eben & halt|„Das ist so, man kann nichts ändern.“ halt ist lockerer und eher süddeutsch, eben etwas neutraler.
halt|Resignation: Das kann man nicht ändern|B1|So ist das Leben [halt/eben].|That's just the way life is.|denn,etwa,mal
halt|einfache Lösung|B2|Dann nehmen wir [halt/eben] den Bus.|Then we'll just take the bus.|denn,etwa,bloß
eben|Resignation: Das kann man nicht ändern|B1|Er ist [eben/halt] noch ein Kind.|He's still a child, after all.|denn,etwa,mal
eben|einfache Lösung|B2|Wenn du müde bist, musst du [eben/halt] früher ins Bett.|If you're tired you'll just have to go to bed earlier.|denn,etwa,bloß
eben|Bestätigung: Genau das meine ich|B2|Das ist viel zu teuer! – [Eben]! Deshalb kaufe ich es nicht.|That's far too expensive! – Exactly! That's why I'm not buying it.|Mal,Denn,Etwa|Als Antwort allein: Eben! = Genau!

# wohl|Vermutung: „wahrscheinlich“. Oft mit Futur.
wohl|Vermutung|B2|Er ist [wohl] krank.|He's probably ill.|denn,etwa,mal
wohl|Vermutung|B2|Sie wird [wohl] im Stau stehen.|She's probably stuck in traffic.|denn,etwa,mal
wohl|ungeduldiger Befehl|C1|Willst du [wohl] herkommen!|Will you come here right now!|etwa,eben,ruhig

# eigentlich|In Fragen: neues Thema, „da fällt mir ein …“. In Aussagen: „im Grunde, aber …“.
eigentlich|beiläufige Frage, neues Thema|B1|Wie alt bist du [eigentlich]?|How old are you, by the way?|ja,halt,ruhig
eigentlich|beiläufige Frage, neues Thema|B1|Was macht [eigentlich] deine Schwester?|What's your sister up to these days, by the way?|ja,halt,ruhig
eigentlich|Einschränkung: im Grunde ja, aber …|B1|[Eigentlich] wollte ich heute lernen, aber das Wetter ist zu schön.|I was actually going to study today, but the weather is too nice.|Denn,Etwa,Mal|Achtung: eigentlich = actually, aktuell = current.

# bloß & nur|Dringende Warnung, ratlose Frage, starker Wunsch. Fast immer austauschbar.
bloß|Warnung|B2|Komm [bloß/nur/ja] nicht zu spät!|Whatever you do, don't be late!|etwa,denn,halt
bloß|Ratlosigkeit in der Frage|B2|Was soll ich [bloß/nur] machen?|What on earth am I supposed to do?|etwa,halt,ruhig
nur|Ratlosigkeit in der Frage|B2|Wo habe ich [nur/bloß] meinen Schlüssel?|Where on earth did I put my key?|etwa,halt,ruhig
nur|dringender Wunsch|B2|Hätte ich [nur/bloß/doch] mehr Zeit!|If only I had more time!|etwa,denn,ruhig

# etwa|Nur in Ja/Nein-Fragen: Überraschung, Sorge – man hofft auf „Nein“.
etwa|Überraschung: hoffentlich nein|B2|Hast du [etwa] meinen Geburtstag vergessen?|Don't tell me you've forgotten my birthday?|halt,ruhig,eben
etwa|Überraschung: hoffentlich nein|B2|Willst du [etwa] schon gehen?|You're not leaving already, are you?|halt,ruhig,eben|Nicht verwechseln mit etwa = ungefähr: etwa zehn Minuten.

# ruhig|Erlaubnis und Ermutigung: „Das ist kein Problem, trau dich!“
ruhig|Erlaubnis, Ermutigung|B2|Du kannst [ruhig] das Fenster öffnen.|Feel free to open the window.|denn,etwa,bloß
ruhig|Erlaubnis, Ermutigung|B2|Fragen Sie [ruhig], wenn Sie etwas nicht verstehen.|Don't hesitate to ask if you don't understand something.|denn,etwa,wohl
ruhig|Erlaubnis, Ermutigung|B2|Nehmen Sie [ruhig] noch ein Stück Kuchen!|Do have another piece of cake!|denn,etwa,wohl

# schon|Zuversicht, Ungeduld oder Einschränkung.
schon|Zuversicht, Trost|B2|Das wird [schon] klappen!|It'll work out, don't worry!|denn,etwa,mal
schon|Zuversicht, Trost|B2|Keine Angst, er wird [schon] kommen.|Don't worry, he'll come.|denn,etwa,mal
schon|Einschränkung: ja, aber …|B2|Das stimmt [schon], aber es ist nicht die ganze Wahrheit.|That's true enough, but it's not the whole truth.|denn,etwa,mal
schon|rhetorische Frage: niemand, nichts|C1|Wer will [schon] am Wochenende arbeiten?|Who wants to work at the weekend anyway?|ja,halt,etwa

# vielleicht|In Ausrufen: starkes Staunen. Nicht „perhaps“!
vielleicht|Staunen|C1|Das war [vielleicht] ein Chaos!|That was some chaos!|etwa,denn,mal|Im Ausruf, unbetont: verstärkt das Staunen. Auch: Das war aber ein Chaos!
vielleicht|ironische Frage: natürlich nicht|C1|Bin ich [vielleicht] dein Diener?|What am I, your servant?|halt,ruhig,eben

# aber|Als Partikel kein Gegensatz, sondern Überraschung.
aber|Überraschung über den Grad|B1|Du bist [aber] groß geworden!|My, how you've grown!|denn,etwa,mal
aber|Überraschung über den Grad|B1|Das ist [aber] nett von Ihnen!|That's really kind of you!|denn,etwa,mal

# einfach|„Es ist nicht kompliziert“ oder „ganz klar, ohne Diskussion“.
einfach|unkomplizierter Rat|B1|Frag ihn doch [einfach]!|Just ask him!|denn,etwa,wohl
einfach|Verstärkung: ohne Zweifel|B1|Das Essen war [einfach] fantastisch.|The food was simply fantastic.|denn,etwa,mal

# sowieso, ohnehin & überhaupt|Grenzfälle: Sie können anders als Modalpartikeln auch betont sein.
sowieso|egal, was passiert|B1|Ich kann dich mitnehmen, ich fahre [sowieso/ohnehin] in die Stadt.|I can give you a lift, I'm going into town anyway.|etwa,denn,bloß
ohnehin|egal, was passiert|C1|Das Projekt war [ohnehin/sowieso] schon zu teuer.|The project was already too expensive anyway.|etwa,denn,ruhig
überhaupt|grundsätzliche Frage|B2|Kannst du [überhaupt] schwimmen?|Can you swim at all?|halt,ruhig,eben
`);
