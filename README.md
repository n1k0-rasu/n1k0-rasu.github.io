# つくったゲーム

自作ブラウザゲームの一覧サイト。

## ゲームを追加する

1. `games/ゲーム名/` に、Web向けに書き出したファイル一式（`index.html` を含む）を入れる
2. `images/` に横長のサムネイル（推奨16:9）を入れる
3. `games.json` の既存の項目を参考に1件追加する。配列の順に一覧に並ぶ。紹介文には遊んでみたくなる短い一言を入れる。
4. ゲームの `index.html` に、一覧へ戻るボタン（`<a href="../../">← ゲーム一覧</a>`）を置く。書き出しのたびに消えないよう、Unityの `Assets/WebGLTemplates` のひな形にも入れる

`index.html` を直接開くと、ブラウザの制限で一覧が表示されない。手元で確認するときはローカルサーバーを使う。

UnityのWebビルドは、Player Settings の Publishing Settings で
Decompression Fallback を有効にして書き出す（GitHub Pages で動かすため）。

## 泥団子ピカピカ職人を更新する

Unityプロジェクトの `Builds/site` の中身を `games/dorodango/` に上書きする。
フォルダ名（URL）を変えると、遊んだ人のセーブデータが引き継がれないので変えない。

## デザインを変えたとき

`style.css` か `main.js` を変えたら、`index.html` の `?v=2` の数字を両方とも1つ増やす。
増やさないと、前に開いた人のブラウザに古いファイルが残り、しばらく表示が崩れることがある。
