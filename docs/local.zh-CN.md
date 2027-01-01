[首页](../README.zh-CN.md) · [English](local.md) · [素材库](assets.zh-CN.md)

# 在本机运行编辑器

编辑器界面为英文，作品在浏览器中处理。

## 直接使用离线版

1. [下载离线 HTML 文件](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-editor-offline.html)，保存到本机。
2. 用现代浏览器打开 `coat-of-arms-editor-offline.html`。
3. 选择模板、调整图层，在 **Download** 中选择 **PNG** 或 **SVG** 保存图片，再选择 **Project** 保存可编辑 JSON 工程。下次用 **Open project** 继续编辑。

此版本无需安装 Node.js。可将单个 HTML 文件复制到另一台电脑，断网编辑。网站与延伸阅读链接需要联网。清理浏览器数据前请先保存工程。

## 从源码构建

安装 Node.js 22.12 或更新的受支持 LTS 版本，并使用随附的 npm。首次安装依赖需要联网。

1. 在仓库页面选择 **Code → Download ZIP** 并解压，或通过 Git 下载：

   ```sh
   git clone https://github.com/ooScript/coat-of-arms-maker.git
   cd coat-of-arms-maker
   ```

2. 在含有 `package.json` 的目录安装依赖并构建：

   ```sh
   npm ci
   npm run offline
   ```

3. 用浏览器打开 `dist/coat-of-arms-editor-offline.html`。这个单文件已包含素材和许可声明。

## 启动本地开发服务

执行 `npm ci` 后运行 `npm run dev`，打开 Vite 输出的网址，通常为 [http://127.0.0.1:5173](http://127.0.0.1:5173)。按 Ctrl+C 停止服务。

`npm run build` 在 `dist/` 生成常规静态网站；`npm run preview` 启动本地预览；`npm test` 运行测试。非商业静态站点可从网站根目录提供 `dist/` 的内容。

## 导出独立素材

运行 `npm run export:assets`，打开生成的 `asset-pack/index.html` 浏览全部 655 个素材。[素材包 ZIP](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip) 使用相同目录结构，下载后先解压，再打开 `asset-pack/index.html`。

## 继续创作

[完整指南](guide.zh-CN.md)包含图层、图片导入、模板、手机操作、导出与集成说明。代码及随附素材仅允许[非商业用途](../LICENSE)，商业使用需另行取得书面许可。
