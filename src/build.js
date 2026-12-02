// Baut das Spiel als eine einzige HTML-Datei aus den Quelldateien in src/.
// Aufruf: node src/build.js
//   index.html                 -> komplette Seite für GitHub Pages
//   dist/artifact.html         -> dieselbe Seite ohne <html>-Gerüst (für claude.ai)
const fs = require("fs");
const path = require("path");
const src = p => fs.readFileSync(path.join(__dirname, p), "utf8");
const body =
  src("head.html").replace("</style>", src("style.css") + "</style>") +
  '\n<main id="app" lang="de"></main>\n<script>\n' +
  ["music.js", "data.js", "ui.js", "report.js", "engine.js"].map(src).join("\n") +
  "\n</script>\n";
const full = '<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
  body.replace('\n<main id="app"', '\n</head>\n<body>\n<main id="app"') + "</body>\n</html>\n";
const root = path.join(__dirname, "..");
fs.writeFileSync(path.join(root, "index.html"), full);
fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist", "artifact.html"), body);
console.log("gebaut: index.html (" + Math.round(full.length / 1024) + " KB)");
