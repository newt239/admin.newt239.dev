# admin.newt239.dev

newt239.dev の作品・タイムライン・画像を api.newt239.dev 経由で管理する Web アプリ。

## 開発

```bash
pnpm install
cp .dev.vars.example .dev.vars
pnpm dev
```

api.newt239.dev を `http://localhost:8787` で起動しておく。ログインは api.newt239.dev の GitHub OAuth を使う。

## デプロイ

```bash
pnpm run deploy
```
