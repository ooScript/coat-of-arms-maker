[English](local.md) · [简体中文](local.zh-CN.md) · [Español](local.es.md) · [Français](local.fr.md) · [Deutsch](local.de.md) · [日本語](local.ja.md)

# Den Editor auf deinem Computer verwenden

## Die fertige Version öffnen

1. [Lade den Offline-Editor herunter (HTML)](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-editor-offline.html).
2. Speichere die Datei und öffne sie in einem aktuellen Browser. Falls der Link den Quelltext anzeigt, speichere die Datei mit der Endung `.html`.
3. Wähle eine Vorlage unter **Templates** oder beginne mit **Blank**. Die Oberfläche ist auf Englisch. Füge mit **Charges** Figuren hinzu, bearbeite Ebenen unter **Layers** und trage unter **Motto** einen Wahlspruch ein.
4. Speichere das fertige Bild und das bearbeitbare Projekt mit den unten beschriebenen Optionen.

Diese Version braucht weder Node.js noch eine Installation. Du kannst die HTML-Datei auf einen anderen Computer kopieren und ohne Internetverbindung arbeiten. Nur die Links zu Websites und Quellen benötigen Internet. Die eigenständige Anwendung verarbeitet deine Entwürfe im Browser und lädt sie nicht auf einen Server hoch.

## Speichern und weiterarbeiten

| Option | Ergebnis |
| --- | --- |
| **Download → PNG** | Transparentes Bild mit 2048 Pixeln an der längeren Seite. |
| **Download → SVG** | Eigenständige Bilddatei mit Vektorpfaden und Text; Farbillustrationen und importierte Bilder bleiben eingebettete Rasterbilder. |
| **Download → Project** | JSON-Datei mit Ebenen, Farben, Text und deinen importierten Bildern. |
| **Open project** | Öffnet ein gespeichertes Projekt zur weiteren Bearbeitung. |

Dateien landen im Downloadordner des Browsers oder am gewählten Speicherort. Speichere für jede Version, die du behalten möchtest, eine eigene Projektdatei.

## Aus dem Quellcode erstellen

Installiere Node.js **22.12 oder eine neuere unterstützte LTS-Version** mit npm. Die erstmalige Installation der Abhängigkeiten benötigt Internet.

Klicke auf der Repository-Seite auf **Code → Download ZIP**, entpacke die Datei und öffne ein Terminal im Ordner mit `package.json`. Führe `npm ci` und anschließend `npm run offline` aus.

Wenn du Git bevorzugst:

```sh
git clone https://github.com/ooScript/coat-of-arms-maker.git
cd coat-of-arms-maker
npm ci
npm run offline
```

Öffne `dist/coat-of-arms-editor-offline.html` im Browser. Diese einzelne Datei enthält die Grafiken und Lizenzhinweise.

Für die Entwicklung startest du `npm run dev` und öffnest die im Terminal angezeigte lokale Adresse. Mit Strg+C stoppst du den Server. Um alle 655 Elemente einzeln zu exportieren, führe `npm run export:assets` aus und öffne `asset-pack/index.html`; weitere Hinweise stehen in der [Anleitung zur Grafiksammlung](assets.de.md).

Für Code und mitgelieferte Grafiken ist gemäß [LICENSE](../LICENSE) nur die nichtkommerzielle Nutzung erlaubt. Bewahre bei der Weitergabe die Lizenz und Hinweise auf; kommerzielle Nutzung erfordert eine gesonderte schriftliche Erlaubnis.

[Zur Startseite](../README.de.md)
