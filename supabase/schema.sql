-- Supabase PostgreSQL Schema cho Tiếng Anh Phiêu Lưu (Lớp 1 - 5)
-- Chạy file này trong Supabase SQL Editor để khởi tạo database.

-- 1. Hồ sơ bé (1 tài khoản phụ huynh có thể tạo nhiều bé)
create table if not exists public.children (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references auth.users(id) on delete cascade not null,
  name text not null default 'Bé Yêu',
  grade int not null check (grade between 1 and 5) default 1,
  avatar_accessory text not null default 'safari-hat',
  coins int not null default 100,
  streak_days int not null default 0,
  longest_streak int not null default 0,
  streak_shields int not null default 1,
  rest_day_used_this_week boolean not null default false,
  parent_pin text not null default '1234',
  created_at timestamptz not null default now()
);

-- 2. Tiến độ từng bài học trên bản đồ
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  child_id uuid references public.children(id) on delete cascade not null,
  grade int not null check (grade between 1 and 5),
  lesson_id text not null,
  stars int not null check (stars between 0 and 3) default 0,
  accuracy int not null check (accuracy between 0 and 100) default 0,
  completed_at timestamptz not null default now(),
  unique(child_id, lesson_id)
);

-- 3. Sticker đã mở khóa
create table if not exists public.child_stickers (
  id uuid primary key default gen_random_uuid(),
  child_id uuid references public.children(id) on delete cascade not null,
  sticker_id text not null,
  unlocked_at timestamptz not null default now(),
  unique(child_id, sticker_id)
);

-- 4. Lịch sử học theo ngày (phục vụ biểu đồ 14 ngày & báo cáo Zalo)
create table if not exists public.daily_activity (
  id uuid primary key default gen_random_uuid(),
  child_id uuid references public.children(id) on delete cascade not null,
  study_date date not null default current_date,
  minutes_studied int not null default 0,
  questions_answered int not null default 0,
  questions_correct int not null default 0,
  unique(child_id, study_date)
);

-- Bật Row Level Security (RLS)
alter table public.children enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.child_stickers enable row level security;
alter table public.daily_activity enable row level security;

-- Chính sách: Phụ huynh chỉ xem và sửa dữ liệu của con mình
create policy "Parents manage own children"
  on public.children for all
  using (auth.uid() = parent_id)
  with check (auth.uid() = parent_id);

create policy "Parents manage own children progress"
  on public.lesson_progress for all
  using (child_id in (select id from public.children where parent_id = auth.uid()));

create policy "Parents manage own children stickers"
  on public.child_stickers for all
  using (child_id in (select id from public.children where parent_id = auth.uid()));

create policy "Parents manage own children activity"
  on public.daily_activity for all
  using (child_id in (select id from public.children where parent_id = auth.uid()));
