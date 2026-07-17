---
name: new-migration
description: データベースの構造を変更するためのファイル（マイグレーション）を自動生成するスキル。/new-migration のあとに変更内容や短いスラッグを渡すと使う。
allowed-tools: Write, Read, Glob
---

# New Migration

$ARGUMENTS の内容に基づき、Supabase マイグレーション SQL を自動生成する。

## 引数

- `$ARGUMENTS` = 変更内容の説明、または短いスラッグ（例: `add_message_read_at` / `messagesに既読カラムを追加`）
- 空の場合は変更内容を聞いて終了する

## 手順

1. 次を Read / Glob で確認する
   - `supabase/SCHEMA.md`
   - `supabase/migrations/*.sql`
   - `src/types/database.ts`
2. 既存テーブル・RLS・制約と矛盾しない SQL を作る
3. ファイル名を決めて Write する
4. 必要なら `SCHEMA.md` と `src/types/database.ts` も同期更新する
5. 作成したパスを報告する（適用はユーザー確認後）

## ファイル名

`supabase/migrations/YYYYMMDDHHMMSS_<slug>.sql`

- タイムスタンプは現在時刻（UTC 相当の `YYYYMMDDHHMMSS`）
- `<slug>` は snake_case（英数字と `_` のみ）
- `$ARGUMENTS` が日本語なら内容から短い英スラッグに変換する

## 固定フォーマット

```sql
-- ==========================================================
-- <変更の一行説明>
-- ==========================================================

-- 変更内容の SQL
-- 例: alter table / create table / create index / create policy

```

## ルール

- 初期マイグレーション（`20260715000000_init_chat_schema.sql`）は直接書き換えない
- RLS方針を崩さない: `room_members` に自分がいるルームのデータだけ見える・書ける
- 新テーブルには必ず RLS を有効化し、必要な policy を書く
- `drop` / 破壊的変更は、先にリスクを説明して確認を取る
- トークンや本番適用（`db push` / MCP `apply_migration`）はこのスキルでは自動実行しない
- `$ARGUMENTS` の意図が曖昧なら、書く前に確認する
