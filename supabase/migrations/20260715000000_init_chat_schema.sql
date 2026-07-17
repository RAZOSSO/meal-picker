-- ==========================================================
-- チャットアプリ初期スキーマ
-- users(profiles) / chat_rooms / room_members / messages
-- Supabase Auth 連携・グループチャット対応
-- ==========================================================

-- 1. profiles: auth.users を拡張するユーザープロフィール
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- 2. chat_rooms: チャットルーム（1対1・グループ共通）
create table public.chat_rooms (
  id uuid primary key default gen_random_uuid(),
  name text,                         -- グループ名。1対1の場合は null でも可
  is_group boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

-- 3. room_members: ルームとユーザーの中間テーブル（多対多）
create table public.room_members (
  room_id uuid not null references public.chat_rooms (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

create index room_members_user_id_idx on public.room_members (user_id);

-- 4. messages: メッセージ本体
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.chat_rooms (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  content text not null check (char_length(content) > 0),
  created_at timestamptz not null default now()
);

-- ルーム内メッセージを時系列で取得するためのインデックス
create index messages_room_id_created_at_idx
  on public.messages (room_id, created_at);

-- ==========================================================
-- Row Level Security
-- ==========================================================

alter table public.profiles enable row level security;
alter table public.chat_rooms enable row level security;
alter table public.room_members enable row level security;
alter table public.messages enable row level security;

-- profiles: 誰でも閲覧可、本人のみ更新可
create policy "profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id);

create policy "users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- room_members: 自分が参加しているルームのメンバー一覧のみ閲覧可
create policy "members can view their room memberships"
  on public.room_members for select
  to authenticated
  using (
    exists (
      select 1 from public.room_members m
      where m.room_id = room_members.room_id
        and m.user_id = auth.uid()
    )
  );

create policy "users can join rooms as themselves"
  on public.room_members for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "users can leave rooms"
  on public.room_members for delete
  to authenticated
  using (user_id = auth.uid());

-- chat_rooms: 参加しているルームのみ閲覧可
create policy "members can view their rooms"
  on public.chat_rooms for select
  to authenticated
  using (
    exists (
      select 1 from public.room_members m
      where m.room_id = chat_rooms.id
        and m.user_id = auth.uid()
    )
  );

create policy "authenticated users can create rooms"
  on public.chat_rooms for insert
  to authenticated
  with check (created_by = auth.uid());

-- messages: 参加しているルームのメッセージのみ閲覧・投稿可
create policy "members can view messages in their rooms"
  on public.messages for select
  to authenticated
  using (
    exists (
      select 1 from public.room_members m
      where m.room_id = messages.room_id
        and m.user_id = auth.uid()
    )
  );

create policy "members can send messages to their rooms"
  on public.messages for insert
  to authenticated
  with check (
    sender_id = auth.uid()
    and exists (
      select 1 from public.room_members m
      where m.room_id = messages.room_id
        and m.user_id = auth.uid()
    )
  );
