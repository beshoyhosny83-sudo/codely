-- Codely: one-time setup. Paste this whole file into Supabase -> SQL Editor -> Run.
-- It turns on the one-tap approval page (codely/?admin=1) and class mode.
-- Safe to run more than once.

-- 1) a request can carry a decision
alter table payment_requests add column if not exists status text default 'pending';

-- 2) the owner can read every request and grant premium; a user can only create their own
drop policy if exists pr_owner_read on payment_requests;
create policy pr_owner_read on payment_requests for select
  using (auth.jwt() ->> 'email' = 'beshoyhosny83@gmail.com');

drop policy if exists pr_owner_update on payment_requests;
create policy pr_owner_update on payment_requests for update
  using (auth.jwt() ->> 'email' = 'beshoyhosny83@gmail.com')
  with check (auth.jwt() ->> 'email' = 'beshoyhosny83@gmail.com');

drop policy if exists pr_own_insert on payment_requests;
create policy pr_own_insert on payment_requests for insert
  with check (user_id = auth.uid());

drop policy if exists prem_owner_write on premium;
create policy prem_owner_write on premium for all
  using (auth.jwt() ->> 'email' = 'beshoyhosny83@gmail.com')
  with check (auth.jwt() ->> 'email' = 'beshoyhosny83@gmail.com');

-- 3) class mode: a teacher makes a class, students join with a code
create table if not exists classes (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text,
  teacher_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz default now()
);

create table if not exists class_members (
  class_id uuid references classes(id) on delete cascade,
  student_id uuid references auth.users(id) on delete cascade,
  display_name text,
  joined_at timestamptz default now(),
  primary key (class_id, student_id)
);
alter table class_members add column if not exists display_name text;

alter table classes enable row level security;
alter table class_members enable row level security;

drop policy if exists classes_owner on classes;
create policy classes_owner on classes for all
  using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());

drop policy if exists members_read on class_members;
create policy members_read on class_members for select
  using (student_id = auth.uid()
         or exists (select 1 from classes c where c.id = class_id and c.teacher_id = auth.uid()));

-- a student joins by code without being able to list classes
create or replace function join_class(p_code text, p_name text default null) returns uuid
language plpgsql security definer as $$
declare cid uuid;
begin
  select id into cid from classes where code = upper(trim(p_code));
  if cid is null then raise exception 'no such class'; end if;
  insert into class_members(class_id, student_id, display_name)
    values (cid, auth.uid(), nullif(trim(p_name), ''))
    on conflict (class_id, student_id) do update set display_name = coalesce(excluded.display_name, class_members.display_name);
  return cid;
end $$;

drop policy if exists classes_member_read on classes;
create policy classes_member_read on classes for select
  using (exists (select 1 from class_members m where m.class_id = id and m.student_id = auth.uid()));

-- the teacher reads the progress of their own students
drop policy if exists profiles_teacher_read on profiles;
create policy profiles_teacher_read on profiles for select
  using (user_id = auth.uid()
         or exists (select 1 from class_members m join classes c on c.id = m.class_id
                    where m.student_id = profiles.user_id and c.teacher_id = auth.uid()));

-- 4) a public counter of real use, with no names or emails
create or replace view public_usage as
select
  (select count(*) from profiles) as learners,
  (select coalesce(sum((data->'game'->>'xp')::int), 0) from profiles) as xp_total;
