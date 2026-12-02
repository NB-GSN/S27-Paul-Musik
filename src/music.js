/* ============ MUSIKTHEORIE, KLANG UND ZEICHNUNGEN ============ */
"use strict";
const LETTERS = ["c", "d", "e", "f", "g", "a", "h"];
const STEP_SEMI = [0, 2, 4, 5, 7, 9, 11];
const NUMNAMES = ["Prima", "Sekunde", "Terz", "Quarte", "Quinte", "Sexte", "Septime", "Oktave"];
const BASE_SEMI = [0, 2, 4, 5, 7, 9, 11, 12];
const PERFECT = [1, 4, 5, 8];
const QADJ = { "rein": "reine", "groß": "große", "klein": "kleine", "übermäßig": "übermäßige", "vermindert": "verminderte" };
const mod = (a, n) => ((a % n) + n) % n;
const rnd = n => Math.floor(Math.random() * n);
const randInt = (a, b) => a + rnd(b - a + 1);
const pick = arr => arr[rnd(arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Note: d = Stufe ab c' (c'=0, d'=1 … c''=7), a = Vorzeichen (-1 b, 0, +1 Kreuz)
function N(s, o = 0) {
  if (s === "b") return { d: 6 + 7 * o, a: -1 };
  const i = LETTERS.indexOf(s[0]);
  const a = s.length > 1 ? (s.endsWith("is") ? 1 : -1) : 0;
  return { d: i + 7 * o, a };
}
function pairOf(lo, hi) { const a = N(lo), b = N(hi); while (b.d <= a.d) b.d += 7; return [a, b]; }
function midiOf(n) { return 60 + 12 * Math.floor(n.d / 7) + STEP_SEMI[mod(n.d, 7)] + (n.a || 0); }
function noteName(n, oct) {
  const L = LETTERS[mod(n.d, 7)];
  let s = !n.a ? L : n.a > 0 ? L + "is" : L === "h" ? "b" : L === "e" ? "es" : L === "a" ? "as" : L + "es";
  if (oct) { const o = Math.floor(n.d / 7); s += o <= -1 ? "" : o === 0 ? "′" : "″"; }
  return s;
}
const SHARP_NAMES = ["c", "cis", "d", "dis", "e", "f", "fis", "g", "gis", "a", "ais", "h"];
const KEY_NAMES = ["c", "cis/des", "d", "dis/es", "e", "f", "fis/ges", "g", "gis/as", "a", "ais/b", "h"];
const midiName = m => SHARP_NAMES[mod(m, 12)];
const isBlack = m => [1, 3, 6, 8, 10].includes(mod(m, 12));
function qualityOf(num, semis) {
  const diff = semis - BASE_SEMI[num - 1];
  if (PERFECT.includes(num)) return diff === 0 ? "rein" : diff === 1 ? "übermäßig" : diff === -1 ? "vermindert" : "?";
  return diff === 0 ? "groß" : diff === -1 ? "klein" : diff === 1 ? "übermäßig" : diff === -2 ? "vermindert" : "?";
}
function intervalOf(n1, n2) {
  const [lo, hi] = n1.d <= n2.d ? [n1, n2] : [n2, n1];
  const num = hi.d - lo.d + 1, semis = midiOf(hi) - midiOf(lo);
  return { num, semis, q: qualityOf(num, semis) };
}
function fullName(num, q) {
  if (num === 4 && q === "übermäßig") return "übermäßige Quarte (Tritonus)";
  if (num === 5 && q === "vermindert") return "verminderte Quinte (Tritonus)";
  return QADJ[q] + " " + NUMNAMES[num - 1];
}
// Die 13 Intervalle innerhalb einer Oktave, nach Halbtönen
const BYSEMI = [
  { s: 0, num: 1, q: "rein", label: "Prima", up: "„Jingle Bells“ (Jin-gle: zweimal derselbe Ton)" },
  { s: 1, num: 2, q: "klein", label: "kleine Sekunde", up: "„Der weiße Hai“ (Filmmusik)", down: "„Für Elise“ (die ersten zwei Töne)" },
  { s: 2, num: 2, q: "groß", label: "große Sekunde", up: "„Alle meine Entchen“ (al-le)" },
  { s: 3, num: 3, q: "klein", label: "kleine Terz", up: "„Greensleeves“ oder „Smoke on the Water“", down: "„Kuckuck, Kuckuck“" },
  { s: 4, num: 3, q: "groß", label: "große Terz", up: "„Oh When the Saints“", down: "„Swing Low, Sweet Chariot“" },
  { s: 5, num: 4, q: "rein", label: "Quarte", up: "„O Tannenbaum“ (O Tan-)" },
  { s: 6, num: 4, q: "übermäßig", label: "Tritonus", up: "„Maria“ aus der West Side Story oder „Die Simpsons“" },
  { s: 7, num: 5, q: "rein", label: "Quinte", up: "„Morgen kommt der Weihnachtsmann“ (Mor-gen kommt) oder „Star Wars“" },
  { s: 8, num: 6, q: "klein", label: "kleine Sexte", up: "klingt wie eine große Sexte, nur dunkler und weicher" },
  { s: 9, num: 6, q: "groß", label: "große Sexte", up: "„My Bonnie Is Over the Ocean“ (My Bon-)" },
  { s: 10, num: 7, q: "klein", label: "kleine Septime", up: "„Somewhere“ aus der West Side Story (There's a)" },
  { s: 11, num: 7, q: "groß", label: "große Septime", up: "eine Oktave, nur einen Halbton zu klein: klingt sehr scharf" },
  { s: 12, num: 8, q: "rein", label: "Oktave", up: "„Somewhere Over the Rainbow“ (Some-where)" }
];
const CONSONANT = [0, 3, 4, 5, 7, 8, 9, 12];
const icol = num => `var(--i${Math.max(1, Math.min(8, num))})`;

/* ---------- Klang (Web Audio, klavierähnlich) ---------- */
let AC = null, MASTER = null;
function ac() {
  try {
    if (!AC) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      AC = new C(); const comp = AC.createDynamicsCompressor(); MASTER = AC.createGain(); MASTER.gain.value = .9;
      MASTER.connect(comp); comp.connect(AC.destination);
    }
    if (AC.state === "suspended") AC.resume();
  } catch (e) { return null; }
  return AC;
}
function tone(midi, t0, dur = 1.5, vol = .26) {
  const c = ac(); if (!c) return;
  const f = 440 * Math.pow(2, (midi - 69) / 12);
  const g = c.createGain();
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .012);
  g.gain.exponentialRampToValueAtTime(vol * .4, t0 + .3); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = Math.min(5000, f * 7);
  g.connect(lp); lp.connect(MASTER);
  [[1, 1], [2, .42], [3, .18], [4, .1], [5, .04]].forEach(([h, a]) => {
    const o = c.createOscillator(); o.type = h === 1 ? "triangle" : "sine"; o.frequency.value = f * h;
    const og = c.createGain(); og.gain.value = a * (h === 1 ? .8 : 1); o.connect(og); og.connect(g); o.start(t0); o.stop(t0 + dur + .05);
  });
}
function soundOn() { return typeof S === "undefined" || S.sound !== false; }
function playInterval(m1, m2, mode) {
  const c = ac(); if (!c) return false;
  const t = c.currentTime + .06;
  if (mode === "harm") { tone(m1, t, 2); tone(m2, t, 2); }
  else { tone(m1, t, 1.1); tone(m2, t + .8, 1.6); }
  return true;
}
function playMidi(m, dur = 1.2) { const c = ac(); if (c) tone(m, c.currentTime + .03, dur); }
function sfx(kind) {
  if (!soundOn()) return; const c = ac(); if (!c) return; const t = c.currentTime + .03;
  if (kind === "good") { tone(72, t, .5, .13); tone(76, t + .09, .5, .13); tone(79, t + .18, .8, .13); }
  else if (kind === "bad") { tone(55, t, .6, .11); tone(56, t, .6, .11); }
  else if (kind === "hit") { tone(60, t, .7, .16); tone(67, t, .7, .16); tone(72, t + .05, .9, .14); }
  else if (kind === "boss") { tone(49, t, 1.2, .14); tone(50, t, 1.2, .14); tone(55, t + .02, 1.2, .1); }
  else if (kind === "win") { [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(m, t + i * .11, 1.2, .1)); }
}

/* ---------- Notensystem (SVG) ---------- */
// Untere Linie = e' (d=2). Halber Linienabstand = 5 Einheiten.
const STAFF_YB = 92;
const yOf = d => STAFF_YB - (d - 2) * 5;
function noteHead(x, y, color, fill) {
  const c = color || "var(--sink)";
  return `<g transform="translate(${x},${y})"><ellipse rx="7.6" ry="5.2" fill="${c}"/>${fill ? "" : `<ellipse rx="3.1" ry="4.5" transform="rotate(-38)" fill="var(--paper)"/>`}</g>`;
}
function ledgers(x, d) {
  let s = "";
  if (d <= 0) for (let l = 0; l >= d; l -= 2) s += `<line x1="${x - 12}" x2="${x + 12}" y1="${yOf(l)}" y2="${yOf(l)}" class="st-line"/>`;
  if (d >= 12) for (let l = 12; l <= d; l += 2) s += `<line x1="${x - 12}" x2="${x + 12}" y1="${yOf(l)}" y2="${yOf(l)}" class="st-line"/>`;
  return s;
}
function accidental(x, y, a) {
  if (!a) return "";
  return `<text x="${x - 15}" y="${y + (a > 0 ? 6.5 : 4)}" class="st-acc" text-anchor="middle">${a > 0 ? "♯" : "♭"}</text>`;
}
/* opts: notes [n1,n2], mode "mel"|"harm", count: Zählhilfe, colors: [c1,c2], ghost: {d}, W */
function staffSVG(opts) {
  const W = opts.W || 300, notes = opts.notes || [], mode = opts.mode || "mel";
  let xs;
  if (mode === "harm") { const x = W * .6; xs = [x, x]; if (notes.length === 2 && Math.abs(notes[0].d - notes[1].d) <= 1) xs = notes[0].d <= notes[1].d ? [x, x + 16] : [x + 16, x]; }
  else xs = notes.length === 1 ? [W * .55] : [W * .44, W * .76];
  let s = `<svg class="staff" viewBox="0 0 ${W} 130" role="img" aria-label="${esc(opts.label || "Notensystem mit Violinschlüssel")}"${opts.id ? ` id="${opts.id}"` : ""}>`;
  s += `<rect x="0" y="0" width="${W}" height="130" rx="10" fill="var(--paper)"/>`;
  for (let k = 0; k < 5; k++) s += `<line x1="8" x2="${W - 8}" y1="${STAFF_YB - k * 10}" y2="${STAFF_YB - k * 10}" class="st-line"/>`;
  s += `<text x="30" y="${STAFF_YB + 11}" class="st-clef" text-anchor="middle">𝄞</text>`;
  if (opts.count && notes.length === 2) {
    const [lo, hi] = notes[0].d <= notes[1].d ? [notes[0], notes[1]] : [notes[1], notes[0]];
    const n = hi.d - lo.d + 1;
    const x0 = mode === "harm" ? W * .6 + 34 : Math.min(xs[0], xs[1]) + 18, x1 = mode === "harm" ? W * .6 + 34 : Math.max(xs[0], xs[1]) - 18;
    const up = notes[0].d <= notes[1].d;
    for (let i = 0; i < n; i++) {
      const d = lo.d + i, k = up ? i : n - 1 - i;
      const frac = n === 1 ? .5 : (up ? i : (n - 1 - i)) / (n - 1);
      const x = mode === "harm" ? x0 + (i % 2) * 13 : x0 + (x1 - x0) * frac;
      s += `<g class="cnt" style="animation-delay:${k * .18}s"><circle cx="${x}" cy="${yOf(d)}" r="5.6" fill="${icol(i + 1)}"/><text x="${x}" y="${yOf(d) + 3.4}" text-anchor="middle" class="cnt-t">${i + 1}</text></g>`;
    }
  }
  notes.forEach((n, i) => {
    const x = xs[i], y = yOf(n.d), col = opts.colors && opts.colors[i];
    s += ledgers(x, n.d) + accidental(x, y, n.a) + noteHead(x, y, col);
  });
  if (opts.ghost) { const x = opts.ghost.x || W * .76; s += `<g class="st-ghost">${ledgers(x, opts.ghost.d)}${noteHead(x, yOf(opts.ghost.d), opts.ghost.color || "var(--pri)")}</g>`; }
  if (opts.tap) { // Tippflächen für jede Stufe
    for (let d = -2; d <= 13; d++) s += `<rect class="tapz" data-d="${d}" x="${W * .55}" y="${yOf(d) - 2.5}" width="${W * .43}" height="5" fill="transparent"/>`;
    s += `<rect class="tapz-hi" data-d="99" x="${W * .55}" y="0" width="${W * .43}" height="${yOf(13) - 2.5}" fill="transparent"/><rect class="tapz-lo" data-d="-99" x="${W * .55}" y="${yOf(-2) + 2.5}" width="${W * .43}" height="20" fill="transparent"/>`;
  }
  return s + "</svg>";
}

/* ---------- Klaviatur (SVG) ---------- */
// opts: from (midi, Standard 60), white (Anzahl weiße Tasten), marks {midi: "a"|"b"|"good"|"bad"|"hint"}, steps [midi…] (Zählhilfe), labels, tap
function keyboardSVG(opts = {}) {
  const from = opts.from || 60, nW = opts.white || 14, KW = 40, KH = 150, BW = 25, BH = 94;
  const whites = [], blacks = [];
  let m = from;
  while (whites.length < nW) { if (!isBlack(m)) whites.push(m); m++; }
  const last = whites[whites.length - 1];
  for (let k = from; k <= last; k++) if (isBlack(k)) blacks.push(k);
  const xW = mm => whites.indexOf(mm) * KW;
  const W = nW * KW, marks = opts.marks || {}, steps = opts.steps || [];
  let s = `<svg class="kbd" viewBox="-2 -2 ${W + 4} ${KH + 4}" role="img" aria-label="Klaviatur">`;
  whites.forEach(w => {
    const x = xW(w), mk = marks[w];
    s += `<g class="key wkey${mk ? " mk-" + mk : ""}" data-m="${w}"><rect x="${x}" y="0" width="${KW}" height="${KH}" rx="5"/>`;
    if (opts.labels !== false) s += `<text x="${x + KW / 2}" y="${KH - 12}" text-anchor="middle" class="klab">${midiName(w)}</text>`;
    s += `</g>`;
  });
  blacks.forEach(b => {
    const x = xW(b - 1) + KW - BW / 2, mk = marks[b];
    s += `<g class="key bkey${mk ? " mk-" + mk : ""}" data-m="${b}"><rect x="${x}" y="0" width="${BW}" height="${BH}" rx="4"/></g>`;
  });
  steps.forEach((st, i) => {
    const x = isBlack(st) ? xW(st - 1) + KW : xW(st) + KW / 2, y = isBlack(st) ? BH - 16 : KH - 40;
    s += `<g class="kstep" style="animation-delay:${i * .15}s"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 4.5}" text-anchor="middle">${i}</text></g>`;
  });
  return s + "</svg>";
}

/* ---------- Figuren ---------- */
function tonioSVG(size = 90, mood = "happy") {
  const mouth = mood === "sad" ? `<path d="M37 74 q8 -6 16 0" stroke="#1C2330" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<path d="M36 70 q9 9 18 0" stroke="#1C2330" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return `<svg class="tonio" width="${size}" height="${size * 1.2}" viewBox="0 0 100 120" aria-hidden="true">
  <path d="M66 70 V8 q2 0 4 2 q16 14 22 32 q-10 -14 -24 -16" fill="var(--i5)" stroke="#1C2330" stroke-width="3" stroke-linejoin="round"/>
  <line x1="66" y1="70" x2="66" y2="8" stroke="#1C2330" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="45" cy="72" rx="27" ry="21" transform="rotate(-18 45 72)" fill="var(--gold)" stroke="#1C2330" stroke-width="3"/>
  <circle cx="36" cy="66" r="5" fill="#fff"/><circle cx="54" cy="61" r="5" fill="#fff"/>
  <circle cx="37" cy="67" r="2.4" fill="#1C2330"/><circle cx="55" cy="62" r="2.4" fill="#1C2330"/>
  ${mouth}
  <ellipse cx="26" cy="76" rx="5" ry="3" fill="#E98E7E" opacity=".7"/>
  <path d="M18 104 q-6 8 4 10 M70 100 q8 8 -2 12" stroke="#1C2330" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;
}
function bossSVG(size = 200, cls = "") {
  return `<svg class="boss ${cls}" width="${size}" height="${size * .82}" viewBox="0 0 220 180" aria-hidden="true">
  <g class="boss-body">
    <path d="M40 120 q-34 -4 -26 -38 q6 -26 36 -22 q6 -36 48 -36 q30 0 44 26 q34 -12 50 16 q16 28 -8 46 q4 30 -30 30 h-96 q-26 0 -18 -22z" fill="var(--boss)" stroke="var(--boss2)" stroke-width="4"/>
    <path d="M58 88 l22 8 M150 84 l-22 10" stroke="#1C2330" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(84,104) rotate(-20)"><ellipse rx="14" ry="10" fill="#fff"/><ellipse rx="7" ry="5" fill="var(--bad)"/></g>
    <g transform="translate(130,100) rotate(-20)"><ellipse rx="14" ry="10" fill="#fff"/><ellipse rx="7" ry="5" fill="var(--bad)"/></g>
    <path d="M80 136 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" stroke="#1C2330" stroke-width="4" fill="none" stroke-linejoin="round"/>
    <text x="34" y="56" class="boss-note">♭</text><text x="172" y="60" class="boss-note">♯</text>
  </g>
  <path class="bolt" d="M108 150 l-14 22 h12 l-8 20 l22 -28 h-12 l8 -14z" fill="var(--gold)"/>
</svg>`;
}

/* ---------- Bergkarte ---------- */
const MAP_POS = [[110, 492], [268, 462], [424, 430], [312, 362], [480, 322], [640, 284], [520, 214], [668, 168]];
const SUMMIT = [812, 82];
function mapSVG(state) {
  const pts = MAP_POS.concat([SUMMIT]);
  const route = "M" + pts.map(p => p.join(",")).join(" L");
  let s = `<svg class="bergkarte" viewBox="0 0 1000 560" role="img" aria-label="Karte des Klangbergs mit acht Lagern und dem Gipfel">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#sky)"/>`;
  for (let k = 0; k < 5; k++) s += `<path d="M0 ${60 + k * 14} C 250 ${40 + k * 14}, 520 ${86 + k * 14}, 1000 ${52 + k * 14}" class="m-staff"/>`;
  s += `<text x="22" y="112" class="m-clef">𝄞</text>
  <path d="M0 560 L0 380 L120 300 L210 340 L330 250 L420 300 L520 210 L600 240 L700 150 L812 62 L900 160 L1000 120 L1000 560Z" fill="var(--m1)"/>
  <path d="M812 62 L760 112 L782 108 L798 126 L816 104 L840 120 L852 104 Z" fill="var(--snow)"/>
  <path d="M0 560 L0 470 L150 420 L300 450 L430 390 L560 410 L700 330 L860 380 L1000 330 L1000 560Z" fill="var(--m2)"/>
  <path d="M0 560 L0 520 L200 500 L420 520 L640 480 L800 510 L1000 470 L1000 560Z" fill="var(--m3)"/>
  <path d="${route}" class="m-route"/>`;
  MAP_POS.forEach((p, i) => {
    const st = STATIONS[i], open = stationOpen(i), done = !!S.stars[st.id];
    s += `<g class="m-st${open ? "" : " locked"}${done ? " done" : ""}" data-go="${st.id}" tabindex="0" role="button" aria-label="Lager ${i + 1}: ${esc(st.name)}">
      ${open && !done && i === nextOpenIndex() ? `<circle cx="${p[0]}" cy="${p[1]}" r="26" class="m-pulse"/>` : ""}
      <g transform="translate(${p[0]},${p[1]}) rotate(-18)"><ellipse rx="27" ry="19" fill="${icol(i + 1)}" class="m-head"/></g>
      <text x="${p[0]}" y="${p[1] + 7}" text-anchor="middle" class="m-num">${i + 1}</text>
      ${done ? `<text x="${p[0]}" y="${p[1] - 28}" text-anchor="middle" class="m-stars">${"★".repeat(S.stars[st.id])}</text>` : ""}
      <text x="${p[0]}" y="${p[1] + 42}" text-anchor="middle" class="m-lab">${esc(NUMNAMES[i])}</text>
    </g>`;
  });
  const bossOpen = allDone() || S.unlockAll;
  s += `<g class="m-boss${bossOpen ? "" : " locked"}" data-go="boss" tabindex="0" role="button" aria-label="Gipfel: Bossfight">
    <g transform="translate(${SUMMIT[0] - 70},${SUMMIT[1] - 82}) scale(.62)">${bossSVG(220, "mini")}</g>
    <text x="${SUMMIT[0] + 6}" y="${SUMMIT[1] + 64}" text-anchor="middle" class="m-lab m-bosslab">Gipfel: Der Misston</text>
  </g>`;
  const ti = Math.min(nextOpenIndex(), 7), tp = allDone() ? [SUMMIT[0] - 60, SUMMIT[1] + 40] : MAP_POS[ti];
  s += `<g transform="translate(${tp[0] - 92},${tp[1] - 86}) scale(.62)" class="m-tonio">${tonioSVG(100)}</g>`;
  return s + "</svg>";
}
