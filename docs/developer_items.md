# アイテム一覧 開発者向け仕様書

<!-- 下書き：自分の言葉に直し，【要確認】の箇所を確かめてから，この行と印を消すこと -->

## 概要

LoLの試合中に買うアイテムの種類・性能・価格を一覧表で管理するWebアプリケーションである．
データの一覧表示，詳細表示，追加，編集，削除，比較ができる．

この文書は，本アプリケーションを修正または拡張する開発者に向けたものである．
インストールと起動の方法は[管理者向け仕様書](admin.md)，操作の方法は[利用者向け仕様書](user.md)に示す．

### ファイル構成

本アプリケーションは，同じサイトにあるほかの2つの一覧とプログラムを共有している．

ファイル | 役割
-|-
`app.js` | サーバ．画面のHTMLを返す処理と，REST API
`data.js` | 最初に登録しておくデータと，項目ごとの型
`my-website/index.html` | すべての画面で共通のHTML
`my-website/script.js` | URLに合わせて画面を作り，REST APIを呼び出す処理

### 処理の流れ

サーバは，どの画面のURLでも同じ`index.html`を返す．
ブラウザで動く`script.js`がURLを見て，必要なデータをREST APIから取得し，画面を作る．

```mermaid
sequenceDiagram
    participant B as ブラウザ
    participant S as サーバ
    B->>S: GET /items/1
    S-->>B: index.html
    B->>S: GET /public/script.js
    S-->>B: script.js
    B->>S: GET /api/items/1
    S-->>B: 1件のデータ（JSON）
    Note over B: 詳細画面を作って表示
```
