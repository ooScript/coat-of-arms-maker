# Coat of Arms Maker – Free Heraldry Editor

Design a shield or a full coat of arms in your browser, then save a transparent picture or a project with editable layers. The editor runs locally with no account, server-side rendering service, analytics or API key. The code and artwork are **free for noncommercial use** under the [included license](LICENSE).

Free editor on the [official site](https://coatofarmsmaker.org/coat-of-arms-editor) (coming soon) · [Coat of Arms Maker](https://coatofarmsmaker.org/) · [中文使用说明](#中文使用说明)

## Download and run locally

Build a single HTML file, then open it in your browser to work offline. Install Node.js 22.12 or a newer supported LTS version with npm. Run the following commands in a terminal.

```sh
git clone https://github.com/ooScript/coat-of-arms-maker.git
cd coat-of-arms-maker
npm ci
npm run offline
```

Alternatively, use **Code → Download ZIP** on the repository page, extract the archive and run the last two commands in the folder containing `package.json`. Initial dependency installation needs network access.

Open `dist/coat-of-arms-editor-offline.html` in a current browser. You can copy that single file to another computer and use it without an internet connection. Only the optional website and reading links need a connection. Choose **Download → PNG** or **SVG** to save your finished picture, and **Download → Project** to keep editable layers.

For development, run `npm run dev` and open the local URL Vite prints, usually [http://127.0.0.1:5173](http://127.0.0.1:5173). Stop the server with Ctrl+C.

[![Angel Vigil with human supporters, 15 people, devotional charges, helmets and crests](art/vigil-preview.webp)](art/vigil-preview.webp)

[![Harbor Watch, Forest Pact and Citadel Oath with editable supporters, crests and bases](art/full-arms-preview.webp)](art/full-arms-preview.webp)

[![Twenty editable heraldic compositions from the editor](art/compositions-preview.webp)](art/compositions-preview.webp)

## Features

- **655 original assets:** 599 shield charges (177 transparent color illustrations and 422 recolorable vectors), plus 56 exterior ornaments. Each includes a field note and reading reference; recolors and reflections are editing choices, not extra assets.
- **All parts** opens an illustrated guide. Select a label or search for a part or design. Searching for “lion” lets you choose between a template, a charge on the shield, a figure above the helm and a supporter beside the shield. Browsing leaves the drawing unchanged.
- **Charges** groups the shield library into Animals, Mythical, People, Faith, Plants, Armory, Objects, Tools, Crosses, Shapes, Buildings, Sky & Land and Seafaring.
- **Build and refine:** 66 starters, 12 shield shapes, 11 partitions, six division lines, five repeating patterns, ten fur presets and 14 geometric layer styles, eight motto ribbons, named layers, groups, undo/redo and independent exterior controls.
- **Bring your own image:** Import local PNG, JPEG or WebP artwork into the project, then place it like a charge. Save a portable project or export a transparent PNG or self-contained SVG.
- **Work locally:** No account or server upload; the single-file edition also works offline. Code and included artwork remain noncommercial.

## Make your first shield

1. Open **Templates → Detailed** to browse 20 layered shield designs such as The Twin Griffin Watch. The 20 shield compositions each use four to seven independently editable figures. **Simple** includes The Royal Lion and **Blank** includes Quartered shield. There are 66 starters, 12 shield shapes and independently layered field designs. A saved draft opens first.
2. Open **Charges**. Choose a family, then a populated subcategory, or search across all 599 charges. A charge is a figure placed on the shield. Try a ship, a saint, a mitre or a mascle. **Color** and **Vector** filters appear when both artwork types are available. The library contains 177 transparent color illustrations and 422 recolorable SVG drawings. Mirroring and recoloring are editing controls. Choose the outline in **Shield**. Under **Field**, try **Divisions** for Per fess or **Ordinaries** for a band called Fess. **Patterns** includes Chequy. Set **Lines of division** to Wavy or Embattled. Under **Furs**, choose Ermine, Vair or another two-color fill. **Remove fur** restores your field color. **Use plain** clears the partition or repeating pattern while preserving your other layers. Each **Ordinaries** tile adds an editable shape over the field. Select it on the canvas or in Layers to change its width and color, move it forward or backward among the bands, hide it or remove it. **Tinctures** pairs traditional names like Azure with everyday colors like blue.
3. Click to add a figure or drag it to its place. On a touch screen, drag the tile’s corner grip or tap to add. Move the selected figure, use the square to resize and the circle to rotate. In **Layers**, repeated symbols get distinct names. Right-click a row or its figure on the canvas, tap the pencil, or press F2 on a figure to rename it. Enter saves and Escape cancels. Names of up to 64 characters and automatic numbering stay with the layer when reordered. Select a figure to see its controls and reference note.

   Select any template part on the canvas or in **Layers**. The same controls appear above the list for existing and newly added parts. On a phone, tap **Layers** again to jump back to the list. Change a vector fill with **Color** or tint a full-color illustration or uploaded image with a swatch or the custom color picker. **Restore original colors** removes the tint without changing the source image. In a mixed group, the vector fill and image tint are separate.
4. Open **Motto** to enter a short phrase. Choose one of eight ribbon styles, try six suggested color pairs, or change the ribbon and lettering independently. Click the ribbon or its layer to see the dashed selection box. Drag the ribbon or use the arrow keys to position it. **Reset position** returns it to its original spot. Clear the text to leave off the ribbon. Use Undo to compare changes.
5. Select **Download** and choose a format. Your browser saves it to its download folder or asks where to save it. Save the project as well as the finished picture.

| Format | What you get |
| --- | --- |
| PNG | A transparent picture, 2,048 pixels on its longer side. Suitable for documents and printing. |
| SVG | A self-contained shield with vector paths and text. Color illustrations and personal images remain embedded raster images. For entirely vector graphics choose **Charges → Vector** where both artwork types are offered. |
| Project | A JSON file with colors, placement, layers, text and your imported images. Select **Open project** (the folder button) to resume on this or another computer running the same editor. |

The sun or moon in the toolbar changes the workspace appearance. This preference stays in the browser. Layer names stay in the project and are omitted from pictures. Legacy version-one projects remain supported.

**Blank and templates use the same tools.** Start with **Blank** to open Charges, or pick a template and open **Layers**. **Add charge** opens the entire catalog. Select a symbol and choose **Replace charge** to keep its size, position and rotation. Scroll to reveal the next group or use **Show more**. Clear a search, family or artwork filter with **All 599**. A new starter clears those filters. Ordinary tab changes keep your place.

**Remove from design** takes one ornament off the canvas. Removing a supporter separates the pair so its partner stays put. Choose **Restore** on the hidden layer to put it back. With **Shield only** selected, adding a part shows just that part. Select **Full arms** directly to resume the saved arrangement before adding anything. Use **Remove ribbon** to clear the motto or **Undo** to bring it back.

**On a phone**, tap a template to apply it. The matching template shows a checkmark. Swipe a card to browse, tap a symbol to add it or drag its corner handle for precise placement. Drag a figure or an outer decoration directly on the canvas to move it. Swipe on empty space to scroll the page. Tap **Layers** to edit a part. If the controls cover the list, tap **Layers** again.

**Undo and redo** work with the toolbar or Cmd/Ctrl+Z and Cmd/Ctrl+Shift+Z. Ctrl+Y also redoes a change. A selected slider keeps its arrow keys. You can undo a deletion and continue editing the restored layer. Use the controls above the canvas on any screen. Choose **50%–250%** from the percentage menu or use minus and plus. **Fit** returns to 100% and shows the entire design. When zoomed in, select the hand to pan, then select it again to edit. The diagonal arrows expand the workspace and restore the panels. These view changes leave your artwork, undo history and downloads unchanged.

One automatic draft is kept per browser origin when storage is available. When opening a different starter from a link, choose **Resume draft** to return to the saved design. If you edit the starter, the old draft is still reachable with **Undo** during the same session, within the 60-step history. Downloads let you keep multiple versions and move between browsers. Save your project before clearing browser data. No project or design is uploaded by the standalone app.

## Add your own images

Open **Uploads** and drop or choose a still PNG, JPEG or WebP. Each input may be up to 8 MB, 8,192 pixels per edge and 20 megapixels. The editor resizes it to at most 1,024 pixels on its longer edge without enlarging smaller files. Existing transparency is preserved; importing does not remove an opaque background. Processing happens in your browser.

Keep up to 12 images in a project. Project JSON is limited to 1.8 MB, with 128 KB reserved when adding images for subsequent layer and setting edits; a detailed image may need further resizing to fit. The project download includes unused imported images too. Remove an image’s layers first, then use **Remove** in Uploads to reclaim its space. Personal images are separate from the built-in catalog and are not included in the public asset pack.

## Find parts and work with groups

Under **Supporters**, choose **Templates** to find all 18 figures in order of first appearance. Each label names an example design. **Shield pairs** recreates the two animals from any of nine shield arrangements as separately movable charges. Under **Charges**, open **Animals** or **Mythical** to compare poses. Try searching for “lion sejant” or “sitting lion”.

On a phone, open **All parts** for the same libraries available in the desktop sidebar. **Crest** offers figures, feathers and horns, with two older crown styles for existing designs. **Coronet** adds a separate crown you can adjust under a crest. **Torse** is the twisted wreath below the crest. **Helm** is the helmet. **Mantling** is its draped cloth. **Compartment** is the ground beneath the **Supporters**. For the underlying terminology, see [Parts of a Coat of Arms](https://gg.ca/en/heraldry/parts-coat-arms), the [College of Arms FAQ](https://www.college-of-arms.gov.uk/resources/faqs/) and the [Heraldry Society illustrated introduction](https://www.theheraldrysociety.com/wp-content/uploads/2018/03/Heraldry-For-Beginners.pdf#page=8).

Filter **Templates** by **Full arms** to browse 20 complete designs. Start with **Valour and Rest** and open **Layers**. Select **Lion in motion** to move the walking lion, choose **Bordure** to adjust the gold rim, or change one of the two supporters. The two sides start unlinked in every full template. Select **Separate** to link the pair for matching edits. Saved projects retain their own setting. The collection includes quartered animal shields, a compass on eight sectors and the four originals Harbor Watch, Forest Pact, Citadel Oath and Angel Vigil. The filter leaves your work untouched until you choose a starter.

**Keep your shield and try different decorations.** Open **Outer sets** to see all 20 designs in the same order as **Full arms**. Each card previews your own shield and motto with that design’s outer parts. Select **Valour and Rest** to add the two lion supporters and phoenix crest without changing the shield, its layers or your ribbon. The matching card gets a checkmark. You can adjust each outer part in **Layers** or undo the whole change in one step. For a single addition, choose a style in its own library. Browsing leaves the canvas unchanged until you choose a style. **Shield only** hides the eight outer parts and keeps your settings. Select **Full arms** again to restore them.

**Supporters** has 18 figures in one gallery. Pick one, drag it to either side and use **Flip** to reverse its facing. For a second figure, choose **Mirror copy** for an independent reflection or **Add another** to pick a different design. You can edit up to two at a time. Select a figure on the canvas to replace it. If the pair is linked, choose **Unlink** first to replace just one. Matching figures get numbered layer names so you can tell them apart even after they cross the shield.

**Layers** lists the whole composition from front to back. On a small screen tap **Layers** to open the list. Try Citadel Oath and select **Barred helm** in the list or on the canvas, then choose **Great helm**. The preview and highlighted row update together. The eye hides a part and leaves its row available to bring it back. The pencil gives a part a custom name that stays with its position. Select **Linked** to edit one supporter independently, or **Separate** to match both sides to the selected one. Drag either linked supporter to move both symmetrically. Drag decorations up to the canvas edges or use the position sliders. Each part stays within the drawing area. Charges and groups can now move beyond the shield into the wider frame. The dashed outline marks the export boundary, so keep any details you want to see inside it. If a charge center would go off the canvas when you choose **Shield only**, the shield keeps its current scale and position. Use the style library to replace it. The shield has field, border and optional pattern colors. The motto has text, position, ribbon and lettering controls. Project files retain hidden parts. Image downloads contain the visible artwork only.

Open **Layers**, check two or more symbol rows and choose **Group**. Shift-click also selects symbols. Selecting a member gives you group controls for dragging, resizing, rotation, flipping, ordering, duplicating and deleting. Use the pencil on the selected group to rename it and **Ungroup** to edit members separately. A row's pencil still names that member. Shield, exterior positions and motto are edited separately. Undo and redo cover group and exterior changes.

## Build, test or export all artwork

```sh
npm test
npm run offline
npm run preview
```

The `#editor-art` binding in `package.json` uses the generated inline image module. Browser integrations can instead supply local image URLs as described in [the source guide](src/README.md). Template and charge thumbnails are rendered near the visible rows.

The offline build described [above](#download-and-run-locally) includes the artwork and license notices. For a conventional static build use `npm run build`. Run `npm run preview` to test the build on localhost. A noncommercial static host can serve the contents of `dist/` from the site root.

Run `npm run export:assets` for an `asset-pack/` directory containing a separate transparent file for each of 599 shield charges and 56 exterior ornaments (655 assets total), the license, a browsable `index.html` and `catalog.json` with names, IDs, categories, original field notes and references. The notes explain historical forms, point out modern interpretations and suggest ways to place a figure. Several related figures can share one reference. Personal meanings depend on the designer.

## Source map and embedding

- [Source](src/README.md) contains the React workspace, project validation, catalog, SVG renderer and export logic.
- [Artwork](art/README.md) contains original flat illustrations created for this project with AI assistance. The editable vectors are constructed from local SVG geometry. Each catalog entry includes a composition note and further reading.
- [Scripts](scripts/README.md) build the local art module, portable editor and asset pack. [Tests](tests/README.md) cover every charge and project boundaries.
- `index.html` and `main.tsx` mount the demo. `package.json` describes commands and dependencies, `package-lock.json` fixes the dependency tree and `tsconfig.json` configures TypeScript. This document covers those comment-free JSON files. Generated files are excluded by `.gitignore`.

For noncommercial integrations, build first, then include `src/` with the generated `art-data.ts`, the license and the dependencies listed in `package.json`. Render the default export of `Editor.tsx`. Starting values are `initialPreset`, `initialSymbol`, `initialPalette` and `initialMotto`. Supply `sourceUrl` for a repository link or set `VITE_EDITOR_REPOSITORY_URL` before building the demo. An optional `onStyleWithAI` handler receives a PNG only on explicit request. The standalone demo has no connected generation service.

## Terms

The [Coat of Arms Editor Noncommercial License 1.0](LICENSE) covers the code and supplied artwork. You may study, modify, self-host and redistribute the project for noncommercial purposes subject to its terms. Retain the license and copyright notice and mark changes when redistributing. Selling included art, running a paid or ad-supported service, or using included designs for commercial work requires separate written permission. Third-party dependencies retain their own licenses.

## 中文使用说明

- **本地离线使用**　按[上方步骤](#download-and-run-locally)下载源码并生成单文件版，用浏览器打开 `dist/coat-of-arms-editor-offline.html`，可以断网制作和保存。只有参考资料和网站链接需要联网。
- **下载源码**　在 GitHub 仓库点 **Code → Download ZIP** 并解压，或运行 `git clone https://github.com/ooScript/coat-of-arms-maker.git` 后用 `cd coat-of-arms-maker` 进入目录。安装 Node.js 22.12 或更新的受支持 LTS 版本，在含有 `package.json` 的目录依次运行 `npm ci` 和 `npm run offline`。首次安装依赖需要联网。开发时可运行 `npm run dev`，打开终端输出的本地网址。
- **两种起点共用同一套工具**　点 **Blank** 可直接浏览图案。选择模板后，点 **Layers → Add charge** 也能打开完整素材库。选中单个图案后点 **Replace charge** 可保留位置、大小和角度。点 **All 599** 可清除筛选。点 **Remove from design** 可单独移除一侧装饰，原来的图层可用 **Restore** 恢复。
- **制作徽章**　打开 **Templates → Detailed** 选择 20 套多图层模板，也可以用简约模板或空白盾开始。在 **Charges** 里按 Animals、People、Faith 等大类及子分类浏览，或搜索全部 599 个图案，点击添加或拖进盾面。手机上可轻点素材，或拖动角落的手柄。选中图层后拖方块缩放、拖圆点旋转。在 **Shield** 选盾形，在 **Field** 选分割、几何图记或重复纹样，点 **Tinctures** 选颜色。工具栏的月亮或太阳切换浅色、深色工作区，导出仍然透明。
- **分割和图层**　在 Field 选 Divisions，再到 Lines of division 切换分割线。Furs 给底色添加毛皮纹样。Ordinaries 每次添加一层，可在图层中调整颜色、宽度、前后顺序和可见性。旧工程里的横带等会自动转为独立图层。
- **动物姿势**　在 Charges 的 Animals 或 Mythical 选择动物姿态。Supporters 下的 Templates 可找出完整模板使用的 18 种扶盾者，并看到相应的模板名称。Shield pairs 可以插入一对盾面动物，左右各自可编辑。
- **个人图片**　在 **Uploads** 选择或拖入 PNG、JPEG、WebP 静态图片。每个原文件最多 8 MB、单边 8192 像素且不超过 2000 万像素，导入后长边最多 1024 像素。每个工程最多 12 张，工程总大小上限 1.8 MB，导入时为后续编辑预留 128 KB。图片只在浏览器处理，工程下载会包含未使用的图片；先删掉相关图层，才能从 Uploads 移除图片。
- **撤销与重做**　用 Cmd/Ctrl+Z 撤销，Cmd/Ctrl+Shift+Z 重做。误删图层后撤销即可继续编辑。打开模板链接后可点 **Resume draft** 恢复原稿。开始编辑新模板后，原稿会留在当前会话的 60 步撤销记录中。刷新前请下载需要保留的工程。
- **手机操作**　轻点模板即可应用，当前匹配的模板会显示勾选标记。上下滑动卡片浏览素材，轻点图案添加，或按住图案右上角的手柄拖入盾牌。
- **浏览与缩放**　从图层返回素材库可接着上次的位置浏览。手机和电脑都可以点画布上方的百分比选择 50% 至 250%，也可以用加减按钮。放大后点手形平移，再点一次继续编辑。点 **Fit** 看全图，点斜箭头展开或收起工作区。缩放不会改变导出尺寸。完整纹章中的图案可以拖出盾牌，虚线框标出导出边界。
- **图层命名**　相同图案会自动区分名称。右键点击画布中的图案或 **Layers** 中的图层，或点击铅笔图标。按 Enter 保存，Esc 取消。名称可随 JSON 工程保留。
- **彩带**　在 **Motto** 输入格言，选 8 款样式之一。可使用 6 组配色或单独调整底色和文字颜色。点画布上的彩带或对应图层，出现虚线选框后可以直接拖动，也能用方向键微调。点 **Reset position** 恢复默认位置。清空文字即可隐藏整条彩带。
- **完整纹章**　打开 Templates → Full arms，浏览 20 套完整纹章。第一套 Valour and Rest 保留行走与伏卧的双狮、貂皮、波浪分割和金边。点击 Layers 可以分别编辑两只狮子、几何图层、外饰和格言。模板左右扶盾者默认独立，需要同步编辑时可开启联动。点 **All parts** 找到 Crest（盔饰）、Coronet（独立冠饰）、Torse（绞环）、Helm（头盔）、Mantling（披幔）、Supporters（扶盾者）和 Compartment（基座），也可用英文搜索素材。打开 **Outer sets**，可用自己的盾牌预览与 Full arms 同名的 20 套外饰。选择一套只替换盾外装饰，盾形、分割、图案、上传图片、格言和缎带均保留。套用后可分别调整，或一次撤销整套更换。Shield only 暂时隐藏外饰，再切回来会保留修改。
- **护盾者**　在 **Supporters** 的同一图库中选取 18 种造型之一，拖到任意一侧，点 **Flip** 改变朝向。第二个护盾者可以用 **Mirror copy** 镜像复制后单独编辑，也可以点 **Add another** 选另一种。成对联动时先点 **Unlink** 即可单独替换。同款图层自动编号。
- **编辑部件**　从画布或 Layers 点选模板中的任意部件，图层列表上方会显示对应的编辑区。手机上再点一次 Layers 可跳回列表。头盔和护盾者等外饰可以调主色、辅色、大小和位置。盾面可改底色和边框，彩带可改格言、底色和字色。彩色插画与个人图片可用色板或自选色调色，点击 Restore original colors 恢复原色。眼睛可隐藏和恢复，铅笔可改名。点 Linked 解除左右联动。手机上点 Layers 打开图层列表。
- **分组**　在 Layers 勾选多个盾内图案，点 Group 后可以一起移动、旋转、缩放、复制或更名。点 Ungroup 后恢复独立编辑。
- **保存和继续编辑**　点 **Download → PNG** 保存透明图片，选 **SVG** 保留矢量路径。彩色插画在 SVG 中仍是嵌入的位图。还要点 **Download → Project** 保存可编辑的 JSON 工程，下次点文件夹图标 **Open project** 打开。文件通常保存在浏览器的下载目录。
- **打包**　运行 `npm run offline` 生成可直接打开的 `dist/coat-of-arms-editor-offline.html`。运行 `npm run export:assets` 导出 599 个盾面图案（177 个彩色插画、422 个可调色矢量）和 56 个盾外装饰，共 655 个素材、说明、来源索引和许可。解压后双击 `asset-pack/index.html`，按分类浏览，点击缩略图打开对应的透明图片。
- **授权**　源码和随附素材仅允许非商业用途。允许按照许可条款学习、修改、分享和自行部署。将附带素材用于商业成品、收费服务或广告变现，需要另行取得书面许可。详见 [LICENSE](LICENSE)。
