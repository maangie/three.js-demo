# three.js-demo

[three.js](https://threejs.org/) の小さなデモです。ビルドなしで、`index.html` だけで動きます。

公開ページ: https://maangie.github.io/three.js-demo/

## 内容

- 回転する緑の立方体
- 回転する赤い 3D 文字「DEMO」
- 灰色の地面と、そこに落ちる影
- 黄色い球の太陽と、空色の背景

マウスで視点を動かせます。

| 操作 | 動き |
|---|---|
| 左ドラッグ | 回転 |
| ホイール | 拡大・縮小 |
| 右ドラッグ | 平行移動 |

## 手元で動かす

ローカルサーバーを立てて、ブラウザで開きます。

```sh
uv run -m http.server 8000
```

http://localhost:8000/ を開いてください。three とフォントはネットから読み込むので、インターネットへの接続が必要です。

## ファイル

| ファイル | 役割 |
|---|---|
| `index.html` | デモ本体 |
| `scripts/update-three.mjs` | `index.html` が読み込む three の版を書き換えるスクリプト |
| `.github/workflows/update-three.yml` | three の新しい版が出たら PR を出すワークフロー |
| `.github/dependabot.yml` | ワークフローで使う GitHub Actions の版を Dependabot で更新する設定 |

## three の版

three は `index.html` の importmap で CDN（jsdelivr）から読み込んでいます。`package.json` はありません。

### 自動更新

毎月 1 日に GitHub Actions（`.github/workflows/update-three.yml`）が npm の three の最新版を調べます。
`index.html` の版より新しければ、URL を書き換えて PR を出します。前の版の PR が残っていれば、そちらは閉じます。
Actions タブの「three の更新」から、手で動かすこともできます。

three はマイナー版でも互換性のない変更が入ることがあります。
マージする前に、手元でデモが動くことを確かめてください。

### 手で上げる

```sh
node scripts/update-three.mjs          # npm の最新版にする
node scripts/update-three.mjs 0.187.0  # 版を指定する
```
