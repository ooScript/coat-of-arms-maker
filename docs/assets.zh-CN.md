[首页](../README.zh-CN.md) · [English](assets.md) · [本地使用](local.zh-CN.md)

# 素材库

**[在 GitHub 浏览全部 655 个素材](../assets/)** · **[下载分类素材包（ZIP）](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets-by-category.zip)**

打开[分类目录](../assets/)，例如[动物 → 兽类](../assets/animals/beasts/)或[护盾者 → 神话生物](../assets/supporters/mythical/)。点击图片文件，再用 GitHub 的 **Download raw file** 按钮下载单个原图。

分类 ZIP 保留 `asset-pack/index.html` 浏览页，图片按类别和子类分文件夹存放；`catalog.json` 的 `file` 字段指向相应分类路径。请保留完整目录，以免浏览页链接失效。

[旧版平铺 ZIP](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip)仍可下载。

1. 下载并解压 ZIP。
2. 用浏览器打开 `asset-pack/index.html`。
3. 按分类浏览，点击缩略图打开对应的透明图片，再保存到本机用于非商业创作。

素材包包含 **655 个独立素材**：599 个盾面图案（177 个彩色插画、422 个可调色矢量）和 56 个盾外装饰。另附许可文件和 `catalog.json`，记录名称、稳定 ID、分类、构图说明与延伸阅读链接。个人上传的图片不包含在素材包中。

![用素材库组合的纹章作品](../art/compositions-preview.webp)

彩色插画由 AI 辅助原创，矢量图案由 SVG 几何构成。不同动物姿态有各自的轮廓；改色和镜像不计为新素材。阅读链接介绍历史形态与现代演绎，图案的具体含义可随构图变化。

## 在编辑器中使用

在 **Charges** 选择盾面图案，在各盾外素材库选择护盾者、头盔、盔饰等。支持两种类型时可用 **Color**、**Vector** 筛选。点击添加后移动、缩放、调色或镜像。用 **Project** 保存可编辑图层，用 **PNG** 或 **SVG** 导出成品。详细操作见[编辑指南](guide.zh-CN.md)。

## 从源码导出

完成[本地安装](local.zh-CN.md)后，运行 `npm run export:assets`，在 `asset-pack/` 生成原有的平铺素材包。运行 `npm run export:gallery`，则生成可在 GitHub 直接浏览的 `assets/` 分类目录，以及 `asset-pack/by-category/` 分类包。分类 ZIP 解压后仍从 `asset-pack/index.html` 打开。

## 许可

代码与随附素材适用 [Coat of Arms Editor Noncommercial License 1.0](../LICENSE)。可按条款用于非商业学习、修改、分享和自行部署。再分发时保留许可与版权声明，并注明修改。商业成品、收费服务、广告服务和素材销售需另行取得书面许可。第三方依赖保留各自许可。
