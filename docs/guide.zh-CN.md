[首页](../README.zh-CN.md) · [English](guide.md) · [本地使用](local.zh-CN.md) · [素材库](assets.zh-CN.md)

# 编辑与开发指南

编辑器界面为英文，以下说明保留对应按钮名称。


- **本地离线使用**　按[本地使用步骤](local.zh-CN.md)下载源码并生成单文件版，用浏览器打开 `dist/coat-of-arms-editor-offline.html`，可以断网制作和保存。只有参考资料和网站链接需要联网。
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
- **授权**　源码和随附素材仅允许非商业用途。允许按照许可条款学习、修改、分享和自行部署。将附带素材用于商业成品、收费服务或广告变现，需要另行取得书面许可。详见 [LICENSE](../LICENSE)。

## 开发与嵌入

运行 `npm test` 检查素材和工程边界，`npm run build` 生成静态站点，`npm run preview` 在本机预览。非商业静态站点可从网站根目录提供 `dist/` 的内容。

`package.json` 的 `#editor-art` 使用构建生成的内嵌图片模块。浏览器集成也可按[源码说明](../src/README.md)提供本地图片 URL。素材缩略图在接近可见区域时渲染。

非商业集成时先构建，再引入 `src/`（含生成的 `art-data.ts`）、许可及 `package.json` 中的依赖，渲染 `Editor.tsx` 的默认导出。初始值参数为 `initialPreset`、`initialSymbol`、`initialPalette`、`initialMotto`。通过 `sourceUrl` 或构建前的 `VITE_EDITOR_REPOSITORY_URL` 设置仓库链接。可选的 `onStyleWithAI` 回调仅在明确操作后接收 PNG；独立演示版未连接生成服务。

## 工程结构

[源码](../src/README.md)包括 React 工作区、工程校验、素材目录、SVG 渲染与导出；[美术](../art/README.md)存放 AI 辅助创作的原创彩色插画，可调色矢量由 SVG 几何构成；[脚本](../scripts/README.md)生成图片模块、离线版与素材包；[测试](../tests/README.md)检查素材和工程边界。[文档](README.md)管理各语言使用说明与成品预览。

`index.html` 与 `main.tsx` 挂载演示界面。`package.json` 定义命令和依赖，`package-lock.json` 固定依赖树，`tsconfig.json` 配置 TypeScript；这些不支持注释的 JSON 文件由本文说明。生成文件由 `.gitignore` 排除。

## 导出与数据边界

PNG 长边为 2048 像素并保留透明背景。SVG 包含矢量路径和文字，彩色插画及个人图片仍以内嵌位图保存。工程 JSON 保留图层、外饰位置、格言、隐藏部件和上传图片，兼容第一版工程。图层名称不写入图片。

每个浏览器来源在存储可用时保留一个自动草稿。下载工程可保存多个版本、迁移浏览器；清理浏览器数据前请先保存工程。上传图片每个最多 2000 万像素，工程限 1.8 MB，加入图片时为后续编辑预留 128 KB。独立版不会上传工程或作品。
