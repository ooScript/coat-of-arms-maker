# Local builds and asset exports

These scripts run in the source directory with Node and the installed development dependencies. They use local files only.

- `embed-art.mjs` sorts lowercase WebP artwork filenames under `art/`, excluding README previews, and writes the ignored `src/art-data.ts` inline image module with the full license for the download dialog. The dev, test, build and asset export commands regenerate it. Tests verify that every file matches a catalog entry.
- `export-assets.tsx` uses the shared renderer to write individual transparent SVGs and WebPs for 599 charges (177 color illustrations and 422 vectors) and 56 exterior ornaments, totaling 655 assets in their native proportions with steel helmets and individual supporter palettes, a script-free visual catalog in `index.html`, `catalog.json` and the license into `asset-pack/`. The generated index maps each file to its ID, label, category, note and reference URL. It exports only built-in assets, never project-local uploads. Use a fresh output directory for releases to avoid stale files.
- `offline.mjs` inlines the Vite bundle and dependency notices into a single local HTML file in `dist/` after `npm run offline` builds the app. It expects the standalone build to have one JS entry and no external chunks.
