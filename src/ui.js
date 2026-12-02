/* ============ AUFGABEN ANZEIGEN UND PRÜFEN ============ */
function visHTML(t) {
  const v = t.vis || {}; let h = "";
  if (t.t === "name") h += staffSVG({ notes: t.notes, mode: t.mode, W: 300 });
  if (v.staff) h += staffSVG({ notes: v.staff.notes, mode: v.staff.mode, W: 300 });
  if (v.keys) h += keyboardSVG({ marks: v.keys.marks });
  if (t.t === "kcount") h += keyboardSVG({ marks: { [t.k1]: "a", [t.k2]: "b" } });
  if (v.play) h += `<div class="row center"><button class="btn primary big" data-act="replay">▶ ${t.autoplay ? "Nochmal anhören" : "Anhören"}</button></div>`;
  return h ? `<div class="vis">${h}</div>` : "";
}
function optBtn(i, label, extra = "") { return `<button class="opt" data-i="${i}" ${extra}>${label}</button>`; }

function renderTask(t, el, onAnswer) {
  const area = el.querySelector(".answer");
  const done = () => el.classList.contains("answered");
  const checkBtn = `<div class="row"><button class="btn primary" data-act="check" disabled>Prüfen</button></div>`;
  let h = "";
  switch (t.t) {
    case "mc": {
      const order = t.keepOrder ? t.o.map((_, i) => i) : shuffle(t.o.map((_, i) => i));
      h = `<div class="opts${t.o.length > 4 ? " many" : ""}">${order.map(i => optBtn(i, t.o[i])).join("")}</div>`; break;
    }
    case "tf": h = `<div class="opts tf">${optBtn(1, "✓ Richtig")}${optBtn(0, "✗ Falsch")}</div>`; break;
    case "name": h = `<div class="opts names">${NUMNAMES.map((n, i) => optBtn(i + 1, `<span class="dot" style="background:${icol(i + 1)}"></span>${n}`)).join("")}</div>`; break;
    case "kcount": h = `<div class="opts nums">${Array.from({ length: 12 }, (_, i) => optBtn(i + 1, String(i + 1))).join("")}</div>`; break;
    case "gap": {
      let txt = esc(t.q).replace(/\{(\d)\}/g, (m, k) => `<select class="gapsel" data-k="${k}" aria-label="Lücke ${+k + 1}"><option value="">…</option>${shuffle(t.o[k].map((_, i) => i)).map(i => `<option value="${i}">${esc(t.o[k][i])}</option>`).join("")}</select>`);
      h = `<p class="gaptext">${txt}</p>${checkBtn}`; break;
    }
    case "order": h = `<div class="slots">${t.o.map((_, i) => `<span class="slot" data-s="${i}">${i + 1}</span>`).join("")}</div><div class="opts chips">${shuffle(t.o.map((_, i) => i)).map(i => optBtn(i, t.o[i])).join("")}</div><div class="row"><button class="btn ghost small" data-act="undo">Zurücksetzen</button><button class="btn primary" data-act="check" disabled>Prüfen</button></div>`; break;
    case "pairs": {
      const perm = shuffle(t.o.map((_, i) => i));
      h = `<div class="pairs">${t.l.map((l, i) => `<label class="pair"><span>${esc(l)}</span><select data-k="${i}"><option value="">wählen …</option>${perm.map(j => `<option value="${j}">${esc(t.o[j])}</option>`).join("")}</select></label>`).join("")}</div>${checkBtn}`; break;
    }
    case "sort": h = `<div class="sorts">${t.l.map((l, i) => `<div class="sortrow" data-k="${i}"><span>${esc(l)}</span><div class="seg">${t.bins.map((b, j) => `<button class="segb" data-b="${j}">${esc(b)}</button>`).join("")}</div></div>`).join("")}</div>${checkBtn}`; break;
    case "place": h = `<div class="placebox">${staffSVG({ notes: [t.base], mode: "mel", W: 300, tap: true, id: "placeStaff" })}<p class="pname" aria-live="polite">Tippe ins Notensystem</p><div class="nudge"><button class="btn ghost" data-act="down" aria-label="Note tiefer">▼ tiefer</button><button class="btn ghost" data-act="up" aria-label="Note höher">▲ höher</button></div></div>${checkBtn}`; break;
    case "ktap": h = `<div class="kbdwrap">${keyboardSVG({ marks: { [t.k1]: "a" } })}</div><p class="pname" aria-live="polite">Tippe eine Taste an.</p>${checkBtn}`; break;
  }
  area.innerHTML = h;
  const chk = area.querySelector('[data-act="check"]');
  // Antwortlogik je Typ
  if (["mc", "tf", "name", "kcount"].includes(t.t)) {
    area.querySelectorAll(".opt").forEach(b => b.onclick = () => { if (done()) return; b.classList.add("chosen"); onAnswer(t.t === "tf" ? b.dataset.i === "1" : +b.dataset.i); });
  }
  if (t.t === "gap" || t.t === "pairs") {
    const sels = [...area.querySelectorAll("select")];
    sels.forEach(s => s.onchange = () => { chk.disabled = sels.some(x => x.value === ""); });
    chk.onclick = () => { if (!done()) onAnswer(sels.map(s => +s.value)); };
  }
  if (t.t === "order") {
    const seq = []; const slots = [...area.querySelectorAll(".slot")];
    const upd = () => { slots.forEach((s, i) => { s.textContent = seq[i] != null ? t.o[seq[i]] : i + 1; s.classList.toggle("filled", seq[i] != null); }); area.querySelectorAll(".opt").forEach(b => b.disabled = seq.includes(+b.dataset.i)); chk.disabled = seq.length !== t.o.length; };
    area.querySelectorAll(".opt").forEach(b => b.onclick = () => { if (done()) return; seq.push(+b.dataset.i); upd(); });
    area.querySelector('[data-act="undo"]').onclick = () => { if (done()) return; seq.length = 0; upd(); };
    chk.onclick = () => { if (!done()) onAnswer(seq.slice()); };
  }
  if (t.t === "sort") {
    const val = t.l.map(() => null);
    area.querySelectorAll(".sortrow").forEach(r => r.querySelectorAll(".segb").forEach(b => b.onclick = () => {
      if (done()) return; val[+r.dataset.k] = +b.dataset.b; r.querySelectorAll(".segb").forEach(x => x.classList.toggle("on", x === b)); chk.disabled = val.includes(null);
    }));
    chk.onclick = () => { if (!done()) onAnswer(val.slice()); };
  }
  if (t.t === "place") {
    let cur = null; const box = area.querySelector(".placebox");
    const draw = () => {
      box.querySelector("svg").outerHTML = staffSVG({ notes: [t.base], mode: "mel", W: 300, tap: true, id: "placeStaff", ghost: cur == null ? null : { d: cur } });
      bindTap(); box.querySelector(".pname").textContent = cur == null ? "Tippe ins Notensystem" : "Deine Note: " + noteName({ d: cur, a: 0 }, true);
      chk.disabled = cur == null;
    };
    const set = d => { if (done()) return; cur = Math.max(-2, Math.min(13, d)); draw(); if (soundOn()) playMidi(midiOf({ d: cur, a: 0 }), .8); };
    function bindTap() {
      const svg = box.querySelector("svg");
      svg.onclick = e => { // nächstgelegene Stufe aus der Tippposition berechnen
        const r = svg.getBoundingClientRect(), y = (e.clientY - r.top) * (130 / r.height);
        set(Math.round(2 + (STAFF_YB - y) / 5));
      };
    }
    bindTap();
    area.querySelector('[data-act="up"]').onclick = () => set(cur == null ? t.base.d : cur + 1);
    area.querySelector('[data-act="down"]').onclick = () => set(cur == null ? t.base.d : cur - 1);
    chk.onclick = () => { if (!done() && cur != null) onAnswer(cur); };
  }
  if (t.t === "ktap") {
    let cur = null;
    const bind = () => area.querySelectorAll(".key").forEach(k => k.onclick = () => {
      if (done()) return; cur = +k.dataset.m; if (soundOn()) playMidi(cur, .9);
      area.querySelector(".kbdwrap").innerHTML = keyboardSVG({ marks: { [t.k1]: "a", [cur]: "sel" } }); bind();
      area.querySelector(".pname").textContent = "Gewählt: " + KEY_NAMES[mod(cur, 12)]; chk.disabled = false;
    });
    bind();
    chk.onclick = () => { if (!done() && cur != null) onAnswer(cur); };
  }
}

function checkTask(t, v) {
  switch (t.t) {
    case "gap": return v.every((x, i) => x === t.a[i]);
    case "order": return v.every((x, i) => x === i);
    case "pairs": return v.every((x, i) => x === i);
    case "sort": return v.every((x, i) => x === t.a[i]);
    default: return v === t.a;
  }
}
function correctHTML(t) {
  switch (t.t) {
    case "mc": return t.o[t.a];
    case "tf": return t.a ? "Richtig" : "Falsch";
    case "gap": return esc(t.q).replace(/\{(\d)\}/g, (m, k) => `<b>${esc(t.o[k][t.a[k]])}</b>`);
    case "order": return t.o.join(" → ");
    case "pairs": return t.l.map((l, i) => `${esc(l)} = <b>${esc(t.o[i])}</b>`).join(", ");
    case "sort": return t.bins.map((b, j) => `${b}: <b>${t.l.filter((_, i) => t.a[i] === j).join(", ")}</b>`).join(" · ");
    case "name": return NUMNAMES[t.a - 1];
    case "place": return noteName({ d: t.a, a: 0 }, true);
    case "kcount": return t.a + " Halbtöne";
    case "ktap": return KEY_NAMES[mod(t.a, 12)];
  }
  return "";
}
// Ergebnis in der Aufgabe sichtbar machen
function markTask(t, el, v, ok) {
  el.classList.add("answered");
  el.querySelectorAll("button.opt, .segb, select").forEach(b => b.disabled = true);
  const chk = el.querySelector('[data-act="check"]'); if (chk) chk.disabled = true;
  if (["mc", "tf", "name", "kcount"].includes(t.t)) {
    const right = t.t === "tf" ? (t.a ? "1" : "0") : String(t.a);
    el.querySelectorAll(".opt").forEach(b => { if (b.dataset.i === right) b.classList.add("right"); else if (b.classList.contains("chosen")) b.classList.add("wrong"); });
  }
  if (t.t === "sort") el.querySelectorAll(".sortrow").forEach(r => { const k = +r.dataset.k; r.classList.add(v[k] === t.a[k] ? "right" : "wrong"); });
  if (t.t === "pairs") el.querySelectorAll(".pair select").forEach(s => s.parentElement.classList.add(+s.value === +s.dataset.k ? "right" : "wrong"));
  if (t.t === "gap") el.querySelectorAll(".gapsel").forEach(s => s.classList.add(+s.value === t.a[+s.dataset.k] ? "right" : "wrong"));
  if (t.t === "place") {
    const box = el.querySelector(".placebox");
    box.querySelector("svg").outerHTML = staffSVG({ notes: [t.base], mode: "mel", W: 300, ghost: { d: v, color: ok ? "var(--good)" : "var(--bad)" } });
    if (soundOn()) playInterval(midiOf(t.base), midiOf({ d: v, a: 0 }), "mel");
  }
  if (t.t === "ktap") el.querySelector(".kbdwrap").innerHTML = keyboardSVG({ marks: { [t.k1]: "a", [v]: ok ? "good" : "bad", ...(ok ? {} : { [t.a]: "good" }) } });
}
// Lösungsweg (wird bei Fehlern gezeigt)
function howHTML(t) {
  if (t.t === "name") return staffSVG({ notes: t.notes, mode: t.mode, W: 300, count: true });
  if (t.t === "place") return staffSVG({ notes: [t.base, { d: t.a, a: 0 }], mode: "mel", W: 300, count: true, colors: [null, "var(--good)"] });
  if (t.t === "kcount") { const st = []; for (let m = t.k1; m <= t.k2; m++) st.push(m); return keyboardSVG({ marks: { [t.k1]: "a", [t.k2]: "b" }, steps: st }); }
  if (t.t === "ktap") { const st = []; for (let m = t.k1; m <= t.a; m++) st.push(m); return keyboardSVG({ marks: { [t.k1]: "a", [t.a]: "good" }, steps: st }); }
  if (t.how && t.how.keys) return keyboardSVG(t.how.keys);
  return "";
}
