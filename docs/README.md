# Documentation

These guides explain the standalone editor, asset downloads and local builds. They use the editor's English interface labels and the release's file layout. The root README files introduce the project in six languages; these pages provide the detailed steps behind their links.

| Language | Assets | Local use | Complete guide |
| --- | --- | --- | --- |
| English | [Asset library](assets.md) | [Local setup](local.md) | [Editor and developer guide](guide.md) |
| 简体中文 | [素材库](assets.zh-CN.md) | [本地使用](local.zh-CN.md) | [编辑与开发指南](guide.zh-CN.md) |
| Español | [Recursos](assets.es.md) | [Uso local](local.es.md) | [English](guide.md) |
| Français | [Ressources](assets.fr.md) | [Utilisation locale](local.fr.md) | [English](guide.md) |
| Deutsch | [Motive](assets.de.md) | [Lokale Nutzung](local.de.md) | [English](guide.md) |
| 日本語 | [素材](assets.ja.md) | [ローカルで使う](local.ja.md) | [English](guide.md) |

## Contents and maintenance

- `assets*.md` explains browsing all 655 original assets in the GitHub [category folders](../assets/), individual downloads, both ZIP layouts, source exports and noncommercial use. The category pack retains `asset-pack/index.html`; its catalog uses category paths.
- `local*.md` covers the downloadable offline editor, source installation and asset export.
- `guide.md` and `guide.zh-CN.md` preserve detailed editor operations, data limits, development and integration instructions.
- [Preview images](images/README.md) show transparent finished-design previews for the root README galleries: Valour and Rest, Jade Estuary and Angel Vigil. These PNG files illustrate editable presets. The `images/gallery/` WebP previews show three examples from each of the 20 asset categories and link from all six root README galleries to `assets/`. These generated documentation images do not need source-code headers.

The guides link to the [source](../src/README.md), [artwork](../art/README.md), [scripts](../scripts/README.md) and [tests](../tests/README.md) for implementation details. `npm run export:assets` produces the original flat `asset-pack/`; `npm run export:gallery` produces the browsable `assets/` folders and `asset-pack/by-category/`. The [preview renderer](../scripts/README.md#category-previews) refreshes the separate contact sheets. Keep command names, counts, download paths and license descriptions aligned across translations. Code and artwork remain covered by the [noncommercial license](../LICENSE).
