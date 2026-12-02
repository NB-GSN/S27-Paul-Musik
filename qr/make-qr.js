// Erzeugt das QR-Plakat im Spiel-Look (qr/qr-intervall-expedition.png). Aufruf: node qr/make-qr.js
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const M = JSON.parse(fs.readFileSync(path.join(__dirname, "matrix.json")));
const n = M.length, S = 22, size = n * S;
const finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
const mid = n / 2, hole = 4.2;
let mods = "";
const cols = ["#8E8478", "#D44B42", "#E07F2E", "#C9A227", "#4E9E48", "#22999A", "#3F70C4", "#8657BF"];
for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
  if (!M[r][c] || finder(r, c)) continue;
  if (Math.abs(r + .5 - mid) < hole && Math.abs(c + .5 - mid) < hole) continue;
  mods += `<rect x="${c * S}" y="${r * S}" width="${S}" height="${S}" rx="3" fill="#1C2330"/>`;
}
const fp = (x, y, col) => `<rect x="${x + 7}" y="${y + 7}" width="${7 * S - 14}" height="${7 * S - 14}" rx="30" fill="none" stroke="#1C2330" stroke-width="${S - 4}"/><rect x="${x + 2 * S}" y="${y + 2 * S}" width="${3 * S}" height="${3 * S}" rx="16" fill="#1C2330"/><circle cx="${x + 3.5 * S}" cy="${y + 3.5 * S}" r="${0.55 * S}" fill="${col}"/>`;
mods += fp(0, 0, cols[1]) + fp((n - 7) * S, 0, cols[4]) + fp(0, (n - 7) * S, cols[7]);
const tonio = `<g transform="translate(${size / 2 - 48},${size / 2 - 62}) scale(.95)"><path d="M66 70 V8 q2 0 4 2 q16 14 22 32 q-10 -14 -24 -16" fill="#4E9E48" stroke="#1C2330" stroke-width="3" stroke-linejoin="round"/><line x1="66" y1="70" x2="66" y2="8" stroke="#1C2330" stroke-width="5" stroke-linecap="round"/><ellipse cx="45" cy="72" rx="27" ry="21" transform="rotate(-18 45 72)" fill="#E6B653" stroke="#1C2330" stroke-width="3"/><circle cx="36" cy="66" r="5" fill="#fff"/><circle cx="54" cy="61" r="5" fill="#fff"/><circle cx="37" cy="67" r="2.4" fill="#1C2330"/><circle cx="55" cy="62" r="2.4" fill="#1C2330"/><path d="M36 70 q9 9 18 0" stroke="#1C2330" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,800&family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@500&family=Noto+Music&display=block">
<style>body{margin:0;width:700px;height:1000px;font-family:"Atkinson Hyperlegible",sans-serif;background:linear-gradient(#CFE1E8,#F2E5CC 70%);position:relative;overflow:hidden;color:#1C2330}
.staff{position:absolute;left:0;right:0;top:46px;height:80px}
.k{position:absolute;top:58px;width:100%;text-align:center;font-family:"JetBrains Mono";letter-spacing:.18em;font-size:16px;color:#1C6A5C}
h1{position:absolute;top:84px;width:100%;text-align:center;margin:0;font-family:Fraunces;font-size:66px;letter-spacing:-.02em}
.sub{position:absolute;top:178px;width:100%;text-align:center;font-size:21px;line-height:1.4;color:#3A4250}
.qr{position:absolute;left:${350 - 225}px;top:262px;width:450px;height:450px;background:#FFFEF9;border-radius:34px;box-shadow:0 20px 50px -20px rgba(28,35,48,.5),0 0 0 3px #1C2330;padding:22px;box-sizing:border-box}
.qr svg{width:100%;height:100%}
.cta{position:absolute;top:736px;width:100%;text-align:center;font-weight:700;font-size:25px}
.url{position:absolute;top:772px;width:100%;text-align:center;font-family:"JetBrains Mono";font-size:17px;color:#566070}
.mt{position:absolute;bottom:0;left:0;width:700px;height:200px}</style></head><body>
<svg class="staff" viewBox="0 0 700 80" preserveAspectRatio="none">${[0, 1, 2, 3, 4].map(k => `<path d="M0 ${12 + k * 12} C 200 ${2 + k * 12}, 420 ${26 + k * 12}, 700 ${8 + k * 12}" stroke="#1C2330" stroke-opacity=".12" fill="none" stroke-width="1.4"/>`).join("")}</svg>
<div class="k">MUSIK · INTERVALLE · KLASSE 7</div><h1>Intervall-Expedition</h1>
<div class="sub">Von der Prima bis zur Oktave auf den Klangberg.<br>Besiege den Misston und hol dir deinen Lernzettel!</div>
<div class="qr"><svg viewBox="0 0 ${size} ${size}">${mods}${tonio}</svg></div>
<div class="cta">Mit dem Tablet scannen und losspielen</div><div class="url">nb-gsn.github.io/S27-Paul-Musik</div>
<svg class="mt" viewBox="0 0 700 200"><path d="M0 200 L0 120 L90 70 L170 110 L260 40 L340 90 L420 30 L470 52 L560 4 L640 70 L700 50 L700 200Z" fill="#A9BFAE"/><path d="M560 4 L528 40 L546 36 L558 50 L570 34 L588 44 L596 34Z" fill="#fff"/><path d="M0 200 L0 160 L150 140 L300 165 L470 120 L600 150 L700 130 L700 200Z" fill="#86A291"/>
${[[60, 150, 1], [150, 132, 2], [240, 120, 3], [330, 138, 4]].map(([x, y, i]) => `<g transform="translate(${x},${y}) rotate(-18)"><ellipse rx="17" ry="12" fill="${cols[i - 1]}" stroke="#1C2330" stroke-width="2.5"/></g><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="15">${i}</text>`).join("")}</svg>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 700, height: 1000 }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: "networkidle" }); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(__dirname, "qr-intervall-expedition.png") }); await b.close(); console.log("QR-Plakat gebaut");
})();
