# Cloudflare_ML_API
（Cloudflare Pages / CSV アップロード UI + Proxy）

このリポジトリは、Cloudflare Pages 上で動作する **CSV アップロード UI + API プロキシ** を提供します。

ブラウザから CSV ファイルをアップロードし、  
Cloudflare Pages Functions を経由して **Google Cloud Run 上の ML 推論 API** に CSV をそのまま転送し、  
返却された CSV（推論結果）を **ブラウザにダウンロードさせる** 役割を持ちます。

---

## 役割（このリポジトリの責務）

- CSV アップロード用のユーザー UI を提供
- CSV ファイルを Pages Functions(functions/api/predict.js) に送信
- Pages Functions が Cloud Run へ `multipart/form-data` のまま転送
- Cloud Run から返却された CSV をブラウザに返却
- Cloud Run の URL / API_TOKEN を **Cloudflare の Variables and Secrets** で管理

---

## 全体構成

[Browser]  
↓ CSV upload  
[Cloudflare Pages (UI)]  
↓ POST /api/predict (Pages Functions)  
[Cloudflare Pages Functions]  
↓ CSV + Bearer Token  
[Google Cloud Run (ML API)]  
↓ 推論結果 CSV  
[Browser Download]

---

## 技術スタック

- Cloudflare Pages
- Cloudflare Pages Functions
- Vanilla JavaScript（フレームワーク不使用）
- HTML / CSS

---

## ディレクトリ構成（概要）
```
※ Pages の Build output は `public` を前提

/
├─ public/
│  ├─ index.html         # CSV アップロード画面（JS もこの中に直書き）
│  └─ style.css          # 画面スタイル
├─ functions/
│  ├─ api.js             # Pages Functions（GET /api：Cloud Run /health への疎通確認）
│  └─ api/
│     └─ predict.js      # Pages Functions（POST /api/predict：CSV を Cloud Run へ転送）
├─ wrangler.toml         # （任意）ローカル開発設定
├─ package.json          # （最小）Node プロジェクト定義
└─ README.md
```
---

## セットアップ方法

### 1. Cloudflare Pages にデプロイ

- 本リポジトリを Cloudflare Pages に接続
- Build output を `public` に設定
- デプロイ後、Pages の URL にアクセスして画面が表示されれば OK

---

### 2. 環境変数の設定（必須）

Cloudflare Pages → Settings → Variables and Secrets に以下を設定：

| Name | 内容 |
|----|----|
| API_TOKEN | Cloud Run 側と共通の Bearer Token |
| CLOUD_RUN_URL | Google Cloud Run の ML API の URL |

設定後は **必ず再デプロイ** してください。

---

## 注意事項

- Cloud Run は公開アクセス許可を前提（入口は Cloudflare 側で制御）
- レート制限は Cloudflare 側で設定することを推奨
- 本リポジトリには秘密情報を含めない設計

---

## 補足

- Pages Functions は **単なる中継（Proxy）** に徹する
- ML ロジック・モデル管理は Cloud Run 側に集約
