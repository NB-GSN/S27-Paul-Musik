/* ============ SPIELABLAUF ============ */
const LS = "intervall-expedition-v1";
function blank() { return { v: 1, name: "", stars: {}, best: {}, stats: {}, review: [], time: 0, boss: { tries: 0, wins: 0, best: null }, reports: [], unlockAll: false, sound: true, blitz: { best: 0, runs: 0 }, lz: false }; }
let S = (() => { try { const s = JSON.parse(localStorage.getItem(LS)); if (s && s.v === 1) return Object.assign(blank(), s); } catch (e) {} return blank(); })();
function save() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }
function stat(id) { return S.stats[id] || (S.stats[id] = { answered: 0, correct: 0, hints: 0 }); }
const app = document.getElementById("app");
let RUN = null;
const stationOpen = i => S.unlockAll || i === 0 || !!S.stars[STATIONS[i - 1].id];
const allDone = () => STATIONS.every(s => S.stars[s.id]);
const nextOpenIndex = () => { const i = STATIONS.findIndex(s => !S.stars[s.id]); return i < 0 ? 8 : i; };
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();

function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.classList.add("out"), 2200); setTimeout(() => t.remove(), 2700);
}
function view(html) { app.innerHTML = html; window.scrollTo(0, 0); }
function crumbs(extra = "") { return `<nav class="crumbs"><button class="btn ghost small" data-act="home">← Zur Karte</button>${extra}</nav>`; }

/* ---------- Startseite ---------- */
function home() {
  RUN = null;
  const nRev = S.review.length;
  view(`
  <header class="top">
    <div class="stack" style="gap:6px"><div class="kicker">Musik · Klasse 7 · Thema Intervalle</div><h1>Intervall-Expedition</h1>
      <p class="lead">Klettere über acht Lager von der Prima bis zur Oktave auf den Klangberg. Oben wartet der Misston, ein Sturm aus schiefen Tönen.</p></div>
    <div class="topnav"><button class="btn ghost small" data-act="sound">${S.sound ? "🔊 Ton an" : "🔇 Ton aus"}</button><button class="btn ghost small" data-act="parents">Für Eltern</button></div>
  </header>
  ${S.name ? "" : `<section class="card namecard"><label for="nameIn">Wie heißt du, Expeditionsleiter?</label><div class="row"><input id="nameIn" autocomplete="off" placeholder="Dein Vorname" maxlength="20"><button class="btn primary" data-act="name">Los geht's</button></div></section>`}
  <section class="card mapcard">${mapSVG()}<p class="maphint">${allDone() ? "Alle Lager geschafft! Der Gipfel ist offen." : `Nächstes Ziel: Lager ${nextOpenIndex() + 1}, ${esc(STATIONS[nextOpenIndex()].name)}. Tippe auf ein Lager.`}</p></section>
  <section class="stations">${STATIONS.map((s, i) => stationCard(s, i)).join("")}
    <button class="stcard bosscard${allDone() || S.unlockAll ? "" : " locked"}" data-go="boss"><span class="bossicon">${bossSVG(64)}</span><span class="stbody"><span class="stzone">Gipfel · Bossfight</span><span class="stname">Der Misston</span><span class="stplace">${S.boss.wins ? `Besiegt (${S.boss.wins}×). Du kannst ihn erneut herausfordern.` : allDone() || S.unlockAll ? "Bereit für den Kampf?" : "Öffnet sich, wenn alle acht Lager geschafft sind."}</span></span></button>
  </section>
  <section class="tools">
    <button class="tool" data-act="blitz"><b>⚡ Faktenblitz</b><span>10 schnelle Wissensfragen${S.blitz.best ? ` · Rekord ${S.blitz.best}/10` : ""}</span></button>
    <button class="tool" data-act="labor"><b>🎧 Hörlabor</b><span>Alle Intervalle anhören, mit Merkliedern</span></button>
    <button class="tool" data-act="review"${nRev ? "" : " disabled"}><b>🏕 Trainingslager${nRev ? `<span class="badge">${nRev}</span>` : ""}</b><span>${nRev ? "Deine Fehler noch einmal üben" : "Hier landen Aufgaben, die noch nicht saßen"}</span></button>
    <button class="tool${S.lz ? " gold" : ""}" data-act="lz"${S.lz ? "" : " disabled"}><b>📜 Lernzettel</b><span>${S.lz ? "Dein Lernzettel für den Test" : "Belohnung, wenn der Misston besiegt ist"}</span></button>
    ${S.reports.length ? `<button class="tool" data-act="report"><b>📊 Auswertung</b><span>Letzter Bossfight: Note ${S.reports[0].grade.n}</span></button>` : ""}
  </section>
  <p class="foot small">Tipp: Kopfhörer oder Lautsprecher an. Dein Fortschritt wird nur auf diesem Gerät gespeichert.</p>`);
  const ni = document.getElementById("nameIn");
  if (ni) ni.onkeydown = e => { if (e.key === "Enter") setName(); };
}
function setName() { const v = (document.getElementById("nameIn").value || "").trim(); if (!v) return toast("Schreib deinen Namen ins Feld."); S.name = v.slice(0, 20); save(); home(); }
function stationCard(s, i) {
  const open = stationOpen(i), st = S.stars[s.id] || 0;
  return `<button class="stcard${open ? "" : " locked"}" data-go="${s.id}" style="--z:${icol(i + 1)}">
    <span class="stnum">${i + 1}</span><span class="stbody"><span class="stzone">Lager ${i + 1} · ${NUMNAMES[i]}${open ? "" : " · 🔒"}</span><span class="stname">${esc(s.name)}</span><span class="stplace">${esc(s.topic)}</span>${st ? `<span class="ststars" aria-label="${st} von 3 Sternen">${"★".repeat(st)}<span class="off">${"★".repeat(3 - st)}</span></span>` : ""}</span></button>`;
}

/* ---------- Station ---------- */
function stationIntro(id) {
  const i = STATIONS.findIndex(s => s.id === id), s = STATIONS[i];
  view(`${crumbs()}
  <section class="card intro" style="--z:${icol(i + 1)}">
    <div class="introhead"><span class="stnum big">${i + 1}</span><div><div class="kicker">Lager ${i + 1} · ${NUMNAMES[i]}-Lager</div><h2>${esc(s.name)}: ${esc(s.topic)}</h2></div></div>
    <div class="lesson stack">${LESSONS[id]()}</div>
    <div class="bubble-row">${tonioSVG(70)}<p class="bubble">${["Hier fängt alles an. Lies dir die Karte durch, dann kommen 8 Aufgaben.", "Namen lernen geht schnell, wenn du die Eselsbrücken benutzt!", "Finger raus und mitzählen. Die erste Note ist immer 1!", "Jetzt bist du der Komponist. Du setzt die Noten selbst.", "Die Klaviatur ist dein Lineal. Tipp ruhig auf die Tasten!", "Hier wird es knifflig. Zwei Schritte: Stufen, dann Halbtöne.", "Ohren auf! Du kannst jede Aufgabe so oft anhören, wie du willst.", "Letztes Lager vor dem Gipfel. Wie klingen die Intervalle?"][i]}</p></div>
    <div class="row"><button class="btn primary big" data-act="start" data-id="${id}">Aufgaben starten</button>${S.stars[id] ? `<span class="small">Bisher: ${"★".repeat(S.stars[id])} · beste Runde ${S.best[id] || 0}/8</span>` : ""}</div>
  </section>`);
}
function startRun(mode, tasks, extra = {}) {
  RUN = Object.assign({ mode, tasks, i: 0, results: [], hint: false }, extra);
  showTask();
}

/* ---------- Aufgabe ---------- */
function runHead() {
  const n = RUN.tasks.length, i = RUN.i;
  if (RUN.mode === "boss") {
    const B = RUN.boss;
    return `<section class="bossbar card"><div class="bossfig ${RUN.anim || ""}">${bossSVG(120)}</div>
      <div class="stack" style="gap:8px;flex:1"><div class="row between"><b>Der Misston</b><span class="mono small">${B.hp}/${B.max}</span></div>
      <div class="hpbar"><i style="width:${B.hp / B.max * 100}%"></i></div>
      <div class="row between"><span class="hearts" aria-label="${B.hearts} Herzen">${"♥".repeat(B.hearts)}<span class="lost">${"♥".repeat(B.heartsMax - B.hearts)}</span></span><span class="small">Joker: ${"🃏".repeat(B.jokers) || "keine"}</span></div>
      <p class="taunt">${esc(RUN.taunt || "")}</p></div></section>`;
  }
  const title = RUN.mode === "station" ? STATIONS.find(s => s.id === RUN.st).name : RUN.mode === "blitz" ? "⚡ Faktenblitz" : "🏕 Trainingslager";
  return `<div class="runhead"><button class="btn ghost small" data-act="quit">← Abbrechen</button><div class="stack" style="gap:4px;flex:1;min-width:0"><div class="row between"><b>${esc(title)}</b><span class="mono small">${i + 1} / ${n}</span></div>
    <div class="dots">${RUN.tasks.map((_, k) => `<i class="${k < i ? (RUN.results[k].ok ? "ok" : "no") : k === i ? "cur" : ""}"></i>`).join("")}</div></div></div>`;
}
function showTask() {
  const t = RUN.tasks[RUN.i]; RUN.hint = false; RUN.anim = "";
  view(`${runHead()}<section class="card task" id="task"><div class="row between taskhead"><div class="kicker">${esc(STATIONS.find(s => s.id === t.st).topic)}</div><button class="btn ghost small" data-act="hint">${RUN.mode === "boss" ? `🃏 Joker: Tipp (${RUN.boss.jokers})` : "💡 Tipp"}</button></div><h2 class="q">${t.t === "gap" ? "Fülle die Lücken." : t.t === "tf" ? "Richtig oder falsch?" : t.q}</h2>${t.t === "tf" ? `<p class="tfq">${esc(t.q)}</p>` : ""}
    <div class="hintbox" hidden></div>${visHTML(t)}<div class="answer"></div>
    <div class="feedback" hidden></div></section>`);
  const el = document.getElementById("task");
  renderTask(t, el, v => answer(t, el, v));
  if (t.autoplay && t.vis && t.vis.play) setTimeout(() => playInterval(...t.vis.play), 250);
  if (RUN.mode === "boss" && RUN.boss.jokers === 0) el.querySelector('[data-act="hint"]').disabled = true;
}
function giveHint() {
  const el = document.getElementById("task"); if (!el || el.classList.contains("answered") || RUN.hint) return;
  if (RUN.mode === "boss") { if (!RUN.boss.jokers) return; RUN.boss.jokers--; RUN.boss.used++; }
  RUN.hint = true; const hb = el.querySelector(".hintbox"); hb.hidden = false; hb.innerHTML = `<b>Tipp:</b> ${RUN.tasks[RUN.i].h}`;
  el.querySelector('[data-act="hint"]').disabled = true;
}
function answer(t, el, v) {
  const ok = checkTask(t, v);
  markTask(t, el, v, ok);
  RUN.results.push({ t, ok, hint: RUN.hint });
  if (RUN.mode !== "boss") { const s = stat(t.st); s.answered++; if (ok) s.correct++; if (RUN.hint) s.hints++; }
  if (!ok) { if (!S.review.some(r => r.id === t.id)) S.review.unshift(JSON.parse(JSON.stringify(t))); S.review = S.review.slice(0, 40); }
  else if (RUN.mode === "review") S.review = S.review.filter(r => r.id !== t.id);
  save();
  sfx(ok ? "good" : "bad");
  let bossLine = "";
  if (RUN.mode === "boss") {
    const B = RUN.boss;
    if (ok) { B.hp = Math.max(0, B.hp - 1); RUN.anim = "hit"; RUN.taunt = pick(["Autsch! Das klang ja richtig sauber!", "Grrr … eine reine Quinte tut mir weh!", "Woher kennst du das?", "Hör auf, so richtig zu zählen!", "Meine schiefen Töne werden schwächer …"]); setTimeout(() => sfx("hit"), 350); }
    else { B.hearts--; RUN.anim = "laugh"; RUN.taunt = pick(["Ha! Das war schief!", "Falsch gezählt, falsch gezählt!", "Reib, reib, kleine Sekunde!", "Noch so ein Fehler und der Gipfel gehört mir!"]); }
    document.querySelector(".bossbar").outerHTML = runHead();
    bossLine = ok ? `<p class="hitmsg">Treffer! Der Misston verliert einen Lebenspunkt.</p>` : `<p class="hitmsg bad">Der Misston trifft dich. Du verlierst ein Herz.</p>`;
  }
  const fb = el.querySelector(".feedback"); fb.hidden = false; fb.className = "feedback " + (ok ? "ok" : "no");
  const how = ok ? "" : howHTML(t);
  fb.innerHTML = `<div class="fbhead">${tonioSVG(54, ok ? "happy" : "sad")}<div class="stack" style="gap:6px"><b class="fbtitle">${ok ? pick(["Richtig!", "Stark!", "Genau!", "Super gezählt!", "Sitzt!"]) : "Nicht ganz."}</b>
    ${ok ? "" : `<p>Richtig ist: <b>${correctHTML(t)}</b></p>`}<p>${t.x || ""}</p>${bossLine}</div></div>
    ${how ? `<div class="how"><div class="kicker">So geht's</div>${how}</div>` : ""}
    <div class="row"><button class="btn primary big" data-act="next">Weiter →</button></div>`;
  fb.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
}
function next() {
  if (RUN.mode === "boss") {
    const B = RUN.boss;
    if (B.hp <= 0) return bossEnd(true);
    if (B.hearts <= 0) return bossEnd(false);
    if (RUN.i + 1 >= RUN.tasks.length) RUN.tasks = RUN.tasks.concat(bossTasks().slice(3));
  }
  RUN.i++;
  if (RUN.i >= RUN.tasks.length) return RUN.mode === "station" ? finishStation() : RUN.mode === "blitz" ? finishBlitz() : finishReview();
  showTask();
}
function score(results) { return results.reduce((a, r) => a + (r.ok ? (r.hint ? .5 : 1) : 0), 0); }
function finishStation() {
  const id = RUN.st, i = STATIONS.findIndex(s => s.id === id), n = RUN.results.length, right = RUN.results.filter(r => r.ok).length;
  const p = score(RUN.results) / n, stars = p >= .9 ? 3 : p >= .7 ? 2 : 1;
  const first = !S.stars[id];
  S.stars[id] = Math.max(S.stars[id] || 0, stars); S.best[id] = Math.max(S.best[id] || 0, right); save();
  const wrong = RUN.results.filter(r => !r.ok);
  view(`<section class="card result" style="--z:${icol(i + 1)}">
    <div class="bigstars">${"★".repeat(stars)}<span>${"★".repeat(3 - stars)}</span></div>
    <h2>${stars === 3 ? "Lager gemeistert!" : stars === 2 ? "Gut gemacht!" : "Lager geschafft!"}</h2>
    <p class="lead"><b>${right} von ${n}</b> Aufgaben richtig${RUN.results.some(r => r.hint) ? " (mit Tipp zählt eine Aufgabe halb)" : ""}.
      ${stars < 3 ? (stars === 1 ? " Spiel das Lager ruhig noch einmal. Die Aufgaben sind jedes Mal etwas anders." : " Für drei Sterne brauchst du fast alles ohne Tipp.") : ""}</p>
    ${first && i < 7 ? `<p>🔓 Lager ${i + 2} (${esc(STATIONS[i + 1].name)}) ist jetzt offen.</p>` : ""}${first && i === 7 ? `<p>🔓 Der Gipfel ist offen. Der Misston wartet!</p>` : ""}
    ${wrong.length ? `<div class="card soft"><h3>Das schau dir noch einmal an</h3><ul>${wrong.map(r => `<li>${r.t.x}</li>`).join("")}</ul><p class="small">Diese Aufgaben warten im Trainingslager auf dich.</p></div>` : ""}
    <div class="row">${i < 7 ? `<button class="btn primary big" data-go="${STATIONS[i + 1].id}">Weiter zu Lager ${i + 2}</button>` : `<button class="btn primary big" data-go="boss">Auf zum Gipfel!</button>`}
      <button class="btn ghost" data-act="start" data-id="${id}">Nochmal spielen</button><button class="btn ghost" data-act="home">Zur Karte</button></div>
  </section>`);
  sfx(stars >= 2 ? "win" : "good");
}
function finishBlitz() {
  const right = RUN.results.filter(r => r.ok).length; S.blitz.runs++; S.blitz.best = Math.max(S.blitz.best, right); save();
  view(`<section class="card result"><div class="bigscore mono">${right}<span>/10</span></div><h2>${right >= 9 ? "Blitzgescheit!" : right >= 7 ? "Starke Runde!" : right >= 5 ? "Ordentlich!" : "Da geht noch was!"}</h2>
    <p class="lead">${right >= 7 ? "Die Fakten sitzen." : "Fehler landen im Trainingslager. Lies dazu auch die Wissenskarten der Lager noch einmal."} Dein Rekord: ${S.blitz.best}/10.</p>
    <div class="row"><button class="btn primary big" data-act="blitz">Noch eine Runde</button><button class="btn ghost" data-act="home">Zur Karte</button></div></section>`);
}
function finishReview() {
  const right = RUN.results.filter(r => r.ok).length;
  view(`<section class="card result"><h2>Training beendet</h2><p class="lead">${right} von ${RUN.results.length} jetzt richtig. ${S.review.length ? `Noch ${S.review.length} Aufgaben im Trainingslager.` : "Das Trainingslager ist leer. Super!"}</p>
    <div class="row">${S.review.length ? `<button class="btn primary big" data-act="review">Weiter trainieren</button>` : ""}<button class="btn ghost" data-act="home">Zur Karte</button></div></section>`);
}

/* ---------- Bossfight ---------- */
function bossIntro() {
  if (!(allDone() || S.unlockAll)) return toast("Der Gipfel öffnet sich erst, wenn alle acht Lager geschafft sind.");
  view(`${crumbs()}<section class="card bossintro">
    <div class="bossstage">${bossSVG(220, "float")}</div>
    <div class="stack"><div class="kicker">Gipfel des Klangbergs · Bossfight</div><h2>Der Misston</h2>
      <p class="lead">„Hahaha! Ich bin der Misston. Ich verdrehe jedes Intervall, bis es schief klingt. Wenn du mich besiegen willst, musst du alles können: Fakten, Noten, Halbtöne und Hören!“</p>
      <ul><li>Jede richtige Antwort ist ein <b>Treffer</b>. Nach <b>10 Treffern</b> ist der Misston besiegt.</li><li>Du hast <b>4 Herzen</b>. Jeder Fehler kostet ein Herz.</li><li>Du hast <b>2 Joker</b> für einen Tipp.</li>
        <li>Als Belohnung bekommst du deinen <b>Lernzettel</b> für den Test.</li></ul>
      <div class="row"><button class="btn primary big" data-act="fight">Kampf beginnen</button></div></div></section>`);
}
function startBoss() {
  S.boss.tries++; save(); sfx("boss");
  startRun("boss", bossTasks(), { boss: { hp: 10, max: 10, hearts: 4, heartsMax: 4, jokers: 2, used: 0 }, taunt: "Zeig mal, was du kannst!" });
}
function bossEnd(won) {
  const rep = buildReport(won, RUN.results, RUN.boss.used);
  S.reports.unshift(rep); S.reports = S.reports.slice(0, 10);
  if (won) { S.boss.wins++; S.lz = true; }
  S.boss.best = Math.max(S.boss.best || 0, rep.p); save();
  const hpLeft = RUN.boss.hp; RUN = null;
  if (won) {
    sfx("win");
    view(`<section class="card victory"><div class="confetti" aria-hidden="true">${Array.from({ length: 24 }, (_, k) => `<i style="--x:${rnd(100)}%;--d:${(rnd(20) / 10).toFixed(1)}s;--c:${icol(1 + (k % 8))}"></i>`).join("")}</div>
      <div class="bossstage">${bossSVG(160, "defeated")}</div>
      <div class="stack"><div class="kicker">Gipfel erreicht</div><h2>Du hast den Misston besiegt!</h2>
      <p class="lead">Der Sturm verzieht sich, und über dem Klangberg erklingt eine reine Oktave. ${esc(S.name || "Paul")}, du hast ${rep.right} von ${rep.n} Bossaufgaben richtig gelöst.</p>
      <p>Als Belohnung bekommst du deinen <b>Lernzettel</b>. Lies ihn heute Abend einmal durch und morgen früh noch einmal.</p>
      <div class="row"><button class="btn gold big" data-act="lz">📜 Lernzettel holen</button><button class="btn ghost" data-act="report">Auswertung ansehen</button><button class="btn ghost" data-act="home">Zur Karte</button></div></div></section>`);
  } else {
    view(`<section class="card result"><div class="bossstage">${bossSVG(160, "float")}</div><h2>Der Misston war diesmal stärker.</h2>
      <p class="lead">Du hast ${10 - hpLeft} von 10 Treffern geschafft. Schau dir die Auswertung an und übe im Trainingslager, dann klappt es beim nächsten Mal.</p>
      <div class="row"><button class="btn primary big" data-act="fight">Nochmal kämpfen</button><button class="btn ghost" data-act="report">Auswertung</button>${S.review.length ? `<button class="btn ghost" data-act="review">Trainingslager</button>` : ""}<button class="btn ghost" data-act="home">Zur Karte</button></div></section>`);
  }
}

/* ---------- Weitere Seiten ---------- */
function showReport() {
  const rep = S.reports[0]; if (!rep) return home();
  view(`${crumbs()}<section class="card"><div class="kicker">Auswertung nach dem Bossfight</div><h2>So stehst du vor dem Test</h2>${reportHTML(rep)}
    <div class="row">${S.lz ? `<button class="btn gold" data-act="lz">📜 Lernzettel</button>` : ""}${S.review.length ? `<button class="btn ghost" data-act="review">Trainingslager (${S.review.length})</button>` : ""}</div></section>`);
}
function showLZ(force) {
  if (!S.lz && !force) return toast("Den Lernzettel gibt es, wenn du den Misston besiegt hast.");
  view(`${crumbs(inFrame ? "" : `<button class="btn ghost small" data-act="print">🖨 Drucken</button>`)}${lernzettelHTML()}`);
}
let labBase = "c", labMode = "mel", labDir = 1;
function labor() {
  const bases = ["c", "d", "f", "g"], b = N(bases.includes(labBase) ? labBase : "c");
  view(`${crumbs()}<section class="card"><div class="kicker">Hörlabor</div><h2>Alle Intervalle zum Anhören</h2>
    <p class="lead">Tippe auf ein Intervall. Du hörst es und siehst es im Notensystem. Sing das Merklied leise mit.</p>
    <div class="row labctl"><span class="small">Grundton:</span>${bases.map(x => `<button class="segb${x === labBase ? " on" : ""}" data-lab="base:${x}">${x}</button>`).join("")}
      <span class="small">Spielart:</span><button class="segb${labMode === "mel" ? " on" : ""}" data-lab="mode:mel">nacheinander</button><button class="segb${labMode === "harm" ? " on" : ""}" data-lab="mode:harm">gleichzeitig</button>
      <span class="small">Richtung:</span><button class="segb${labDir > 0 ? " on" : ""}" data-lab="dir:1">aufwärts</button><button class="segb${labDir < 0 ? " on" : ""}" data-lab="dir:-1">abwärts</button></div>
    <div class="labgrid">${BYSEMI.map(x => `<button class="labbtn" data-labplay="${x.s}" style="--c:${icol(x.num)}"><b>${x.label}</b><span class="mono small">${x.s} Halbtöne</span></button>`).join("")}</div>
    <div id="labout" class="labout"><p class="small">Noch nichts ausgewählt.</p></div>
    <p class="small">Kein Ton? Prüfe die Lautstärke und am iPad den Stummschalter an der Seite.</p></section>`);
  app.querySelectorAll("[data-lab]").forEach(btn => btn.onclick = () => { const [k, v] = btn.dataset.lab.split(":"); if (k === "base") labBase = v; if (k === "mode") labMode = v; if (k === "dir") labDir = +v; labor(); });
  app.querySelectorAll("[data-labplay]").forEach(btn => btn.onclick = () => {
    const x = BYSEMI[+btn.dataset.labplay], dir = labMode === "harm" ? 1 : labDir;
    const n1 = dir > 0 ? b : { d: b.d + 7, a: b.a };
    const d2 = n1.d + dir * (x.num - 1), nat = midiOf({ d: d2, a: 0 }), want = midiOf(n1) + dir * x.s;
    const n2 = { d: d2, a: want - nat };
    playInterval(midiOf(n1), want, labMode);
    const merk = dir < 0 && x.down ? x.down + " (abwärts)" : x.up;
    document.getElementById("labout").innerHTML = `<div class="grid2"><div>${staffSVG({ notes: [n1, n2], mode: labMode, W: 300 })}</div><div class="stack"><h3 style="color:${icol(x.num)}">${x.label}</h3>
      <p><b>${noteName(n1)} – ${noteName(n2)}</b> · ${x.num} Stufen · ${x.s} Halbtöne · ${CONSONANT.includes(x.s) ? (x.s === 5 ? "steht zwischen konsonant und dissonant" : "konsonant") : "dissonant"}</p><p>Merklied: ${merk}</p></div></div>`;
  });
}
function parents() {
  const mins = Math.round(S.time / 60);
  view(`${crumbs()}<section class="card"><div class="kicker">Für Eltern</div><h2>Überblick</h2>
    <p class="lead">Gespielte Zeit: <b>${mins} Minuten</b> · Bossfight: ${S.boss.tries} Versuche, ${S.boss.wins} Siege · Faktenblitz-Rekord: ${S.blitz.best}/10 · Trainingslager: ${S.review.length} offene Aufgaben</p>
    <div class="tablewrap"><table class="ptable"><thead><tr><th>Lager</th><th>Thema</th><th>Sterne</th><th class="num">Antworten</th><th class="num">richtig</th><th class="num">Tipps</th></tr></thead><tbody>
    ${STATIONS.map((s, i) => { const st = S.stats[s.id] || { answered: 0, correct: 0, hints: 0 }; return `<tr><td>${i + 1}</td><td>${esc(s.topic)}</td><td>${S.stars[s.id] ? "★".repeat(S.stars[s.id]) : "–"}</td><td class="num">${st.answered}</td><td class="num">${st.answered ? Math.round(st.correct / st.answered * 100) + " %" : "–"}</td><td class="num">${st.hints}</td></tr>`; }).join("")}
    </tbody></table></div>
    ${S.reports.length ? `<h3>Bossfights</h3><ul>${S.reports.map(r => `<li>${new Date(r.at).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" })}: ${r.won ? "gewonnen" : "verloren"}, ${r.right}/${r.n} richtig, geschätzte Note ${r.grade.n}</li>`).join("")}</ul>` : ""}
    <h3>Inhalte</h3><p class="small">Begriff Intervall, melodisch/harmonisch, Namen Prima bis Oktave, Bestimmen und Notieren im Violinschlüssel (auf- und abwärts), Halb- und Ganztöne, reine/große/kleine Intervalle (auch mit ♯ und ♭), Hören mit Merkliedern, Konsonanz und Dissonanz. Grundlage: Angaben aus dem Unterricht und schulinterne Lehrpläne Musik G9 in NRW.</p>
    <div class="row"><button class="btn ghost" data-act="unlock">${S.unlockAll ? "Freischaltung aufheben" : "Alle Lager und den Boss freischalten"}</button><button class="btn ghost" data-act="lzpeek">Lernzettel ansehen</button><button class="btn ghost" data-act="rename">Namen ändern</button><button class="btn danger" data-act="reset">Spielstand löschen</button></div>
    <p class="small" id="resetmsg"></p></section>`);
}

/* ---------- Ereignisse ---------- */
let resetArmed = false;
document.addEventListener("click", e => {
  const pl = e.target.closest("[data-play]");
  if (pl) { const [a, b, m] = pl.dataset.play.split(","); playInterval(+a, +b, m); return; }
  const key = e.target.closest(".lesson .key, .lernzettel .key");
  if (key) { playMidi(+key.dataset.m); return; }
  const go = e.target.closest("[data-go]");
  if (go) {
    const id = go.dataset.go;
    if (id === "boss") return bossIntro();
    const i = STATIONS.findIndex(s => s.id === id);
    if (!stationOpen(i)) return toast(`Erst Lager ${i} schaffen, dann öffnet sich dieses Lager.`);
    return stationIntro(id);
  }
  const act = e.target.closest("[data-act]"); if (!act || act.disabled) return;
  const a = act.dataset.act;
  if (a !== "reset") resetArmed = false;
  switch (a) {
    case "home": return home();
    case "name": return setName();
    case "sound": S.sound = !S.sound; save(); return home();
    case "start": return startRun("station", stationTasks(act.dataset.id), { st: act.dataset.id });
    case "quit": return RUN && RUN.mode === "station" ? stationIntro(RUN.st) : home();
    case "hint": return giveHint();
    case "next": return next();
    case "replay": { const t = RUN && RUN.tasks[RUN.i]; if (t && t.vis && t.vis.play) playInterval(...t.vis.play); return; }
    case "blitz": return startRun("blitz", blitzTasks());
    case "review": return S.review.length ? startRun("review", S.review.slice(0, 8).map(t => Object.assign({}, t))) : home();
    case "labor": return labor();
    case "lz": return showLZ();
    case "lzpeek": return showLZ(true);
    case "print": try { window.print(); } catch (err) {} return;
    case "report": return showReport();
    case "fight": return startBoss();
    case "parents": return parents();
    case "unlock": S.unlockAll = !S.unlockAll; save(); toast(S.unlockAll ? "Alles freigeschaltet." : "Freischaltung aufgehoben."); return parents();
    case "rename": S.name = ""; save(); return home();
    case "reset":
      if (!resetArmed) { resetArmed = true; document.getElementById("resetmsg").textContent = "Wirklich alles löschen? Tippe zur Bestätigung noch einmal auf „Spielstand löschen“."; return; }
      resetArmed = false; S = blank(); save(); toast("Spielstand gelöscht."); return home();
  }
});
document.addEventListener("keydown", e => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("g[data-go]")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
});
setInterval(() => { if (RUN && document.visibilityState === "visible") { S.time += 15; save(); } }, 15000);
home();
