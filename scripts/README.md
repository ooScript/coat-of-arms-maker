# Local builds and asset exports

These scripts run in the source directory with Node and the installed development dependencies. They use local files only.

- `embed-art.mjs` sorts lowercase WebP artwork filenames under `art/`, excluding README previews, and writes the ignored `src/art-data.ts` inline image module with the full license for the download dialog. The dev, test, build and asset export commands regenerate it. Tests verify that every file matches a catalog entry.
- `export-assets.tsx` uses the shared renderer to write individual transparent SVGs and WebPs for 599 charges (177 color illustrations and 422 vectors) and 56 exterior ornaments, totaling 655 assets in their native proportions with steel helmets and individual supporter palettes, a script-free visual catalog in `index.html`, `catalog.json` and the license into `asset-pack/`. The generated index maps each file to its ID, label, category, note and reference URL. It exports only built-in assets, never project-local uploads. Use a fresh output directory for releases to avoid stale files.
- `offline.mjs` inlines the Vite bundle and dependency notices into a single local HTML file in `dist/` after `npm run offline` builds the app. It expects the standalone build to have one JS entry and no external chunks.

- `export-gallery.ts` reads the completed `asset-pack/` catalog and originals, reuses the editor’s 13 charge families and seven exterior areas, and copies each original once into `assets/`. Multiple populated subjects receive subdirectories; one-subject families remain flat. Every level includes a linked GitHub README with compact preview rows and image/description tables that preserve original aspect ratios, and `catalog.json` preserves original metadata with classified paths plus `family` and `subcategory` labels. It also creates `asset-pack/by-category/` with identical originals, catalog, license and a script-free grouped HTML index for offline ZIP browsing. `npm run export:gallery` first refreshes the source pack. Generation validates all 655 IDs, metadata, filenames, families, group membership, missing originals and unknown/stale files before writing; it never deletes files. Identical outputs are left untouched on reruns. No dependencies or network access are required beyond the installed development tools. Generated JSON, images and license copies are documented here rather than given source headers.

## Category previews

The [preview renderer](gallery-previews.mjs) uses three curated IDs per family from `assets/catalog.json`. It generates twenty WebP contact sheets under [docs/images/gallery/](../docs/images/gallery/). The editor, tests and both asset exports work without the optional renderer.

To change the featured illustrations, update the selection after running `npm run export:gallery`. In a development checkout with Node.js 22.12 or later, run the following commands.

```sh
npm install --no-save --package-lock=false sharp@0.35.2
node scripts/gallery-previews.mjs
```

Inspect the thumbnails at phone width before committing. Keep the contact sheets out of the downloadable asset count and distribute the original transparent files with the license.
