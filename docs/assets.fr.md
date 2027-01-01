[English](assets.md) · [简体中文](assets.zh-CN.md) · [Español](assets.es.md) · [Français](assets.fr.md) · [Deutsch](assets.de.md) · [日本語](assets.ja.md)

# Télécharger et parcourir les éléments graphiques

[Télécharger les 655 éléments (ZIP)](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip).

1. Téléchargez puis décompressez l’archive ZIP.
2. Ouvrez `asset-pack/index.html` dans votre navigateur.
3. Parcourez les catégories et cliquez sur une miniature pour ouvrir l’image transparente. Conservez le dossier entier pour préserver les liens du catalogue.

Le paquet contient 599 figures pour l’écu (177 illustrations en couleur et 422 dessins vectoriels recolorables) et 56 ornements extérieurs : **655 éléments distincts**. Il comprend `catalog.json`, des notes sur les formes et leur composition, des références et la licence. Les changements de couleur et les reflets ne sont pas comptés séparément.

## Utilisation et exportation

Dans l’éditeur, ouvrez **Charges** pour ajouter des figures et **All parts** pour trouver les ornements extérieurs. L’interface est en anglais. Modifiez les couleurs, la position et la taille, puis enregistrez avec **Download → PNG** ou **SVG**. Les illustrations en couleur restent des images matricielles intégrées au SVG. **Download → Project** enregistre le projet JSON modifiable ; **Open project** permet de le reprendre.

Pour générer le paquet depuis les sources, suivez le [guide local](local.fr.md), installez les dépendances avec `npm ci` et lancez `npm run export:assets`. Le résultat se trouve dans `asset-pack/`. Vos images importées ne font pas partie du paquet public.

## Licence

Le code et les illustrations sont réservés à un usage non commercial selon [LICENSE](../LICENSE). Lors d’une redistribution, conservez la licence et les mentions de droit d’auteur et signalez vos modifications. La vente des éléments, leur utilisation dans un travail commercial ou l’exploitation d’un service payant ou financé par la publicité nécessitent une autorisation écrite distincte.

[Revenir à l’accueil](../README.fr.md)
