[English](assets.md) · [简体中文](assets.zh-CN.md) · [Español](assets.es.md) · [Français](assets.fr.md) · [Deutsch](assets.de.md) · [日本語](assets.ja.md)

# Grafiken herunterladen und durchsuchen

**[Alle 655 Elemente auf GitHub ansehen](../assets/)** · **[Nach Kategorien herunterladen (ZIP)](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets-by-category.zip)**

Durchsuche die [Kategorieordner](../assets/), etwa [Tiere → Landtiere](../assets/animals/beasts/) oder [Schildhalter → Fabelwesen](../assets/supporters/mythical/). Öffne eine Bilddatei und klicke in GitHub auf **Download raw file**, um das einzelne Original herunterzuladen.

Die nach Kategorien geordnete ZIP-Datei enthält weiterhin den Katalog `asset-pack/index.html`. Die Bilder liegen in Ordnern nach Gruppe und Unterkategorie; das Feld `file` in `catalog.json` verweist auf den jeweiligen Kategoriepfad. Bewahre den gesamten Ordner auf, damit die Verknüpfungen funktionieren.

Die [ursprüngliche ZIP-Datei ohne Unterordner](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip) bleibt verfügbar.

1. Lade die ZIP-Datei herunter und entpacke sie.
2. Öffne `asset-pack/index.html` im Browser.
3. Durchsuche die Kategorien und klicke auf ein Vorschaubild, um die transparente Grafik zu öffnen. Bewahre den gesamten Ordner auf, damit die Katalogverknüpfungen funktionieren.

Die Sammlung enthält 599 Schildfiguren (177 Farbillustrationen und 422 umfärbbare Vektorgrafiken) sowie 56 äußere Zierelemente: **655 eigenständige Elemente**. Enthalten sind außerdem `catalog.json`, Erläuterungen zu Formen und Gestaltung, Quellen und die Lizenz. Farbvarianten und Spiegelungen werden nicht zusätzlich gezählt.

## Verwenden und exportieren

Öffne im Editor **Charges**, um Schildfiguren einzufügen, und **All parts** für die äußeren Zierelemente. Die Oberfläche ist auf Englisch. Passe Farben, Position und Größe an und speichere das Ergebnis mit **Download → PNG** oder **SVG**. Farbillustrationen bleiben im SVG als Rasterbilder eingebettet. **Download → Project** speichert das bearbeitbare JSON-Projekt; mit **Open project** kannst du es wieder öffnen.

Folge der [Anleitung zur lokalen Verwendung](local.de.md) und installiere die Abhängigkeiten mit `npm ci`. `npm run export:assets` erstellt die ursprüngliche Sammlung ohne Unterordner in `asset-pack/`. `npm run export:gallery` erzeugt die auf GitHub durchsuchbaren Ordner in `assets/` und die kategorisierte Sammlung in `asset-pack/by-category/`. Öffne nach dem Entpacken der Kategorie-ZIP `asset-pack/index.html`. Persönlich importierte Bilder gehören nicht zur öffentlichen Sammlung.

## Lizenz

Code und Grafiken dürfen gemäß [LICENSE](../LICENSE) für nichtkommerzielle Zwecke verwendet werden. Bewahre bei der Weitergabe die Lizenz und Urheberrechtshinweise auf und kennzeichne Änderungen. Der Verkauf der Grafiken, ihr Einsatz für kommerzielle Arbeiten sowie kostenpflichtige oder werbefinanzierte Dienste erfordern eine gesonderte schriftliche Erlaubnis.

[Zur Startseite](../README.de.md)
