# チャットアプリ DBスキーマ

対応するマイグレーション: [`migrations/20260715000000_init_chat_schema.sql`](./migrations/20260715000000_init_chat_schema.sql)

## ER図

```mermaid
erDiagram
    profiles ||--o{ room_members : "参加する"
    profiles ||--o{ messages : "送信する"
    profiles ||--o{ chat_rooms : "作成する"
    chat_rooms ||--o{ room_members : "含む"
    chat_rooms ||--o{ messages : "含む"

    profiles {
        uuid id PK "auth.usersを参照"
        text username
        text avatar_url
        timestamptz created_at
    }

    chat_rooms {
        uuid id PK
        text name "グループ名(1対1はnull可)"
        boolean is_group
        uuid created_by FK
        timestamptz created_at
    }

    room_members {
        uuid room_id PK_FK
        uuid user_id PK_FK
        text role "owner or member"
        timestamptz joined_at
    }

    messages {
        uuid id PK
        uuid room_id FK
        uuid sender_id FK
        text content
        timestamptz created_at
    }
```

## テーブル解説

### profiles

`auth.users` を1対1で拡張するテーブル。Supabase AuthのユーザーIDをそのまま主キーにし、アプリ側で使うusername・avatar_urlを持つ。

### chat_rooms

チャットルーム本体。`is_group` で1対1DMとグループチャットを区別する。名前(`name`)はグループのみ必須というイメージで、1対1なら相手のプロフィールから動的に表示する想定。

### room_members

`chat_rooms` と `profiles` の多対多を表す中間テーブル。1ルームに複数ユーザーが所属できる（1対1なら2人）。`role` で将来的な管理者権限（グループの追放・招待など）に対応できる。

### messages

メッセージ本体。`room_id` と `created_at` に複合インデックスを張っており、「このルームのメッセージを時系列で取得する」というチャットアプリの最頻出クエリを高速化している。

## アクセス制御（RLS）の考え方

すべてのテーブルでRow Level Securityを有効化し、「自分が `room_members` に属しているルームのデータしか見えない・書けない」という参加者ベースの制御にしている。

- `profiles`: 閲覧は全認証ユーザーに開放（相手のusername/avatarを見る必要があるため）、更新は本人のみ
- `chat_rooms` / `messages`: 該当ルームの `room_members` に自分がいる場合のみ閲覧・投稿可
- `room_members`: 自分自身の参加・退出のみ操作可能

## 典型的なクエリ例

```sql
-- 自分が参加しているルーム一覧
select r.*
from chat_rooms r
join room_members m on m.room_id = r.id
where m.user_id = auth.uid();

-- 特定ルームの最新メッセージ50件
select *
from messages
where room_id = :room_id
order by created_at desc
limit 50;
```

## 未適用の注意

このスキーマはまだSupabaseプロジェクトに適用されていません（`SUPABASE_ACCESS_TOKEN` 未設定）。適用時は `supabase db push` または MCPの `apply_migration` を利用する。
