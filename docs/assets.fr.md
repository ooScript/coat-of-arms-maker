[English](assets.md) · [简体中文](assets.zh-CN.md) · [Español](assets.es.md) · [Français](assets.fr.md) · [Deutsch](assets.de.md) · [日本語](assets.ja.md)

# Télécharger et parcourir les éléments graphiques

**[Voir les 655 éléments sur GitHub](../assets/)** · **[Télécharger par catégorie (ZIP)](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets-by-category.zip)**

Parcourez les [dossiers par catégorie](../assets/), par exemple [animaux → bêtes](../assets/animals/beasts/) ou [supports → créatures mythiques](../assets/supporters/mythical/). Ouvrez un fichier image, puis cliquez sur **Download raw file** dans GitHub pour télécharger cet original.

Le ZIP par catégorie conserve le catalogue `asset-pack/index.html` et range les images dans des dossiers par famille et sous-catégorie. Chaque champ `file` de `catalog.json` indique le chemin de sa catégorie. Conservez le dossier complet pour préserver les liens.

Le [ZIP original sans sous-dossiers](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip) reste disponible.

1. Téléchargez puis décompressez l’archive ZIP.
2. Ouvrez `asset-pack/index.html` dans votre navigateur.
3. Parcourez les catégories et cliquez sur une miniature pour ouvrir l’image transparente. Conservez le dossier entier pour préserver les liens du catalogue.

Le paquet contient 599 figures pour l’écu (177 illustrations en couleur et 422 dessins vectoriels recolorables) et 56 ornements extérieurs : **655 éléments distincts**. Il comprend `catalog.json`, des notes sur les formes et leur composition, des références et la licence. Les changements de couleur et les reflets ne sont pas comptés séparément.

## Utilisation et exportation

Dans l’éditeur, ouvrez **Charges** pour ajouter des figures et **All parts** pour trouver les ornements extérieurs. L’interface est en anglais. Modifiez les couleurs, la position et la taille, puis enregistrez avec **Download → PNG** ou **SVG**. Les illustrations en couleur restent des images matricielles intégrées au SVG. **Download → Project** enregistre le projet JSON modifiable ; **Open project** permet de le reprendre.

Suivez le [guide local](local.fr.md) et installez les dépendances avec `npm ci`. `npm run export:assets` génère le paquet original sans sous-dossiers dans `asset-pack/`. `npm run export:gallery` crée les dossiers consultables sur GitHub dans `assets/` et le paquet par catégorie dans `asset-pack/by-category/`. Après décompression du ZIP par catégorie, ouvrez `asset-pack/index.html`. Vos images importées ne font pas partie du paquet public.

## Licence

Le code et les illustrations sont réservés à un usage non commercial selon [LICENSE](../LICENSE). Lors d’une redistribution, conservez la licence et les mentions de droit d’auteur et signalez vos modifications. La vente des éléments, leur utilisation dans un travail commercial ou l’exploitation d’un service payant ou financé par la publicité nécessitent une autorisation écrite distincte.

[Revenir à l’accueil](../README.fr.md)
