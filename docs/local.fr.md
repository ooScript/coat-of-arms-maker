[English](local.md) · [简体中文](local.zh-CN.md) · [Español](local.es.md) · [Français](local.fr.md) · [Deutsch](local.de.md) · [日本語](local.ja.md)

# Utiliser l’éditeur sur votre ordinateur

## Ouvrir la version prête à l’emploi

1. [Téléchargez l’éditeur hors connexion (HTML)](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-editor-offline.html).
2. Enregistrez le fichier et ouvrez-le dans un navigateur récent. Si le lien affiche le code, enregistrez le fichier avec l’extension `.html`.
3. Choisissez un modèle dans **Templates** ou commencez avec **Blank**. L’interface est en anglais. Ajoutez des figures avec **Charges**, ajustez les calques dans **Layers** et saisissez une devise dans **Motto**.
4. Enregistrez l’image terminée ainsi que le projet modifiable à l’aide des options ci-dessous.

Cette version ne nécessite ni Node.js ni installation. Vous pouvez copier le fichier HTML sur un autre ordinateur et travailler hors connexion. Seuls les liens vers les sites et les références nécessitent internet. L’application autonome traite les créations dans le navigateur sans les envoyer à un serveur.

## Enregistrer et reprendre un projet

| Option | Résultat |
| --- | --- |
| **Download → PNG** | Image transparente de 2 048 pixels sur son côté le plus long. |
| **Download → SVG** | Image autonome avec tracés vectoriels et texte ; les illustrations en couleur et les images importées restent des images matricielles intégrées. |
| **Download → Project** | Fichier JSON contenant les calques, les couleurs, le texte et vos images importées. |
| **Open project** | Ouvre un projet enregistré pour poursuivre sa modification. |

Les fichiers sont enregistrés dans le dossier de téléchargement du navigateur ou à l’emplacement choisi. Enregistrez un projet pour chaque version à conserver.

## Compiler à partir des sources

Installez Node.js **22.12 ou une version LTS compatible plus récente**, avec npm. La première installation des dépendances nécessite internet.

Sur la page du dépôt, cliquez sur **Code → Download ZIP**, décompressez l’archive et ouvrez un terminal dans le dossier contenant `package.json`. Lancez `npm ci`, puis `npm run offline`.

Si vous préférez Git :

```sh
git clone https://github.com/ooScript/coat-of-arms-maker.git
cd coat-of-arms-maker
npm ci
npm run offline
```

Ouvrez `dist/coat-of-arms-editor-offline.html` dans votre navigateur. Ce fichier unique contient les illustrations et les mentions de licence.

Pour développer, lancez `npm run dev` et ouvrez l’adresse locale affichée dans le terminal. Arrêtez le serveur avec Ctrl+C. Pour exporter les 655 éléments séparément, lancez `npm run export:assets` et ouvrez `asset-pack/index.html` ; consultez le [guide des éléments graphiques](assets.fr.md).

Le code et les éléments fournis sont réservés à un usage non commercial selon [LICENSE](../LICENSE). Conservez la licence et les mentions lors du partage ; les usages commerciaux nécessitent une autorisation écrite distincte.

[Revenir à l’accueil](../README.fr.md)
