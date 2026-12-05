#three.js-demo

https://maangie.github.io/three.js-demo/

## three の版

three は `index.html` の importmap で CDN（jsdelivr）から読み込んでいます。ビルドはしません。

毎月 1 日に GitHub Actions（`.github/workflows/update-three.yml`）が npm の three の最新版を調べ、
`index.html` の版より新しければ書き換えて PR を出します。前の版の PR が残っていれば、そちらは閉じます。
three はマイナー版でも互換性のない変更が入ることがあるので、マージする前にデモが動くことを確かめてください。

手で上げるときは `node scripts/update-three.mjs [版]` を実行します（版を省くと npm の最新版）。
