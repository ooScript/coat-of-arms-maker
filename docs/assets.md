[Home](../README.md) · [简体中文](assets.zh-CN.md) · [Local setup](local.md)

# Asset library

[Download the asset pack ZIP](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip)

1. Download and unzip the archive.
2. Open `asset-pack/index.html` in your browser.
3. Browse a category and select a thumbnail to open its transparent image. Save the file for your noncommercial composition.

The pack contains **655 individual assets**: 599 shield charges (177 full-color illustrations and 422 recolorable vectors) and 56 exterior ornaments. It also includes the license and `catalog.json` with names, stable IDs, categories, composition notes and reading links. Personal uploads are not part of this collection.

![Heraldic compositions made with the library](../art/compositions-preview.webp)

The color illustrations are original designs created with AI assistance. The vectors are authored SVG geometry. Animal poses have distinct silhouettes; recolors and mirrored copies do not count as new assets. Reading links provide context for historical forms and modern interpretations. Meanings can vary with the composition.

## Use in the editor

Open **Charges** for shield figures, or the exterior libraries for supporters, helmets, crests and other ornaments. Choose **Color** or **Vector** where both are available. Click to add, then move, resize, recolor or reflect the layer. Save **Project** to retain editable layers; export **PNG** or **SVG** for a finished image. See the [editor guide](guide.md).

## Export the pack from source

Follow [local setup](local.md), then run `npm run export:assets`. This creates `asset-pack/` with the files and browsable catalog described above.

## License

Code and supplied artwork use the [Coat of Arms Editor Noncommercial License 1.0](../LICENSE). You may study, modify, self-host and redistribute them for noncommercial purposes under its terms. Retain the license and copyright notice and mark modifications when redistributing. Commercial work, paid services, ad-supported services and sales of included artwork require separate written permission. Third-party dependencies retain their own licenses.
