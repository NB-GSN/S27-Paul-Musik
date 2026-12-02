/* ============ AUSWERTUNG UND LERNZETTEL ============ */
const TOPIC_TIPS = {
  begriff: "Erkläre jemandem in zwei Sätzen, was ein Intervall ist und was melodisch und harmonisch bedeutet.",
  namen: "Sag die acht Namen laut von 1 bis 8 auf und denk an die Eselsbrücken: Quartett, Quintett, September, Oktopus.",
  noten: "Nimm dein Musikheft und zähle bei fünf Intervallen Linie und Zwischenraum mit dem Finger ab. Die erste Note ist immer 1.",
  schreiben: "Male ein Notensystem und schreibe zu einem Ton eine Terz, Quinte und Oktave dazu, aufwärts und abwärts.",
  tasten: "Male dir eine kleine Klaviatur auf einen Zettel. Markiere e–f und h–c. Dort fehlt die schwarze Taste.",
  arten: "Lerne die Halbtonzahlen: kleine Terz 3, große Terz 4, Quarte 5, Quinte 7, Oktave 12. Erst Stufen zählen, dann Halbtöne.",
  hoeren: "Geh ins Hörlabor und spiel jedes Intervall dreimal ab. Sing dabei das passende Merklied leise mit.",
  wirkung: "Merke: Konsonanz = ruhig und verschmelzend (Oktave, Quinte, Terz, Sexte). Dissonanz = reibend (Sekunde, Septime, Tritonus)."
};
const SKILL_TIPS = {
  wissen: "Spiel zwei Runden Faktenblitz und lies dir den Lernzettel einmal laut vor.",
  noten: "Zähle im Notenbild immer mit dem Finger: Linie, Zwischenraum, Linie … und vergiss die erste Note nicht.",
  halbton: "Zeichne die Klaviatur in den Test, wenn es erlaubt ist (zum Beispiel am Rand). Dann kannst du Halbtöne einfach abzählen.",
  hoeren: "Hör im Hörlabor jedes Intervall mehrmals. Verbinde es mit einem Merklied, das du wirklich kennst."
};
function gradeOf(p) {
  if (p >= .87) return { n: "1", w: "sehr gut" };
  if (p >= .73) return { n: "2", w: "gut" };
  if (p >= .59) return { n: "3", w: "befriedigend" };
  if (p >= .45) return { n: "4", w: "ausreichend" };
  if (p >= .18) return { n: "5", w: "mangelhaft" };
  return { n: "6", w: "ungenügend" };
}
function buildReport(won, results, jokersUsed) {
  const right = results.filter(r => r.ok).length, n = results.length, p = n ? right / n : 0;
  const topics = {}, skills = {};
  results.forEach(r => {
    const tp = r.t.st, sk = r.t.skill || "wissen";
    topics[tp] = topics[tp] || { ok: 0, n: 0 }; topics[tp].n++; if (r.ok) topics[tp].ok++;
    skills[sk] = skills[sk] || { ok: 0, n: 0 }; skills[sk].n++; if (r.ok) skills[sk].ok++;
  });
  // Bossaufgaben zählen doppelt, dazu kommen die Ergebnisse aus den Lagern
  const rows = STATIONS.map(s => {
    const b = topics[s.id] || { ok: 0, n: 0 }, h = S.stats[s.id] || { answered: 0, correct: 0 };
    const tot = b.n * 2 + h.answered, ok = b.ok * 2 + h.correct;
    return { id: s.id, p: tot ? ok / tot : null, b };
  });
  const strong = rows.filter(r => r.p != null && r.p >= .8).map(r => r.id);
  const weak = rows.filter(r => r.p != null && r.p < .65).sort((a, b) => a.p - b.p).map(r => r.id);
  const weakSkills = Object.entries(skills).filter(([, v]) => v.ok / v.n < .65).map(([k]) => k);
  const strongSkills = Object.entries(skills).filter(([, v]) => v.n >= 2 && v.ok / v.n >= .8).map(([k]) => k);
  return { at: Date.now(), won, right, n, p, grade: gradeOf(p), jokersUsed, skills, rows, strong, weak, weakSkills, strongSkills };
}
const stName = id => (STATIONS.find(s => s.id === id) || {}).topic || id;
function reportHTML(rep) {
  const pct = Math.round(rep.p * 100);
  const lead = rep.p >= .87 ? "Hervorragend! Intervalle sind dein Ding. Damit kannst du entspannt in den Test gehen."
    : rep.p >= .73 ? "Richtig gut! Fast alles sitzt. Schau dir die Punkte unten noch einmal an, dann wird es sehr gut."
    : rep.p >= .59 ? "Solide Grundlage. Ein paar Themen wackeln noch. Übe gezielt die Punkte unten."
    : rep.p >= .45 ? "Du bist auf dem Weg. Nimm dir die Schwächen unten einzeln vor und spiel die passenden Lager noch einmal."
    : "Das war noch schwer. Kein Problem: Lies den Lernzettel, spiel die Lager der Reihe nach und versuch es dann noch einmal.";
  const bar = p => `<span class="pbar"><i style="width:${p == null ? 0 : Math.round(p * 100)}%;background:${p == null ? "var(--line)" : p >= .8 ? "var(--good)" : p >= .65 ? "var(--gold)" : "var(--bad)"}"></i></span>`;
  return `<div class="report">
    <div class="rephead"><div class="grade"><span class="gnum">${rep.grade.n}</span><span class="small">${rep.grade.w}</span></div>
      <div class="stack"><div class="kicker">${new Date(rep.at).toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })} · ${rep.won ? "Boss besiegt" : "Boss nicht besiegt"}</div>
      <p><b>${rep.right} von ${rep.n}</b> Bossaufgaben richtig (${pct} %)${rep.jokersUsed ? `, ${rep.jokersUsed} Joker benutzt` : ""}.</p><p>${lead}</p>
      <p class="small">Die Note ist eine grobe Schätzung nach einer üblichen Notenskala. Der echte Test kann anders aussehen.</p></div></div>
    <h3>Themen</h3>
    <div class="reprows">${rep.rows.map(r => `<div class="reprow"><span>${esc(stName(r.id))}</span>${bar(r.p)}<span class="mono small">${r.p == null ? "–" : Math.round(r.p * 100) + " %"}</span></div>`).join("")}</div>
    <div class="grid2">
      <div class="card soft"><h3>Das kannst du schon</h3>${rep.strong.length || rep.strongSkills.length ? `<ul>${rep.strong.map(id => `<li>${esc(stName(id))}</li>`).join("")}${rep.strongSkills.map(k => `<li>${SKILL[k]}</li>`).join("")}</ul>` : `<p class="small">Spiel die Lager, dann sammeln sich hier deine Stärken.</p>`}</div>
      <div class="card soft"><h3>Das solltest du üben</h3>${rep.weak.length || rep.weakSkills.length ? `<ul>${rep.weak.map(id => `<li><b>${esc(stName(id))}:</b> ${TOPIC_TIPS[id]}</li>`).join("")}${rep.weakSkills.map(k => `<li><b>${SKILL[k]}:</b> ${SKILL_TIPS[k]}</li>`).join("")}</ul>` : `<p>Keine echten Schwächen. Lies am Abend noch einmal den Lernzettel, das reicht.</p>`}</div>
    </div></div>`;
}

/* ---------- Lernzettel ---------- */
function lernzettelHTML() {
  const rep = S.reports[0];
  const name = S.name || "Paul";
  const rows = [
    [1, "rein", "Prima", "c–c", 0, "Jingle Bells", true],
    [2, "klein", "kleine Sekunde", "e–f, h–c", 1, "Der weiße Hai", false],
    [2, "groß", "große Sekunde", "c–d", 2, "Alle meine Entchen", false],
    [3, "klein", "kleine Terz", "e–g, a–c", 3, "Greensleeves · abwärts: Kuckuck", true],
    [3, "groß", "große Terz", "c–e, f–a", 4, "Oh When the Saints", true],
    [4, "rein", "reine Quarte", "c–f", 5, "O Tannenbaum", null],
    [4, "übermäßig", "Tritonus", "f–h", 6, "Maria (West Side Story)", false],
    [5, "rein", "reine Quinte", "c–g", 7, "Morgen kommt der Weihnachtsmann", true],
    [6, "klein", "kleine Sexte", "e–c′", 8, "dunkler als die große Sexte", true],
    [6, "groß", "große Sexte", "c–a", 9, "My Bonnie Is Over the Ocean", true],
    [7, "klein", "kleine Septime", "d–c′", 10, "Somewhere (West Side Story)", false],
    [7, "groß", "große Septime", "c–h", 11, "Oktave minus 1 Halbton", false],
    [8, "rein", "Oktave", "c–c′", 12, "Somewhere Over the Rainbow", true]
  ];
  const personal = rep && (rep.weak.length || rep.weakSkills.length)
    ? `<div class="lz-box lz-personal"><h3>Für dich besonders wichtig</h3><ul>${rep.weak.map(id => `<li>${TOPIC_TIPS[id]}</li>`).join("")}${rep.weakSkills.map(k => `<li>${SKILL_TIPS[k]}</li>`).join("")}</ul></div>` : "";
  return `<article class="lernzettel" id="lernzettel">
    <header class="lz-head"><div><div class="kicker">Lernzettel Musik · Klasse 7</div><h2>Intervalle auf einen Blick</h2></div><div class="lz-for">für ${esc(name)}<br><span class="small">erkämpft am Klangberg</span></div></header>
    <div class="lz-grid">
      <div class="lz-box"><h3>1 · Was ist ein Intervall?</h3><p>Der <b>Abstand zwischen zwei Tönen</b>. Die Namen sind lateinische Ordnungszahlen.</p>
        <p><b>melodisch</b> = nacheinander (nebeneinander notiert)<br><b>harmonisch</b> = gleichzeitig (übereinander notiert)</p>
        <p>Der <b>Anfangston zählt mit</b>: c(1) d(2) e(3) = Terz. Aufwärts und abwärts heißt das Intervall gleich.</p></div>
      <div class="lz-box"><h3>2 · In zwei Schritten bestimmen</h3><ol><li><b>Stufen zählen</b> (Linien und Zwischenräume) → <b>Name</b></li><li><b>Halbtöne zählen</b> (Klaviatur) → <b>Art</b>: rein, groß oder klein</li></ol>
        <p><b>Linien-Trick:</b> Linie–Linie oder Zwischenraum–Zwischenraum = 3, 5, 7 (ungerade). Linie–Zwischenraum = 2, 4, 6, 8 (gerade).</p></div>
    </div>
    <div class="lz-box"><h3>3 · Alle Intervalle bis zur Oktave</h3>
      <div class="lz-tablewrap"><table class="lz-table"><thead><tr><th>Stufen</th><th>Intervall</th><th>Beispiel</th><th class="num">Halbtöne</th><th>Merklied</th><th>Klang</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td><span class="lz-n" style="background:${icol(r[0])}">${r[0]}</span></td><td><b>${r[2]}</b></td><td>${r[3]}</td><td class="num mono">${r[4]}</td><td>${r[5]}</td><td>${r[6] === null ? "dazwischen" : r[6] ? "konsonant" : "dissonant"}</td></tr>`).join("")}
      </tbody></table></div></div>
    <div class="lz-grid">
      <div class="lz-box"><h3>4 · Halbtöne an der Klaviatur</h3>${keyboardSVG({ white: 8, marks: { 64: "a", 65: "b", 71: "a", 72: "b" } })}
        <p><b>e–f</b> und <b>h–c</b> sind Halbtonschritte (keine schwarze Taste dazwischen). Alle anderen Nachbarn unter den weißen Tasten sind Ganztöne (2 Halbtöne).</p>
        <p class="small">♯ erhöht: f → fis. ♭ erniedrigt: e → es, a → as, h → b.</p></div>
      <div class="lz-box"><h3>5 · Rein, groß, klein</h3><p><b>rein:</b> Prima, Quarte, Quinte, Oktave (1, 4, 5, 8)</p><p><b>groß oder klein:</b> Sekunde, Terz, Sexte, Septime (2, 3, 6, 7)</p><p>Groß ist immer <b>1 Halbton größer</b> als klein. Eine „große Quinte“ gibt es nicht.</p>
        <h3>6 · Wirkung</h3><p><b>Konsonanz:</b> ruhig, verschmelzend (Oktave, Quinte, Terzen, Sexten).<br><b>Dissonanz:</b> reibend, spannungsvoll (Sekunden, Septimen, Tritonus).</p></div>
    </div>
    ${personal}
    <div class="lz-box lz-tips"><h3>Im Test</h3><ul><li>Mit dem Bleistift unter jede Stufe eine kleine Zahl schreiben.</li><li>Erst den Namen, dann die Art bestimmen.</li><li>Beim Hören das Merklied leise im Kopf singen.</li><li>Auf ♯ und ♭ achten: Sie ändern die Art, nicht den Namen.</li></ul></div>
  </article>`;
}
