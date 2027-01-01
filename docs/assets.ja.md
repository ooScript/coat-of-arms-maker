[English](assets.md) · [简体中文](assets.zh-CN.md) · [Español](assets.es.md) · [Français](assets.fr.md) · [Deutsch](assets.de.md) · [日本語](assets.ja.md)

# 素材をダウンロードして探す

**[GitHubで全655点を見る](../assets/)** · **[カテゴリー別素材集をダウンロード（ZIP）](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets-by-category.zip)**

[カテゴリー別フォルダー](../assets/)から、たとえば[動物 → 獣類](../assets/animals/beasts/)や[サポーター → 神話の生き物](../assets/supporters/mythical/)を開けます。画像ファイルを選び、GitHubの **Download raw file** ボタンで元画像を1点ずつダウンロードできます。

カテゴリー別ZIPにも `asset-pack/index.html` の閲覧ページが含まれます。画像は種類・サブカテゴリー別のフォルダーに入り、`catalog.json` の `file` フィールドはその分類パスを示します。リンクが切れないようフォルダー全体を保管してください。

[従来のフラット構成のZIP](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip)も引き続きダウンロードできます。

1. ZIPファイルをダウンロードして展開します。
2. `asset-pack/index.html` をブラウザーで開きます。
3. カテゴリーを選び、サムネイルをクリックすると背景が透明な画像が開きます。カタログ内のリンクが切れないよう、フォルダー全体を保管してください。

盾に配置する図柄599点（カラーイラスト177点・色を変更できるベクター図形422点）と外飾り56点、**合計655点の素材**を収録しています。`catalog.json`、図柄の形や構図についての解説、参考資料、ライセンスも付属します。色違いや左右反転は別の素材として数えていません。

## 配置と書き出し

エディターの **Charges** で図柄を追加し、**All parts** で外飾りを探せます。操作画面は英語です。色・位置・大きさを調整したら、**Download → PNG** または **SVG** で保存します。カラーイラストはSVG内でもラスター画像として埋め込まれます。**Download → Project** で編集可能なJSONファイルを保存し、**Open project** で再編集できます。

[ローカル利用の手順](local.ja.md)に沿って `npm ci` で依存パッケージをインストールしてください。`npm run export:assets` は従来のフラット構成の素材集を `asset-pack/` に出力します。`npm run export:gallery` はGitHubで閲覧できる分類フォルダーを `assets/` に、カテゴリー別素材集を `asset-pack/by-category/` に出力します。カテゴリー別ZIPの展開後は `asset-pack/index.html` を開きます。自分で取り込んだ画像は公開素材集には含まれません。

## ライセンス

コードと付属素材は [LICENSE](../LICENSE) に基づき、非商用で利用できます。再配布する際はライセンスと著作権表示を残し、変更点を明記してください。素材の販売、商用制作への使用、有料サービスや広告収益のあるサービスでの利用には、別途書面による許可が必要です。

[トップに戻る](../README.ja.md)
