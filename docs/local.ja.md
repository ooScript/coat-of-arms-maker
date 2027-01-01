[English](local.md) · [简体中文](local.zh-CN.md) · [Español](local.es.md) · [Français](local.fr.md) · [Deutsch](local.de.md) · [日本語](local.ja.md)

# 自分のパソコンで使う

## 完成済みのオフライン版を開く

1. [オフライン版（HTML）をダウンロード](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-editor-offline.html)します。
2. ファイルを保存し、新しいバージョンのブラウザーで開きます。リンク先にコードが表示される場合は、拡張子を `.html` にして保存してください。
3. **Templates** からテンプレートを選ぶか、**Blank** から始めます。操作画面は英語です。**Charges** で図柄を追加し、**Layers** でレイヤーを調整し、**Motto** で標語を入力できます。
4. 完成した画像と再編集用のプロジェクトを、下の方法で保存します。

この版ではNode.jsもインストール作業も不要です。HTMLファイルを別のパソコンにコピーして、ネット接続なしで使えます。ウェブサイトや参考資料のリンクを開くときだけ接続が必要です。単体版はブラウザー内で処理し、作品をサーバーへ送信しません。

## 保存と再編集

| 操作 | 保存される内容 |
| --- | --- |
| **Download → PNG** | 長辺2048ピクセルの背景が透明な画像。 |
| **Download → SVG** | パスと文字を含む単独で表示可能な画像。カラーイラストや取り込んだ画像はラスター画像として埋め込まれます。 |
| **Download → Project** | レイヤー・色・文字・取り込んだ画像を含むJSONファイル。 |
| **Open project** | 保存したプロジェクトを開いて編集を再開します。 |

保存先はブラウザーのダウンロードフォルダー、または保存時に選んだ場所です。複数の案を残す場合は、それぞれプロジェクトとして保存してください。

## ソースコードから作成する

npmを含む **Node.js 22.12、またはそれ以降のサポート対象LTS版**をインストールします。依存パッケージを初めて取得するときはネット接続が必要です。

リポジトリのページで **Code → Download ZIP** を選び、展開します。`package.json` のあるフォルダーでターミナルを開き、`npm ci`、`npm run offline` の順に実行してください。

Gitを使う場合：

```sh
git clone https://github.com/ooScript/coat-of-arms-maker.git
cd coat-of-arms-maker
npm ci
npm run offline
```

生成された `dist/coat-of-arms-editor-offline.html` をブラウザーで開きます。この1ファイルに素材とライセンス表示が含まれています。

開発時は `npm run dev` を実行し、ターミナルに表示されるローカルのURLを開きます。終了するにはCtrl+Cを押します。素材655点を個別に書き出すには `npm run export:assets` を実行し、`asset-pack/index.html` を開いてください。詳しくは[素材の使い方](assets.ja.md)を参照してください。

コードと付属素材は [LICENSE](../LICENSE) に基づく非商用利用に限られます。共有時にはライセンスと各種表示を残してください。商用利用には別途書面による許可が必要です。

[トップに戻る](../README.ja.md)
