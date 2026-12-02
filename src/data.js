/* ============ STATIONEN, WISSEN UND AUFGABEN ============ */
const STATIONS = [
  { id: "begriff", name: "Tal der Töne", topic: "Was ist ein Intervall?", short: "Begriff, melodisch und harmonisch" },
  { id: "namen", name: "Namensbrücke", topic: "Prima bis Oktave", short: "Die acht Namen und ihre Zahlen" },
  { id: "noten", name: "Notenpfad", topic: "Intervalle in Noten bestimmen", short: "Linien und Zwischenräume zählen" },
  { id: "schreiben", name: "Schreibwerkstatt", topic: "Intervalle notieren", short: "Die zweite Note selbst setzen" },
  { id: "tasten", name: "Tastenhöhle", topic: "Halbtöne und Ganztöne", short: "Die Klaviatur als Messlatte" },
  { id: "arten", name: "Groß-oder-klein-Grat", topic: "rein, groß und klein", short: "Halbtöne entscheiden die Art" },
  { id: "hoeren", name: "Echoschlucht", topic: "Intervalle hören", short: "Mit Merkliedern erkennen" },
  { id: "wirkung", name: "Klangwolken", topic: "Konsonanz und Dissonanz", short: "Wie Intervalle wirken" }
];
const SKILL = { wissen: "Fakten und Fachbegriffe", noten: "Noten lesen und schreiben", halbton: "Halbtöne und Arten bestimmen", hoeren: "Intervalle hören" };

/* ---------- Wissenskarten vor jeder Station ---------- */
function playBtn(m1, m2, mode, label) { return `<button class="btn ghost small play" data-play="${m1},${m2},${mode}">▶ ${esc(label)}</button>`; }
const LESSONS = {
  begriff: () => `
    <p class="lead">Ein <b>Intervall</b> ist der <b>Abstand zwischen zwei Tönen</b>. Wie weit die Töne auseinanderliegen, sagt der Name des Intervalls.</p>
    <div class="grid2">
      <div class="stack"><h3>Melodisch</h3><p>Die Töne erklingen <b>nacheinander</b>, wie in einer Melodie. Im Notenbild stehen sie nebeneinander.</p>
        ${staffSVG({ notes: [N("c"), N("e")], mode: "mel", W: 260 })}${playBtn(60, 64, "mel", "Anhören")}</div>
      <div class="stack"><h3>Harmonisch</h3><p>Die Töne erklingen <b>gleichzeitig</b> als Zusammenklang. Im Notenbild stehen sie übereinander.</p>
        ${staffSVG({ notes: [N("c"), N("e")], mode: "harm", W: 260 })}${playBtn(60, 64, "harm", "Anhören")}</div>
    </div>
    <ul><li>Die Namen kommen aus dem <b>Lateinischen</b>: prima = die erste, secunda = die zweite, tertia = die dritte …</li>
      <li>Gezählt wird <b>mit</b> dem Anfangston: c–d–e sind drei Stufen, also eine Terz.</li>
      <li>Ein Intervall kann <b>aufwärts</b> oder <b>abwärts</b> gehen. Der Name bleibt gleich.</li>
      <li>Die sieben Stammtöne heißen bei uns c, d, e, f, g, a, <b>h</b> (nicht b!).</li></ul>`,
  namen: () => `
    <p class="lead">Es gibt acht Grundintervalle. Ihre Namen sind lateinische Ordnungszahlen. Jede Größe hat in diesem Spiel ihre eigene Farbe.</p>
    <div class="ntable">${NUMNAMES.map((n, i) => `<div class="nt" style="--c:${icol(i + 1)}"><b class="mono">${i + 1}</b><span>${n}</span><small>${["c–c", "c–d", "c–e", "c–f", "c–g", "c–a", "c–h", "c–c′"][i]}</small></div>`).join("")}</div>
    <h3>Eselsbrücken</h3>
    <ul><li><b>Terz</b> = 3 wie das Terzett (drei Sänger)</li><li><b>Quarte</b> = 4 wie das Quartett</li><li><b>Quinte</b> = 5 wie das Quintett</li>
      <li><b>Sexte</b> = 6 wie das Sextett. Achtung: <b>Septime</b> = 7, wie der September, der bei den alten Römern der 7. Monat war</li><li><b>Oktave</b> = 8 wie der Oktopus mit acht Armen</li></ul>`,
  noten: () => `
    <p class="lead">So bestimmst du ein Intervall im Notenbild: Starte bei der ersten Note mit <b>1</b> und zähle jede <b>Linie</b> und jeden <b>Zwischenraum</b> bis zur zweiten Note.</p>
    <div class="grid2"><div class="stack">${staffSVG({ notes: [N("e"), N("c", 1)], mode: "mel", count: true, W: 280 })}<p class="small">e bis c″: 1-2-3-4-5-6 = <b>Sexte</b></p></div>
    <div class="stack"><h3>Der Linien-Trick</h3><ul><li>Beide Noten auf <b>Linien</b> oder beide in <b>Zwischenräumen</b>: Terz, Quinte oder Septime (ungerade Zahl).</li>
      <li>Eine Note auf einer Linie, eine im Zwischenraum: Sekunde, Quarte, Sexte oder Oktave (gerade Zahl).</li>
      <li>Abwärts zählst du genauso, nur nach unten.</li></ul></div></div>`,
  schreiben: () => `
    <p class="lead">Jetzt schreibst du selbst. Die erste Note steht schon da. Du setzt die zweite.</p>
    <ol class="steps"><li>Die gegebene Note ist die <b>1</b>.</li><li>Zähle Linie, Zwischenraum, Linie … weiter, bis du bei der Zahl des Intervalls bist.</li><li>Tippe dort ins Notensystem. Mit ▲ und ▼ kannst du die Note genau verschieben.</li></ol>
    ${staffSVG({ notes: [N("g"), N("d", 1)], mode: "mel", count: true, W: 280 })}<p class="small">Quinte aufwärts von g: g(1) a(2) h(3) c(4) <b>d(5)</b></p>`,
  tasten: () => `
    <p class="lead">Auf der Klaviatur kannst du Abstände genau messen. Der kleinste Schritt von einer Taste zur direkt nächsten (auch zu einer schwarzen) ist ein <b>Halbtonschritt</b>.</p>
    ${keyboardSVG({ white: 8, marks: { 64: "a", 65: "b", 71: "a", 72: "b" } })}
    <ul><li>Zwischen <b>e–f</b> und <b>h–c</b> liegt keine schwarze Taste: Das sind <b>Halbtonschritte</b>.</li>
      <li>Alle anderen Nachbarn unter den weißen Tasten sind <b>Ganztonschritte</b> (2 Halbtöne), zum Beispiel c–d.</li>
      <li>Eine Oktave hat <b>12 Halbtöne</b>.</li></ul><p class="small">Tipp: Tippe auf die Tasten, dann hörst du sie.</p>`,
  arten: () => `
    <p class="lead">Der Name sagt, wie viele Stufen. Die <b>Art</b> sagt, wie viele <b>Halbtöne</b> genau. So gehst du vor:</p>
    <ol class="steps"><li>Stufen zählen: Das gibt den Namen, z. B. Terz.</li><li>Halbtöne zählen: Das gibt die Art, z. B. groß.</li></ol>
    <div class="arttable">
      <div class="ah">rein</div><div>Prima 0 · Quarte 5 · Quinte 7 · Oktave 12</div>
      <div class="ah">groß / klein</div><div>Sekunde 2 / 1 · Terz 4 / 3 · Sexte 9 / 8 · Septime 11 / 10</div>
    </div>
    <div class="grid2"><div class="stack">${keyboardSVG({ white: 7, marks: { 60: "a", 64: "b" }, steps: [60, 61, 62, 63, 64] })}<p class="small">c–e: 4 Halbtöne = <b>große Terz</b> ${playBtn(60, 64, "harm", "hell")}</p></div>
    <div class="stack">${keyboardSVG({ white: 7, marks: { 64: "a", 67: "b" }, steps: [64, 65, 66, 67] })}<p class="small">e–g: 3 Halbtöne = <b>kleine Terz</b> ${playBtn(64, 67, "harm", "dunkler")}</p></div></div>
    <p class="small">Merke: „Groß“ ist immer einen Halbton größer als „klein“. Prima, Quarte, Quinte und Oktave gibt es nie groß oder klein, sie sind „rein“.</p>`,
  hoeren: () => `
    <p class="lead">Im Unterricht habt ihr viele Intervalle gehört. Der beste Trick sind <b>Merklieder</b>: Der Anfang eines bekannten Liedes hat genau dieses Intervall. Hör dir alle an, bevor es losgeht.</p>
    <div class="earlist">${[0, 2, 4, 5, 7, 9, 12].map(s => { const b = BYSEMI[s]; return `<div class="earrow" style="--c:${icol(b.num)}"><button class="btn ghost small play" data-play="60,${60 + s},mel">▶</button><button class="btn ghost small play" data-play="60,${60 + s},harm" title="gleichzeitig">▶▶</button><b>${b.label}</b><span class="small">${b.up}</span></div>`; }).join("")}</div>
    <p class="small">▶ nacheinander, ▶▶ gleichzeitig. Kein Ton? Prüfe die Lautstärke und am iPad den Stummschalter. Alle 13 Intervalle findest du im Hörlabor.</p>`,
  wirkung: () => `
    <p class="lead">Intervalle klingen verschieden. Manche <b>verschmelzen</b> und klingen ruhig, andere <b>reiben</b> sich und erzeugen Spannung.</p>
    <div class="grid2"><div class="card soft"><h3>Konsonanz</h3><p>wohlklingend, ruhig, entspannt, „verschmelzend“</p><p class="small">Prima, Oktave, Quinte (sehr rein); Terzen und Sexten (voll und warm). Die Quarte steht dazwischen.</p>
      <div class="row">${playBtn(60, 67, "harm", "Quinte")}${playBtn(60, 64, "harm", "Terz")}${playBtn(60, 72, "harm", "Oktave")}</div></div>
    <div class="card soft"><h3>Dissonanz</h3><p>reibend, spannungsvoll, unruhig, „will sich auflösen“</p><p class="small">Sekunden, Septimen und der Tritonus.</p>
      <div class="row">${playBtn(60, 61, "harm", "kl. Sekunde")}${playBtn(60, 70, "harm", "kl. Septime")}${playBtn(60, 66, "harm", "Tritonus")}</div></div></div>
    <p class="small">Komponisten nutzen beides: Konsonanzen für Ruhe und Freundlichkeit (zum Beispiel in Werbejingles), Dissonanzen für Spannung und Gefahr (zum Beispiel in Filmmusik).</p>`
};

/* ---------- Faktenaufgaben ---------- */
// t: mc | tf | gap | order | pairs | sort. a = richtige Antwort. h = Tipp. x = Erklärung.
const FACTS = {
  begriff: [
    { t: "mc", q: "Was ist ein Intervall?", o: ["der Abstand zwischen zwei Tönen", "ein besonders lauter Ton", "eine Pause zwischen zwei Liedern", "das Tempo eines Musikstücks"], a: 0, h: "Es geht immer um zwei Töne.", x: "Ein Intervall ist der Abstand zwischen zwei Tönen." },
    { t: "mc", q: "Zwei Töne erklingen nacheinander. Wie nennt man das Intervall?", o: ["melodisch", "harmonisch", "rhythmisch", "dynamisch"], a: 0, h: "Denk an eine Melodie: Die Töne kommen nacheinander.", x: "Nacheinander = melodisches Intervall." },
    { t: "mc", q: "Zwei Töne erklingen gleichzeitig. Wie nennt man das Intervall?", o: ["harmonisch", "melodisch", "chromatisch", "staccato"], a: 0, h: "Gleichzeitig ergibt einen Zusammenklang, eine Harmonie.", x: "Gleichzeitig = harmonisches Intervall (Zusammenklang)." },
    { t: "mc", q: "Aus welcher Sprache stammen die Namen der Intervalle?", o: ["Latein", "Griechisch", "Italienisch", "Englisch"], a: 0, h: "prima, secunda, tertia … so zählten die alten Römer.", x: "Die Namen sind lateinische Ordnungszahlen: prima = die erste, secunda = die zweite …" },
    { t: "tf", q: "Beim Bestimmen eines Intervalls zählt man den Anfangston mit.", a: true, h: "c–d–e: Wie viele Töne sind das?", x: "Richtig: c(1) d(2) e(3) ist eine Terz. Der Anfangston ist immer die 1." },
    { t: "tf", q: "Ein Intervall abwärts hat einen anderen Namen als dasselbe Intervall aufwärts.", a: false, h: "Der Abstand bleibt gleich, nur die Richtung ändert sich.", x: "Falsch: Der Name bleibt gleich. Man sagt nur dazu: „Terz abwärts“." },
    { t: "mc", q: "Im Notenbild stehen zwei Noten genau übereinander. Was bedeutet das?", o: ["Sie erklingen gleichzeitig (harmonisch).", "Sie erklingen nacheinander (melodisch).", "Die obere Note ist lauter.", "Die Noten sind gleich hoch."], a: 0, h: "Übereinander geschrieben heißt: zur selben Zeit.", x: "Übereinander = gleichzeitig = harmonisches Intervall." },
    { t: "mc", q: "Derselbe Ton wird zweimal gespielt, zum Beispiel c–c. Welches Intervall ist das?", o: ["Prima", "Oktave", "Sekunde", "gar kein Intervall"], a: 0, h: "prima heißt „die erste“: Man bleibt auf der ersten Stufe.", x: "Zwei gleiche Töne bilden eine Prima (Tonwiederholung)." },
    { t: "gap", q: "Ein Intervall ist der {0} zwischen zwei Tönen. Erklingen die Töne nacheinander, ist es {1}, erklingen sie gleichzeitig, ist es {2}.", o: [["Abstand", "Lautstärkeunterschied", "Takt"], ["melodisch", "harmonisch", "dynamisch"], ["harmonisch", "melodisch", "rhythmisch"]], a: [0, 0, 0], h: "Melodie = nacheinander, Harmonie = zusammen.", x: "Abstand, melodisch (nacheinander), harmonisch (gleichzeitig)." },
    { t: "mc", q: "Wie heißen die sieben Stammtöne in Deutschland?", o: ["c d e f g a h", "c d e f g a b", "a b c d e f g", "do re mi fa so la ti"], a: 0, h: "Im Deutschen gibt es eine Besonderheit beim letzten Ton.", x: "c d e f g a h. Im Englischen heißt das h „B“, bei uns ist b das erniedrigte h." },
    { t: "tf", q: "Die Sekunde ist das Intervall zwischen zwei direkt benachbarten Stammtönen, zum Beispiel d–e.", a: true, h: "secunda = die zweite. Von d aus ist e die zweite Stufe.", x: "Richtig: Zwei Nachbartöne bilden eine Sekunde." }
  ],
  namen: [
    { t: "order", q: "Bring die Intervalle in die richtige Reihenfolge, vom kleinsten zum größten. Tippe sie nacheinander an.", o: NUMNAMES.slice(), h: "Prima ist die 1, Oktave die 8. Denk an Quartett (4) und Quintett (5).", x: "Prima, Sekunde, Terz, Quarte, Quinte, Sexte, Septime, Oktave." },
    { t: "pairs", q: "Ordne jeder Zahl der Stufen das richtige Intervall zu.", l: ["2 Stufen", "4 Stufen", "6 Stufen", "7 Stufen"], o: ["Sekunde", "Quarte", "Sexte", "Septime"], h: "Septime wie September, Sexte wie Sextett.", x: "2 = Sekunde, 4 = Quarte, 6 = Sexte, 7 = Septime." },
    { t: "pairs", q: "Ordne jeder Zahl der Stufen das richtige Intervall zu.", l: ["3 Stufen", "5 Stufen", "8 Stufen", "1 Stufe"], o: ["Terz", "Quinte", "Oktave", "Prima"], h: "Oktopus = 8 Arme. Quintett = 5 Musiker.", x: "3 = Terz, 5 = Quinte, 8 = Oktave, 1 = Prima." },
    { t: "mc", q: "Welches Intervall umfasst 7 Stufen?", o: ["Septime", "Sexte", "Quinte", "Oktave"], a: 0, h: "Der September war bei den Römern der 7. Monat.", x: "7 Stufen = Septime. Verwechsle sie nicht mit der Sexte (6)." },
    { t: "mc", q: "Welches Intervall umfasst 8 Stufen, zum Beispiel c′ bis c″?", o: ["Oktave", "Septime", "Prima", "Quinte"], a: 0, h: "Oktopus: acht Arme.", x: "8 Stufen = Oktave. Der Ton oben hat denselben Namen wie unten." },
    { t: "mc", q: "Was bedeutet das lateinische Wort „quinta“?", o: ["die Fünfte", "die Vierte", "die Sechste", "die Erste"], a: 0, h: "Ein Quintett hat fünf Musiker.", x: "quinta = die Fünfte, also hat die Quinte 5 Stufen." },
    { t: "mc", q: "Welches Intervall hat 4 Stufen?", o: ["Quarte", "Quinte", "Terz", "Sexte"], a: 0, h: "Quartett = 4.", x: "4 Stufen = Quarte." },
    { t: "tf", q: "Die Sexte ist größer als die Septime.", a: false, h: "Sexte = 6, Septime = 7.", x: "Falsch: Sexte = 6 Stufen, Septime = 7 Stufen. Die Septime ist größer." }
  ],
  noten: [
    { t: "mc", q: "Beide Noten stehen auf Linien. Welche Intervalle kommen in Frage?", o: ["Terz, Quinte oder Septime", "Sekunde, Quarte oder Sexte", "nur die Oktave", "nur die Prima"], a: 0, h: "Von Linie zu Linie springst du immer zwei Stufen weiter: 1, 3, 5, 7 …", x: "Linie zu Linie (oder Zwischenraum zu Zwischenraum) ergibt ungerade Zahlen: Terz, Quinte, Septime." },
    { t: "mc", q: "Eine Note steht auf einer Linie, die andere im Zwischenraum. Welche Intervalle kommen in Frage?", o: ["Sekunde, Quarte, Sexte oder Oktave", "Terz, Quinte oder Septime", "nur die Prima", "nur die Terz"], a: 0, h: "Linie und Zwischenraum wechseln sich ab: 1 Linie, 2 Zwischenraum, 3 Linie …", x: "Linie zu Zwischenraum ergibt gerade Zahlen: Sekunde, Quarte, Sexte, Oktave." },
    { t: "tf", q: "Beim Zählen im Notenbild zählt man nur die Linien, nicht die Zwischenräume.", a: false, h: "Jede Stufe zählt: Linie, Zwischenraum, Linie …", x: "Falsch: Linien und Zwischenräume zählen beide." }
  ],
  schreiben: [
    { t: "tf", q: "Wenn ich eine Terz abwärts notieren soll, zähle ich von der gegebenen Note nach unten: 1, 2, 3.", a: true, h: "Abwärts heißt: nach unten zählen.", x: "Richtig: Die gegebene Note ist die 1, dann zählst du nach unten weiter." }
  ],
  tasten: [
    { t: "mc", q: "Was ist ein Halbtonschritt?", o: ["der Schritt zur direkt benachbarten Taste (auch schwarz)", "der Schritt über eine weiße Taste hinweg", "der Abstand c bis c′", "eine halbe Note"], a: 0, h: "Es ist der kleinste Abstand auf der Klaviatur.", x: "Ein Halbtonschritt ist der kleinste Schritt: von einer Taste zur direkt nächsten." },
    { t: "mc", q: "Zwischen welchen weißen Tasten liegt keine schwarze Taste?", o: ["e–f und h–c", "c–d und f–g", "d–e und a–h", "g–a und c–d"], a: 0, h: "Schau dir die Klaviatur an: Wo fehlen die schwarzen Tasten?", x: "e–f und h–c sind natürliche Halbtonschritte." },
    { t: "mc", q: "Wie viele Halbtöne hat ein Ganztonschritt?", o: ["2", "1", "3", "4"], a: 0, h: "Ganz = zwei Hälften.", x: "Ein Ganzton besteht aus 2 Halbtönen, zum Beispiel c–cis–d." },
    { t: "tf", q: "c–d ist ein Ganztonschritt.", a: true, h: "Zwischen c und d liegt eine schwarze Taste.", x: "Richtig: c → cis → d sind 2 Halbtöne." },
    { t: "tf", q: "e–f ist ein Ganztonschritt.", a: false, h: "Liegt zwischen e und f eine schwarze Taste?", x: "Falsch: e–f ist ein Halbtonschritt, da liegt keine schwarze Taste dazwischen." },
    { t: "mc", q: "Wie viele Halbtöne hat eine Oktave?", o: ["12", "8", "7", "10"], a: 0, h: "Zähle alle Tasten von c bis zum nächsten c, schwarze mit.", x: "12 Halbtöne: 7 weiße und 5 schwarze Tasten bis zum nächsten c." },
    { t: "mc", q: "Wie heißt der Ton eine schwarze Taste über f?", o: ["fis", "fes", "g", "es"], a: 0, h: "Ein Kreuz (♯) erhöht um einen Halbton und hängt „-is“ an.", x: "f um einen Halbton erhöht heißt fis." },
    { t: "mc", q: "Wie heißt h um einen Halbton erniedrigt?", o: ["b", "hes", "his", "as"], a: 0, h: "Das ist eine deutsche Besonderheit.", x: "h erniedrigt heißt b. Sonst hängt man „-es“ an: e → es, a → as." }
  ],
  arten: [
    { t: "mc", q: "Welche Intervalle sind „rein“?", o: ["Prima, Quarte, Quinte, Oktave", "Sekunde, Terz, Sexte, Septime", "nur die Oktave", "alle Intervalle"], a: 0, h: "Es sind die 1, 4, 5 und 8.", x: "Rein sind Prima, Quarte, Quinte und Oktave." },
    { t: "mc", q: "Welche Intervalle gibt es „groß“ und „klein“?", o: ["Sekunde, Terz, Sexte, Septime", "Prima, Quarte, Quinte, Oktave", "nur die Terz", "Quarte und Quinte"], a: 0, h: "Es sind die 2, 3, 6 und 7.", x: "Groß oder klein: Sekunde, Terz, Sexte und Septime." },
    { t: "mc", q: "Wie viele Halbtöne hat eine große Terz?", o: ["4", "3", "5", "2"], a: 0, h: "c–e: c, cis, d, dis, e. Wie viele Schritte?", x: "Große Terz = 4 Halbtöne (c–e). Kleine Terz = 3 Halbtöne (e–g)." },
    { t: "mc", q: "Wie viele Halbtöne hat eine kleine Terz?", o: ["3", "4", "2", "5"], a: 0, h: "Klein ist einen Halbton weniger als groß (4).", x: "Kleine Terz = 3 Halbtöne, zum Beispiel e–g oder a–c." },
    { t: "mc", q: "Wie viele Halbtöne hat eine reine Quinte?", o: ["7", "5", "6", "8"], a: 0, h: "c–g: Zähle alle Tasten dazwischen mit.", x: "Reine Quinte = 7 Halbtöne, zum Beispiel c–g." },
    { t: "mc", q: "Wie viele Halbtöne hat eine kleine Sekunde?", o: ["1", "2", "0", "3"], a: 0, h: "Das ist der kleinste Schritt überhaupt.", x: "Kleine Sekunde = 1 Halbton, zum Beispiel e–f oder h–c." },
    { t: "tf", q: "Es gibt eine „große Quinte“.", a: false, h: "Die Quinte gehört zu den reinen Intervallen.", x: "Falsch: Die Quinte ist rein. Groß und klein gibt es nur bei Sekunde, Terz, Sexte und Septime." },
    { t: "mc", q: "Wie viele Halbtöne hat eine reine Quarte?", o: ["5", "4", "6", "7"], a: 0, h: "c–f: c, cis, d, dis, e, f.", x: "Reine Quarte = 5 Halbtöne, zum Beispiel c–f." },
    { t: "mc", q: "Was ist der Unterschied zwischen großer und kleiner Sekunde?", o: ["genau ein Halbton", "eine ganze Stufe", "die große ist lauter", "es gibt keinen"], a: 0, h: "Groß und klein unterscheiden sich immer um gleich viel.", x: "Große Sekunde = 2 Halbtöne, kleine Sekunde = 1 Halbton. Der Unterschied ist ein Halbton." }
  ],
  hoeren: [
    { t: "mc", q: "Mit welchem Merklied kannst du dir die Quinte merken?", o: ["Morgen kommt der Weihnachtsmann", "Alle meine Entchen", "O Tannenbaum", "Somewhere Over the Rainbow"], a: 0, h: "Mor-gen kommt: Das ist ein großer, heller Sprung.", x: "„Morgen kommt der Weihnachtsmann“ beginnt mit einer Quinte." },
    { t: "mc", q: "„Alle meine Entchen“ beginnt mit welchem Intervall?", o: ["große Sekunde", "Terz", "Quarte", "Oktave"], a: 0, h: "Al-le: Das ist nur ein kleiner Schritt.", x: "Al-le meine Entchen: c–d = große Sekunde." },
    { t: "mc", q: "Welches Merklied passt zur Oktave?", o: ["Somewhere Over the Rainbow", "O Tannenbaum", "Oh When the Saints", "Jingle Bells"], a: 0, h: "Some-where: ein riesiger Sprung nach oben.", x: "„Somewhere Over the Rainbow“ beginnt mit einer Oktave." },
    { t: "mc", q: "„O Tannenbaum“ beginnt mit welchem Intervall?", o: ["Quarte", "Quinte", "Terz", "Sexte"], a: 0, h: "O Tan-nen-baum: Der Sprung ist kleiner als bei „Morgen kommt der Weihnachtsmann“.", x: "„O Tannenbaum“ beginnt mit einer Quarte." }
  ],
  wirkung: [
    { t: "mc", q: "Was bedeutet „Konsonanz“?", o: ["ein Zusammenklang, der ruhig und wohlklingend wirkt", "ein Zusammenklang, der sich reibt", "ein besonders lauter Ton", "ein Ton ohne Vorzeichen"], a: 0, h: "con-sonare (lateinisch) = zusammen klingen.", x: "Konsonanz: Die Töne verschmelzen, der Klang wirkt ruhig." },
    { t: "mc", q: "Was bedeutet „Dissonanz“?", o: ["ein Zusammenklang, der reibt und Spannung erzeugt", "ein besonders schöner Zusammenklang", "zwei gleiche Töne", "ein sehr leiser Klang"], a: 0, h: "dis = auseinander.", x: "Dissonanz: Die Töne reiben sich, der Klang will sich auflösen." },
    { t: "sort", q: "Sortiere: Klingen diese Intervalle eher konsonant oder dissonant?", bins: ["konsonant", "dissonant"], l: ["Oktave", "kleine Sekunde", "Quinte", "große Septime", "große Terz", "Tritonus"], a: [0, 1, 0, 1, 0, 1], h: "Sekunden, Septimen und der Tritonus reiben sich.", x: "Konsonant: Oktave, Quinte, Terz. Dissonant: Sekunde, Septime, Tritonus." },
    { t: "sort", q: "Sortiere: konsonant oder dissonant?", bins: ["konsonant", "dissonant"], l: ["große Sexte", "große Sekunde", "Prima", "kleine Septime", "kleine Terz"], a: [0, 1, 0, 1, 0], h: "Terzen und Sexten klingen voll und warm.", x: "Konsonant: Sexte, Prima, Terz. Dissonant: Sekunde, Septime." },
    { t: "mc", q: "Ein Werbejingle soll freundlich und eingängig klingen. Welche Intervalle passen am besten?", o: ["Terzen und Quinten", "kleine Sekunden und Tritoni", "nur Septimen", "nur Dissonanzen"], a: 0, h: "Freundlich = ruhig und wohlklingend.", x: "Konsonanzen wie Terzen und Quinten wirken freundlich. Das nutzt die Werbung." },
    { t: "mc", q: "In der Filmmusik zu „Der weiße Hai“ wiederholt sich ein Intervall ganz bedrohlich. Welches?", o: ["kleine Sekunde", "Oktave", "Quinte", "große Terz"], a: 0, h: "Ein ganz enger, reibender Abstand.", x: "Die kleine Sekunde (e–f, e–f …) erzeugt Spannung und Gefahr." },
    { t: "mc", q: "Der Tritonus hatte früher einen Spitznamen. Welchen?", o: ["„Teufel in der Musik“", "„König der Töne“", "„Engelsklang“", "„Glockenton“"], a: 0, h: "Er klingt sehr spannungsvoll und unheimlich.", x: "Lateinisch „diabolus in musica“, der Teufel in der Musik." },
    { t: "tf", q: "Dissonanzen sind „falsch“ und kommen in guter Musik nicht vor.", a: false, h: "Ohne Spannung wäre Musik langweilig.", x: "Falsch: Dissonanzen erzeugen Spannung. Komponisten setzen sie ganz gezielt ein." },
    { t: "mc", q: "Welches Intervall klingt am stärksten „verschmelzend“, fast wie ein einziger Ton?", o: ["Oktave", "kleine Sekunde", "große Septime", "Tritonus"], a: 0, h: "Der obere Ton hat denselben Namen wie der untere.", x: "Die Oktave verschmilzt am stärksten: Der obere Ton schwingt genau doppelt so schnell." }
  ]
};
Object.entries(FACTS).forEach(([st, arr]) => arr.forEach((t, i) => { t.st = st; t.id = st + "-f" + i; t.skill = "wissen"; }));

/* ---------- Generatoren ---------- */
let GEN = 0; const gid = p => p + "-" + Date.now().toString(36) + "-" + (GEN++);
function stepList(n1, n2) {
  const up = n1.d <= n2.d, out = [];
  for (let d = n1.d; up ? d <= n2.d : d >= n2.d; d += up ? 1 : -1) out.push(LETTERS[mod(d, 7)]);
  return out.map((l, i) => `${i === 0 ? noteName(n1) : i === out.length - 1 ? noteName(n2) : l}(${i + 1})`).join(" ");
}
// Notennamen zählen (ohne Notenbild)
function genLetters() {
  const num = randInt(2, 8), lo = randInt(0, 6), n1 = { d: lo, a: 0 }, n2 = { d: lo + num - 1, a: 0 };
  const wrong = shuffle([1, 2, 3, 4, 5, 6, 7, 8].filter(k => k !== num && Math.abs(k - num) <= 2)).slice(0, 3);
  const opts = shuffle([num].concat(wrong));
  return { id: gid("namen-l"), st: "namen", skill: "wissen", t: "mc", q: `Welches Intervall liegt zwischen <b>${noteName(n1)}</b> und dem nächsthöheren <b>${noteName(n2)}</b>?`, o: opts.map(k => NUMNAMES[k - 1]), a: opts.indexOf(num),
    h: "Zähle die Notennamen mit dem ersten Ton: c d e f g a h c …", x: `${stepList(n1, n2)} = ${num} Stufen = <b>${NUMNAMES[num - 1]}</b>.` };
}
function genStaffName(o = {}) {
  const num = o.num || pick(o.nums || [2, 3, 4, 5, 6, 7, 8]);
  const mode = o.mode || (Math.random() < .3 ? "harm" : "mel");
  const dir = mode === "harm" ? 1 : (o.dir || (Math.random() < .7 ? 1 : -1));
  const lo = randInt(0, 11 - (num - 1));
  const n1 = { d: dir > 0 ? lo : lo + num - 1, a: 0 }, n2 = { d: dir > 0 ? lo + num - 1 : lo, a: 0 };
  return { id: gid("noten"), st: "noten", skill: "noten", t: "name", notes: [n1, n2], mode, a: num,
    q: mode === "harm" ? "Welches Intervall siehst du? Die Töne erklingen gleichzeitig." : `Welches Intervall siehst du? Es geht <b>${dir > 0 ? "aufwärts" : "abwärts"}</b>.`,
    h: "Die erste Note ist 1. Zähle jede Linie und jeden Zwischenraum bis zur zweiten Note.", x: `${stepList(n1, n2)} = <b>${NUMNAMES[num - 1]}</b>.` };
}
function genPlace(o = {}) {
  const num = o.num || pick(o.nums || [2, 3, 4, 5, 6, 7, 8]), dir = o.dir || 1;
  let base;
  do { base = randInt(0, 10); } while (base + dir * (num - 1) < -1 || base + dir * (num - 1) > 12);
  const n1 = { d: base, a: 0 }, target = base + dir * (num - 1);
  return { id: gid("schreiben"), st: "schreiben", skill: "noten", t: "place", base: n1, a: target, num, dir,
    q: `Notiere eine <b>${NUMNAMES[num - 1]} ${dir > 0 ? "aufwärts" : "abwärts"}</b> von ${noteName(n1, true)}.`,
    h: `Die Note ${noteName(n1)} ist die 1. Zähle ${dir > 0 ? "nach oben" : "nach unten"} bis ${num}.`, x: `${stepList(n1, { d: target, a: 0 })}: Die zweite Note ist <b>${noteName({ d: target, a: 0 }, true)}</b>.` };
}
function genKCount(o = {}) {
  const semis = o.semis != null ? o.semis : pick(o.set || [1, 2, 3, 4, 5, 7]);
  let k1; do { k1 = randInt(60, 71); } while ((o.white && isBlack(k1)) || k1 + semis > 83 || (o.white && isBlack(k1 + semis)));
  const k2 = k1 + semis, steps = []; for (let m = k1; m <= k2; m++) steps.push(m);
  return { id: gid("tasten-k"), st: "tasten", skill: "halbton", t: "kcount", k1, k2, a: semis,
    q: `Wie viele <b>Halbtonschritte</b> liegen zwischen den beiden markierten Tasten?`, h: "Zähle jeden Schritt zur direkt nächsten Taste. Schwarze Tasten zählen mit.",
    x: `${steps.map(midiName).join(" → ")}: <b>${semis} Halbtöne</b>.` };
}
const KTAP = [[1, "einen Halbton"], [2, "einen Ganzton"], [3, "eine kleine Terz"], [4, "eine große Terz"], [5, "eine reine Quarte"], [7, "eine reine Quinte"]];
function genKTap(o = {}) {
  const [semis, label] = o.pair || pick(KTAP);
  let k1; do { k1 = pick([60, 62, 64, 65, 67, 69, 71]); } while (k1 + semis > 83);
  return { id: gid("tasten-t"), st: "tasten", skill: "halbton", t: "ktap", k1, a: k1 + semis, semis,
    q: `Tippe die Taste, die <b>${label}</b>${o.help && semis > 1 ? ` (${semis} Halbtöne)` : ""} über <b>${midiName(k1)}</b> liegt.`, h: `${label.replace(/^eine?n? /, "")}: ${semis} Halbtonschritte. Zähle von ${midiName(k1)} aus jede Taste.`,
    x: `${Array.from({ length: semis + 1 }, (_, i) => midiName(k1 + i)).join(" → ")}: Die Taste heißt <b>${KEY_NAMES[mod(k1 + semis, 12)]}</b>.` };
}
// Intervall mit Art bestimmen
const QPOOL_EASY = ["c e", "e g", "d f", "f a", "g h", "a c", "h d", "c d", "e f", "h c", "a h", "c g", "d a", "e h", "c f", "d g", "e a", "c a", "e c", "d h", "a f", "c h", "d c", "g f", "f e", "c c"];
const QPOOL_ACC = ["c es", "d fis", "g b", "a cis", "e gis", "f as", "c as", "c b", "f b", "e fis", "d b", "g es", "es g", "b d", "fis a", "c fis"];
function genQuality(o = {}) {
  const [n1, n2] = pairOf(...pick(o.acc ? QPOOL_ACC : QPOOL_EASY).split(" "));
  const iv = intervalOf(n1, n2), right = fullName(iv.num, iv.q);
  const cands = new Set();
  if (PERFECT.includes(iv.num)) { if (iv.num !== 1 && iv.num !== 8) cands.add(fullName(iv.num, iv.q === "rein" ? "übermäßig" : "rein")); }
  else cands.add(fullName(iv.num, iv.q === "groß" ? "klein" : "groß"));
  [iv.num - 1, iv.num + 1].filter(k => k >= 2 && k <= 7).forEach(k => cands.add(fullName(k, PERFECT.includes(k) ? "rein" : pick(["groß", "klein"]))));
  if (!PERFECT.includes(iv.num)) cands.add("reine " + NUMNAMES[iv.num - 1]);
  for (const k of shuffle([2, 3, 4, 5, 6, 7])) { if (cands.size >= 5) break; cands.add(fullName(k, PERFECT.includes(k) ? "rein" : pick(["groß", "klein"]))); }
  const wrong = shuffle([...cands].filter(c => c !== right)).slice(0, 3);
  const opts = shuffle([right].concat(wrong));
  const mode = o.mode || (Math.random() < .5 ? "harm" : "mel");
  const steps = []; for (let m = midiOf(n1); m <= midiOf(n2); m++) steps.push(m);
  return { id: gid("arten"), st: "arten", skill: "halbton", t: "mc", q: `Bestimme das Intervall genau: <b>${noteName(n1)} – ${noteName(n2)}</b>`, o: opts, a: opts.indexOf(right),
    vis: { staff: { notes: [n1, n2], mode }, keys: o.keys ? { marks: { [midiOf(n1)]: "a", [midiOf(n2)]: "b" } } : null, play: [midiOf(n1), midiOf(n2), mode] },
    how: { keys: { marks: { [midiOf(n1)]: "a", [midiOf(n2)]: "b" }, steps } },
    h: "Erst Stufen zählen (Name), dann Halbtöne zählen (Art). Die Klaviatur hilft.", x: `${stepList(n1, n2)} = ${NUMNAMES[iv.num - 1]}. ${steps.length - 1} Halbtöne = <b>${right}</b>.` };
}
// Hören
const EAR_SETS = [[0, 7, 12], [2, 4, 7], [5, 7, 12], [2, 7, 12], [4, 7, 9], [2, 4, 5, 7], [5, 7, 9, 12], [3, 4, 7, 12], [2, 5, 9, 12], [1, 2, 4, 7]];
function earLabel(s, simple) { const b = BYSEMI[s]; return simple && b.q !== "übermäßig" ? NUMNAMES[b.num - 1] : b.label; }
function genEar(o = {}) {
  const set = o.set || pick(EAR_SETS), s = pick(set), simple = o.simple !== false && !set.some(k => [1, 3, 8, 10, 11, 6].includes(k));
  const mode = o.mode || (Math.random() < .25 ? "harm" : "mel");
  const dir = mode === "mel" && o.down ? -1 : 1;
  const base = dir > 0 ? randInt(55, 67) : randInt(67, 76), m2 = base + dir * s;
  const opts = set.map(k => earLabel(k, simple));
  return { id: gid("hoeren"), st: "hoeren", skill: "hoeren", t: "mc", q: `Hör genau hin: Welches Intervall erklingt?${mode === "harm" ? " (gleichzeitig)" : dir < 0 ? " (abwärts)" : ""}`, o: opts, a: set.indexOf(s), autoplay: true,
    vis: { play: [base, m2, mode] }, h: "Denk an die Merklieder: " + set.map(k => `${earLabel(k, simple)}: ${BYSEMI[k].up}`).join(" · "),
    x: `Das war eine <b>${BYSEMI[s].label}</b>. Merklied: ${BYSEMI[s].up}.` };
}
function genEarDir() {
  const r = rnd(3), s = pick([2, 3, 4, 5, 7, 9]), base = randInt(60, 67);
  const m2 = r === 0 ? base + s : r === 1 ? base - s : base;
  return { id: gid("hoeren-r"), st: "hoeren", skill: "hoeren", t: "mc", q: "Geht das Intervall nach oben, nach unten oder bleibt der Ton gleich?", o: ["aufwärts", "abwärts", "gleich (Prima)"], a: r, autoplay: true,
    vis: { play: [base, m2, "mel"] }, h: "Sing die beiden Töne leise nach. Geht deine Stimme hoch oder runter?", x: `Das Intervall ging ${["aufwärts", "abwärts", "nirgendwohin: zweimal derselbe Ton, also eine Prima"][r]}.` };
}
function genEarTerz() {
  const big = Math.random() < .5, base = randInt(57, 67);
  return { id: gid("hoeren-t"), st: "hoeren", skill: "hoeren", t: "mc", q: "Große oder kleine Terz? Die große klingt hell und fröhlich, die kleine etwas dunkler und trauriger.", o: ["große Terz", "kleine Terz"], a: big ? 0 : 1, autoplay: true,
    vis: { play: [base, base + (big ? 4 : 3), "harm"] }, h: "Große Terz: „Oh When the Saints“. Kleine Terz: „Kuckuck, Kuckuck“ (abwärts).", x: `Das war eine <b>${big ? "große" : "kleine"} Terz</b> (${big ? 4 : 3} Halbtöne).` };
}
function genEarCons() {
  const s = pick([1, 2, 3, 4, 6, 7, 9, 10, 11, 12]), cons = CONSONANT.includes(s), base = randInt(55, 64);
  return { id: gid("wirkung-h"), st: "wirkung", skill: "hoeren", t: "mc", q: "Hör dir den Zusammenklang an. Klingt er eher konsonant oder dissonant?", o: ["konsonant (ruhig, verschmelzend)", "dissonant (reibend, spannungsvoll)"], a: cons ? 0 : 1, autoplay: true,
    vis: { play: [base, base + s, "harm"] }, h: "Reiben sich die Töne, als ob sie wackeln? Dann ist es dissonant.", x: `Das war eine <b>${BYSEMI[s].label}</b>, sie klingt ${cons ? "konsonant" : "dissonant"}.` };
}
const take = (arr, n) => shuffle(arr).slice(0, n);

/* ---------- Aufgaben einer Station ---------- */
function stationTasks(id) {
  const F = FACTS[id] || [];
  switch (id) {
    case "begriff": { const gap = F.find(t => t.t === "gap"); return shuffle(take(F.filter(t => t !== gap), 7)).concat([gap]); }
    case "namen": return [F[0], genLetters(), F[1], genLetters(), ...take(F.slice(3), 2), F[2], genLetters()];
    case "noten": return [genStaffName({ nums: [2, 3], dir: 1, mode: "mel" }), genStaffName({ nums: [3, 4, 5], dir: 1, mode: "mel" }), take(F.slice(0, 2), 1)[0],
      genStaffName({ nums: [5, 6, 8], dir: 1 }), genStaffName({ nums: [2, 3, 4], dir: -1, mode: "mel" }), genStaffName({ nums: [3, 5, 6], mode: "harm" }), genStaffName({ nums: [6, 7, 8] }), genStaffName({ nums: [4, 5, 7], dir: -1, mode: "mel" })];
    case "schreiben": return [genPlace({ nums: [2, 3] }), genPlace({ nums: [3, 4] }), genPlace({ nums: [5] }), F[0], genPlace({ nums: [2, 3], dir: -1 }), genPlace({ nums: [6, 7, 8] }), genPlace({ nums: [4, 5], dir: -1 }), genPlace({ nums: [6, 7] })];
    case "tasten": return [F[0], F[1], genKCount({ set: [1, 2], white: true }), F[2], genKCount({ set: [3, 4, 5] }), genKTap({ pair: pick(KTAP.slice(0, 2)), help: true }), take(F.slice(3), 1)[0], genKTap({ pair: pick(KTAP.slice(2)), help: true })];
    case "arten": return [F[0], F[1], take(F.slice(2, 6), 1)[0], genQuality({ keys: true }), genQuality({ keys: true }), take(F.slice(6), 1)[0], genQuality({ keys: true }), genQuality({ keys: true, acc: true })];
    case "hoeren": return [genEarDir(), genEar({ set: [0, 7, 12] }), take(F, 1)[0], genEar({ set: pick([[2, 4, 7], [2, 7, 12]]) }), genEar({ set: pick([[5, 7, 12], [4, 7, 9]]) }), genEarTerz(), genEar({ set: pick([[2, 4, 5, 7], [5, 7, 9, 12]]) }), genEar({ set: [0, 7, 12], mode: "harm" })];
    case "wirkung": return [F[0], F[1], genEarCons(), F[2], genEarCons(), ...take(F.slice(4), 2), F[3]];
  }
  return [];
}
/* ---------- Faktenblitz: 10 schnelle Wissensfragen ---------- */
function blitzTasks() {
  const pool = [].concat(...Object.values(FACTS)).filter(t => ["mc", "tf"].includes(t.t) && !t.vis);
  return shuffle(take(pool, 8).concat([genLetters(), genLetters()]));
}
/* ---------- Bossfight: drei Phasen ---------- */
function bossTasks() {
  const fact = st => pick(FACTS[st].filter(t => ["mc", "tf", "gap"].includes(t.t)));
  return [
    fact("begriff"), genLetters(), fact("arten"),
    genStaffName({ nums: [3, 4, 5, 6], dir: -1, mode: "mel" }), genPlace({ nums: [4, 5, 6, 7], dir: pick([1, -1]) }), genKCount({ set: [3, 4, 5, 7, 9] }), genStaffName({ nums: [2, 5, 7], mode: "harm" }),
    genQuality({ mode: "harm" }), genEar({ set: pick([[2, 4, 5, 7], [5, 7, 9, 12], [3, 4, 7, 12]]) }), genQuality({ acc: true }), fact("wirkung"), genEarTerz(), genEar({ set: pick([[0, 7, 12], [4, 7, 9]]), mode: "harm" }), genEarCons()
  ].map(t => Object.assign({}, t));
}
