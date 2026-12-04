# AGENTS.md

## 基本ルール

- ユーザーとのやりとり、コミットメッセージ、コメント、エラーメッセージは日本語で書く
- コミットメッセージは prefix 込みの 1 行
- 実装後は `pnpm run codecheck` を通す。`.oxlintrc.json` や `tsconfig.json` を変えて回避しない
- 関数はアロー関数で定義する
- ボタンやリンクのラベルは「保存する」のように動詞で言い切る

## アーキテクチャ

Cloudflare Workers 上の TanStack Start。UI は GingaUI（`@ginga-ui/core`）、スタイルは CSS Modules。データはすべて api.newt239.dev が持ち、このアプリは DB を持たない。

- API は `src/server/` の server function から `callApi` で呼ぶ。ブラウザから直接 API を叩かない
- `callApi` はリクエストの Cookie を API に転送し、API の `Set-Cookie` をそのまま返す。書き込みには API が要求する `X-Admin-Request: 1` を付ける
- 本番はサービスバインディング `API` 経由で呼ぶ（同一ゾーンの Worker 同士は fetch で到達できない）。開発時は `API_ORIGIN` へ fetch する
- 認証は api.newt239.dev の GitHub OAuth。セッション Cookie は `Domain=newt239.dev` で発行されるため admin にも届く。未ログインは `__root.tsx` の `beforeLoad` で `/login` へ送る
- コンポーネントは `src/components/<PascalCase>/index.tsx` と `<Name>.module.css` に置く
- 色や角丸は GingaUI の CSS 変数（`--color-*` / `--radius-*`）を使う
