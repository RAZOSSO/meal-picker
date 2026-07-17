---
name: supabase-chat
description: このプロジェクトのSupabaseチャットスキーマ（profiles / chat_rooms / room_members / messages）・RLS・マイグレーション・型定義を扱うスキル
allowed-tools: Write, Read, Glob
---

# Supabase Chat

$ARGUMENTS が渡された場合は、それを今回の作業内容として優先する。

## 読むべきファイル

1. `supabase/SCHEMA.md`
2. `supabase/migrations/20260715000000_init_chat_schema.sql`
3. `src/types/database.ts`

## 指示

- スキーマ変更は新マイグレーションで行う（初期SQLの直接書き換えはしない）
- RLSは崩さない: `room_members` に自分がいるルームのデータだけ見える・書ける
- `profiles.id` は `auth.users(id)` と1対1、`username` は unique
- `messages.content` は空文字禁止
- `room_members.role` は `owner` か `member` のみ
- 変更後は `SCHEMA.md` と `src/types/database.ts` も必要なら同期する
- 破壊的変更がある場合は、実行前に確認する

## 手順

1. 上記ファイルを読んで現状を把握する
2. $ARGUMENTS の要求を満たす変更案を出す
3. 必要ならマイグレーション / SCHEMA / 型を更新する
4. 適用は `supabase db push` または Supabase MCP の `apply_migration`（トークン未設定ならその旨を伝える）
