# つくったゲーム

自作ブラウザゲームの一覧サイト。

## ゲームを追加する

1. `games/ゲーム名/` に、Web向けに書き出したファイル一式（`index.html` を含む）を入れる
2. `images/` にサムネイルを入れる
3. `games.json` に1件分を書き足す

UnityのWebビルドは、Player Settings の Publishing Settings で
Decompression Fallback を有効にして書き出す（GitHub Pages で動かすため）。

## 泥団子ピカピカ職人を更新する

Unityプロジェクトの `Builds/site` の中身を `games/dorodango/` に上書きする。
フォルダ名（URL）を変えると、遊んだ人のセーブデータが引き継がれないので変えない。
