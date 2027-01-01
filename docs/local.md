[Home](../README.md) · [简体中文](local.zh-CN.md) · [Assets](assets.md)

# Run the editor locally

The editor interface is in English. Your design is processed in your browser.

## Open the ready-to-use edition

1. [Download the offline HTML file](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-editor-offline.html) and save it to your computer.
2. Open `coat-of-arms-editor-offline.html` in a current browser.
3. Choose a template, adjust its layers and open **Download**. Choose **PNG** or **SVG** for a picture, and **Project** for an editable JSON file. Use **Open project** to resume later.

No Node.js installation is needed for this edition. You can copy the HTML file to another computer and edit offline. Website and reading links need an internet connection. Save a Project before clearing browser data.

## Build from source

Install Node.js 22.12 or a newer supported LTS version with npm. Initial dependency installation needs network access.

1. On the repository page choose **Code → Download ZIP**, then extract it. Alternatively, clone it:

   ```sh
   git clone https://github.com/ooScript/coat-of-arms-maker.git
   cd coat-of-arms-maker
   ```

2. In the folder containing `package.json`, install dependencies and build:

   ```sh
   npm ci
   npm run offline
   ```

3. Open `dist/coat-of-arms-editor-offline.html` in your browser. The single file includes artwork and license notices.

## Start a local development server

After `npm ci`, run `npm run dev`. Open the URL Vite prints, usually [http://127.0.0.1:5173](http://127.0.0.1:5173). Stop the server with Ctrl+C.

Use `npm run build` for a conventional static build in `dist/`, `npm run preview` to preview it and `npm test` for the test suite. A noncommercial static host can serve `dist/` from its site root.

## Export individual assets

Run `npm run export:assets`. Open the generated `asset-pack/index.html` to browse all 655 individual assets. The [downloadable ZIP](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip) contains the same folder layout: unzip it before opening `asset-pack/index.html`.

## Continue creating

The [complete guide](guide.md) covers layers, imports, templates, mobile controls, exports and integration. Code and included artwork are for [noncommercial use](../LICENSE). Commercial use requires separate written permission.
