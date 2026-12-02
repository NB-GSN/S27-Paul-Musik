# Intervall-Expedition 🎵

Lernspiel für den Musiktest in Klasse 7 (Gymnasium NRW) zum Thema **Intervalle**.
Paul klettert über acht Lager von der Prima bis zur Oktave auf den Klangberg und besiegt oben den **Misston**.
Als Belohnung gibt es einen **Lernzettel** und eine **Auswertung** mit Stärken, Schwächen und Lerntipps.

**Spielen:** https://nb-gsn.github.io/S27-Paul-Musik/ (sobald GitHub Pages eingeschaltet ist)

## Inhalte

| Lager | Thema |
|---|---|
| 1 · Tal der Töne | Was ist ein Intervall? melodisch und harmonisch, Anfangston zählt mit |
| 2 · Namensbrücke | Prima bis Oktave, lateinische Zahlen, Eselsbrücken |
| 3 · Notenpfad | Intervalle im Violinschlüssel bestimmen (auf- und abwärts, gleichzeitig) |
| 4 · Schreibwerkstatt | Die zweite Note selbst notieren |
| 5 · Tastenhöhle | Halbtöne und Ganztöne an der Klaviatur, e–f und h–c |
| 6 · Groß-oder-klein-Grat | reine, große und kleine Intervalle (auch mit ♯ und ♭) |
| 7 · Echoschlucht | Intervalle hören, mit Merkliedern |
| 8 · Klangwolken | Konsonanz und Dissonanz, Wirkung |

Dazu: **Faktenblitz** (10 schnelle Wissensfragen), **Hörlabor** (alle 13 Intervalle zum Anhören),
**Trainingslager** (falsch gelöste Aufgaben werden wiederholt) und ein **Elternbereich**.
Die Aufgaben in Noten, an der Klaviatur und beim Hören werden bei jeder Runde neu erzeugt.
Bei Fehlern zeigt das Spiel den Lösungsweg (Stufen oder Halbtöne werden durchnummeriert).

Der Spielstand wird nur im Browser des Geräts gespeichert (localStorage). Die Töne entstehen im Browser (Web Audio), es werden keine Audiodateien geladen.

## Aufbau

- `index.html`: das fertige Spiel in einer Datei
- `src/`: Quelldateien (`music.js` Theorie, Klang, Notensystem, Klaviatur; `data.js` Wissen und Aufgaben; `ui.js` Aufgabentypen; `report.js` Auswertung und Lernzettel; `engine.js` Spielablauf)
- `qr/qr-intervall-expedition.png`: QR-Plakat zum Scannen mit dem Tablet

Neu bauen: `node src/build.js`

## GitHub Pages einschalten

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, Ordner `/ (root)` → Save.
