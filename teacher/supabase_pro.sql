-- =====================================================================
--  Easy Python PRO — база данных (Supabase / PostgreSQL)
--  Те же таблицы с префиксом pro_ в том же проекте, что и основной сайт:
--  данные PRO и основного сайта не пересекаются.
--  Запуск: SQL Editor → New query → вставить весь файл → Run.
--  Повторный запуск безопасен: данные не удаляются.
--  Нужен уже запущенный основной файл supabase.sql (функции ep_norm, ep_merge…).
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------- таблицы ----------
create table if not exists pro_teachers (
  id         text primary key,
  name       text not null default '',
  school     text not null default '',
  login      text not null unique,
  salt       text not null default '',          -- только для паролей, перенесённых из Google
  pw_hash    text not null,
  pw_kind    text not null default 'bcrypt',    -- bcrypt | legacy (из Google-таблицы, при входе заменяется на bcrypt)
  created_at timestamptz not null default now(),
  last_at    timestamptz,
  active     boolean not null default true
);

create table if not exists pro_groups (
  code       text primary key,
  tid        text not null,
  title      text not null,
  created_at timestamptz not null default now(),
  active     boolean not null default true
);

create table if not exists pro_students (
  sid        text primary key,
  name       text not null default '',
  cls        text not null default '',
  pin_hash   text not null default '',
  first_at   timestamptz not null default now(),
  last_at    timestamptz not null default now(),
  pct        int  not null default 0,
  lessons    int  not null default 0,
  tasks      int  not null default 0,
  extra      int  not null default 0,
  quizzes    int  not null default 0,
  mods       jsonb not null default '{}',
  progress   jsonb,
  actions    int  not null default 0,
  tid        text not null default '',
  group_code text not null default ''
);
create index if not exists pro_students_tid on pro_students (tid);

create table if not exists pro_events (
  id      bigint generated always as identity primary key,
  at      timestamptz not null default now(),
  ts      text, sid text not null, name text, cls text, type text, module text, item text, title text,
  ok      boolean, score text, detail text, code text
);
create index if not exists pro_events_sid_id on pro_events (sid, id desc);
create index if not exists pro_events_sid_ts on pro_events (sid, ts);

create table if not exists pro_sessions (
  token      text primary key,
  role       text not null,
  tid        text not null,
  expires_at timestamptz not null
);

alter table pro_teachers enable row level security;
alter table pro_groups   enable row level security;
alter table pro_students enable row level security;
alter table pro_events   enable row level security;
alter table pro_sessions enable row level security;
revoke all on pro_teachers, pro_groups, pro_students, pro_events, pro_sessions from anon, authenticated;

-- ---------- пароли и вход ----------
-- хэш пароля из Google Apps Script: 200 раз HMAC-SHA256 (как hashPassword_ в Code.gs)
create or replace function pro_legacy_hash(pw text, salt text) returns text
language plpgsql immutable set search_path = public, extensions as $$
declare h text := pw; i int;
begin
  for i in 0..199 loop
    h := encode(extensions.hmac(h, salt || ':' || i, 'sha256'), 'hex');
  end loop;
  return h;
end $$;

create or replace function pro_pw_ok(t pro_teachers, pw text) returns boolean
language sql stable set search_path = public, extensions as $$
  select case when t.pw_kind = 'legacy' then pro_legacy_hash(coalesce(pw, ''), t.salt) = t.pw_hash
              else t.pw_hash = extensions.crypt(coalesce(pw, ''), t.pw_hash) end
$$;

create or replace function pro_set_pw(tid_ text, pw text) returns void
language sql security definer set search_path = public, extensions as $$
  update pro_teachers set pw_hash = extensions.crypt(pw, extensions.gen_salt('bf')), pw_kind = 'bcrypt', salt = '' where id = tid_
$$;

create or replace function pro_token(role_ text, tid_ text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare t text := encode(extensions.gen_random_bytes(24), 'hex');
begin
  delete from pro_sessions where expires_at < now();
  insert into pro_sessions (token, role, tid, expires_at) values (t, role_, tid_, now() + interval '30 days');
  return t;
end $$;

-- кто вошёл: {role, id} или null
create or replace function pro_who(token_ text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('role', s.role, 'id', s.tid)
  from pro_sessions s
  where s.token = coalesce(token_, '') and s.expires_at > now()
    and (s.role = 'admin' or exists (select 1 from pro_teachers t where t.id = s.tid and t.active))
$$;

-- Пароль администратора. Запускать только в SQL Editor:
--   select pro_set_admin_key('ваш-пароль');
create or replace function pro_set_admin_key(new_key text) returns text
language plpgsql security definer set search_path = public, extensions as $$
begin
  if length(coalesce(new_key, '')) < 6 then raise exception 'Пароль должен быть не короче 6 символов'; end if;
  insert into settings (k, v) values ('pro_admin_key', extensions.crypt(new_key, extensions.gen_salt('bf')))
  on conflict (k) do update set v = excluded.v;
  return 'Пароль администратора PRO сохранён';
end $$;

create or replace function pro_teacher_json(t pro_teachers) returns jsonb language sql immutable as $$
  select jsonb_build_object('id', t.id, 'name', t.name, 'school', t.school, 'login', t.login,
                            'created', t.created_at, 'last', t.last_at, 'active', t.active)
$$;

create or replace function pro_new_code() returns text language plpgsql volatile set search_path = public as $$
declare abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int;
begin
  loop
    c := '';
    for i in 1..6 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from pro_groups where code = c);
  end loop;
  return c;
end $$;

create or replace function pro_visible(who jsonb, s pro_students) returns boolean language sql immutable as $$
  select who ->> 'role' = 'admin' or s.tid = who ->> 'id'
$$;

create or replace function pro_event_json(e pro_events, with_code boolean) returns jsonb language sql immutable as $$
  select jsonb_build_object('at', e.at, 'ts', coalesce(e.ts, ''), 'sid', e.sid, 'name', e.name, 'cls', e.cls,
    'type', e.type, 'module', coalesce(e.module, ''), 'item', coalesce(e.item, ''), 'title', coalesce(e.title, ''),
    'ok', case when e.ok then 'да' when not e.ok then 'нет' else '' end,
    'score', coalesce(e.score, ''), 'detail', coalesce(e.detail, ''),
    'code', case when with_code then coalesce(e.code, '') when coalesce(e.code, '') <> '' then '1' else '' end)
$$;

create or replace function pro_student_json(s pro_students) returns jsonb language sql stable set search_path = public as $$
  select jsonb_build_object('sid', s.sid, 'name', s.name, 'cls', s.cls, 'first', s.first_at, 'last', s.last_at,
    'pct', s.pct, 'lessons', s.lessons, 'tasks', s.tasks, 'extra', s.extra, 'quizzes', s.quizzes, 'mods', s.mods,
    'actions', s.actions, 'tid', s.tid, 'group', s.group_code,
    'groupTitle', coalesce((select g.title from pro_groups g where g.code = s.group_code and g.active), ''))
$$;

-- одно событие → строка pro_events
create or replace function pro_add_event(ev jsonb, st jsonb, at_ timestamptz) returns boolean
language plpgsql security definer set search_path = public as $$
declare sid_ text := left(coalesce(nullif(ev ->> 'sid', ''), st ->> 'sid'), 40);
begin
  insert into pro_events (at, ts, sid, name, cls, type, module, item, title, ok, score, detail, code)
  values (at_, left(ev ->> 'ts', 40), sid_,
          left(coalesce(nullif(ev ->> 'name', ''), st ->> 'name'), 80),
          left(coalesce(nullif(ev ->> 'cls', ''), st ->> 'cls'), 20),
          left(ev ->> 'type', 20), left(ev ->> 'module', 20), left(ev ->> 'item', 60), left(ev ->> 'title', 200),
          case when ev -> 'ok' = 'true'::jsonb or ev ->> 'ok' = 'да' then true
               when ev -> 'ok' = 'false'::jsonb or ev ->> 'ok' = 'нет' then false end,
          left(ev ->> 'score', 40), left(ev ->> 'detail', 1000), left(ev ->> 'code', 20000));
  return sid_ = st ->> 'sid';
end $$;

-- ---------- запись от ученика ----------
create or replace function pro_save(b jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  st jsonb := ep_obj(b -> 'student'); sid_ text; ev jsonb; n int := 0; prev pro_students; g pro_groups;
  snap jsonb := ep_obj(b -> 'snapshot'); sent jsonb; prog jsonb; m jsonb; merged jsonb; now_ timestamptz := now(); pin_ text;
begin
  sid_ := left(st ->> 'sid', 40);
  if coalesce(sid_, '') = '' or coalesce(st ->> 'name', '') = '' then return '{"ok":false,"error":"no student"}'; end if;

  if jsonb_typeof(b -> 'events') = 'array' then
    for ev in select e from jsonb_array_elements(b -> 'events') with ordinality t(e, i) where i <= 200 order by i loop
      if pro_add_event(ep_obj(ev), st, now_) then n := n + 1; end if;
    end loop;
  end if;

  select * into g from pro_groups where code = upper(trim(coalesce(st ->> 'group', ''))) and active;
  pin_ := coalesce(st ->> 'pin', '');
  insert into pro_students (sid, name, cls, pin_hash, first_at, last_at) values (sid_, left(st ->> 'name', 80), left(coalesce(st ->> 'cls', ''), 20), pin_, now_, now_)
  on conflict (sid) do nothing;
  select * into prev from pro_students where sid = sid_ for update;

  sent := case when jsonb_typeof(b -> 'progress') = 'object' then b -> 'progress' end;
  prog := sent;
  if sent is not null and prev.progress is not null and not ep_truthy(b -> 'progressReset') then
    m := ep_merge(sent, prev.progress);
    if m <> ep_merge(sent, '{}') then merged := m; end if;
    prog := m;
  end if;

  update pro_students set
    name = left(st ->> 'name', 80), cls = left(coalesce(st ->> 'cls', ''), 20),
    pin_hash = case when prev.pin_hash <> '' then prev.pin_hash else pin_ end,   -- PIN мог сбросить учитель
    last_at = now_,
    pct = case when snap ? 'pct' then ep_int(snap -> 'pct') else pct end,
    lessons = case when snap ? 'lessons' then ep_int(snap -> 'lessons') else lessons end,
    tasks = case when snap ? 'tasks' then ep_int(snap -> 'tasks') else tasks end,
    extra = case when snap ? 'extra' then ep_int(snap -> 'extra') else extra end,
    quizzes = case when snap ? 'quizzes' then ep_int(snap -> 'quizzes') else quizzes end,
    mods = case when jsonb_typeof(snap -> 'mods') = 'object' then snap -> 'mods' else mods end,
    progress = coalesce(prog, progress),
    actions = actions + n,
    -- верный код класса переводит ученика к учителю, иначе остаётся прежний
    tid = case when g.code is not null then g.tid else tid end,
    group_code = case when g.code is not null then g.code else group_code end
  where sid = sid_;

  return jsonb_build_object('ok', true,
    'group', case when g.code is not null then jsonb_build_object('code', g.code, 'title', g.title) end,
    'progress', merged);
end $$;

-- ---------- кабинет учителя и администратора ----------
create or replace function pro_api(b jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare
  act text := b ->> 'action'; who jsonb; t pro_teachers; g pro_groups; s pro_students;
  login_ text; name_ text; school_ text; pw text; id_ text; pin text; lim int; res jsonb;
begin
  if act = 'register' then
    name_ := left(trim(coalesce(b ->> 'name', '')), 80);
    school_ := left(trim(coalesce(b ->> 'school', '')), 120);
    login_ := regexp_replace(ep_norm(b ->> 'login'), '\s', '', 'g');
    pw := coalesce(b ->> 'password', '');
    if length(name_) < 3 then return '{"ok":false,"error":"Укажите фамилию и имя"}'; end if;
    if login_ !~ '^[a-z0-9._@-]{3,60}$' then return '{"ok":false,"error":"Логин: от 3 символов — латинские буквы, цифры, точка, @, дефис"}'; end if;
    if length(pw) < 6 then return '{"ok":false,"error":"Пароль — не короче 6 символов"}'; end if;
    if exists (select 1 from pro_teachers where login = login_) then return '{"ok":false,"error":"Такой логин уже занят"}'; end if;
    id_ := 't' || to_hex((extract(epoch from now()) * 1000)::bigint) || to_hex(floor(random() * 1e6)::int);
    insert into pro_teachers (id, name, school, login, pw_hash, last_at)
    values (id_, name_, school_, login_, extensions.crypt(pw, extensions.gen_salt('bf')), now());
    return jsonb_build_object('ok', true, 'token', pro_token('teacher', id_),
      'me', jsonb_build_object('role', 'teacher', 'id', id_, 'name', name_, 'school', school_, 'login', login_));
  end if;

  if act = 'login' then
    if b ? 'key' then
      if not exists (select 1 from settings where k = 'pro_admin_key' and v = extensions.crypt(coalesce(b ->> 'key', ''), v)) then
        return '{"ok":false,"error":"Неверный пароль администратора"}';
      end if;
      return jsonb_build_object('ok', true, 'token', pro_token('admin', 'admin'),
        'me', jsonb_build_object('role', 'admin', 'id', 'admin', 'name', 'Администратор'));
    end if;
    login_ := regexp_replace(ep_norm(b ->> 'login'), '\s', '', 'g');
    select * into t from pro_teachers where login = login_;
    if not found or not pro_pw_ok(t, b ->> 'password') then return '{"ok":false,"error":"Неверный логин или пароль"}'; end if;
    if not t.active then return '{"ok":false,"error":"Аккаунт отключён администратором"}'; end if;
    if t.pw_kind = 'legacy' then perform pro_set_pw(t.id, b ->> 'password'); end if;   -- старый хэш → bcrypt
    update pro_teachers set last_at = now() where id = t.id;
    return jsonb_build_object('ok', true, 'token', pro_token('teacher', t.id),
      'me', jsonb_build_object('role', 'teacher') || pro_teacher_json(t));
  end if;

  who := pro_who(b ->> 'token');
  if who is null then return '{"ok":false,"error":"Войдите заново","auth":false}'; end if;
  if who ->> 'role' = 'teacher' then select * into t from pro_teachers where id = who ->> 'id'; end if;

  if act = 'me' then
    return jsonb_build_object('ok', true,
      'me', case when who ->> 'role' = 'admin' then jsonb_build_object('role', 'admin', 'id', 'admin', 'name', 'Администратор')
                 else jsonb_build_object('role', 'teacher') || pro_teacher_json(t) end,
      'groups', (select coalesce(jsonb_agg(jsonb_build_object('code', gg.code, 'tid', gg.tid, 'title', gg.title, 'created', gg.created_at,
                   'students', (select count(*) from pro_students x where x.group_code = gg.code)) order by gg.created_at), '[]')
                 from pro_groups gg where gg.active and (who ->> 'role' = 'admin' or gg.tid = who ->> 'id')));
  end if;

  if act = 'createGroup' then
    if who ->> 'role' <> 'teacher' then return '{"ok":false,"error":"Классы создаёт учитель (войдите как учитель)"}'; end if;
    name_ := left(trim(coalesce(b ->> 'title', '')), 40);
    if name_ = '' then return '{"ok":false,"error":"Укажите название класса, например 11А"}'; end if;
    insert into pro_groups (code, tid, title) values (pro_new_code(), t.id, name_) returning * into g;
    return jsonb_build_object('ok', true, 'group', jsonb_build_object('code', g.code, 'tid', g.tid, 'title', g.title, 'students', 0));
  end if;

  if act = 'deleteGroup' then
    update pro_groups set active = false   -- ученики остаются, но в класс больше нельзя вступить
    where code = b ->> 'code' and (who ->> 'role' = 'admin' or tid = who ->> 'id');
    if not found then return '{"ok":false,"error":"Класс не найден"}'; end if;
    return '{"ok":true}';
  end if;

  if act = 'summary' then
    return jsonb_build_object('ok', true,
      'students', (select coalesce(jsonb_agg(pro_student_json(x) order by x.last_at desc), '[]') from pro_students x where pro_visible(who, x)),
      'events', (select coalesce(jsonb_agg(j order by id desc), '[]') from (
                   select e.id, pro_event_json(e, false) j from pro_events e
                   where who ->> 'role' = 'admin' or e.sid in (select x.sid from pro_students x where x.tid = who ->> 'id')
                   order by e.id desc limit 400) q));
  end if;

  if act = 'student' then
    select * into s from pro_students where sid = b ->> 'sid';
    if not found or not pro_visible(who, s) then return '{"ok":false,"error":"Этот ученик не в ваших классах"}'; end if;
    lim := case when b ? 'limit' then least(greatest(ep_int(b -> 'limit'), 1), 20000) else 5000 end;
    return jsonb_build_object('ok', true, 'events', (select coalesce(jsonb_agg(j order by id desc), '[]') from (
             select e.id, pro_event_json(e, true) j from pro_events e where e.sid = s.sid order by e.id desc limit lim) q));
  end if;

  if act = 'changePassword' then
    if who ->> 'role' <> 'teacher' then return '{"ok":false,"error":"Пароль администратора меняется в SQL Editor: select pro_set_admin_key(...)"}'; end if;
    if not pro_pw_ok(t, b ->> 'old') then return '{"ok":false,"error":"Текущий пароль неверен"}'; end if;
    if length(coalesce(b ->> 'password', '')) < 6 then return '{"ok":false,"error":"Новый пароль — не короче 6 символов"}'; end if;
    perform pro_set_pw(t.id, b ->> 'password');
    return '{"ok":true}';
  end if;

  if act = 'resetPin' then
    select * into s from pro_students where sid = b ->> 'sid' for update;
    if not found or not pro_visible(who, s) then return '{"ok":false,"error":"Этот ученик не в ваших классах"}'; end if;
    pin := lpad(floor(random() * 10000)::int::text, 4, '0');
    update pro_students set pin_hash = ep_pin_hash(s.name, s.cls, pin) where sid = s.sid;
    return jsonb_build_object('ok', true, 'pin', pin, 'name', s.name, 'cls', s.cls);
  end if;

  -- только администратор
  if act in ('teachers', 'resetPassword', 'setActive', 'import') and who ->> 'role' <> 'admin' then
    return '{"ok":false,"error":"Только для администратора"}';
  end if;

  if act = 'teachers' then
    return jsonb_build_object('ok', true,
      'teachers', (select coalesce(jsonb_agg(pro_teacher_json(tt) || jsonb_build_object(
                     'groups', (select count(*) from pro_groups gg where gg.tid = tt.id and gg.active),
                     'students', (select count(*) from pro_students x where x.tid = tt.id)) order by tt.created_at), '[]') from pro_teachers tt),
      'unassigned', (select count(*) from pro_students where tid = ''));
  end if;

  if act = 'resetPassword' then
    if not exists (select 1 from pro_teachers where id = b ->> 'id') then return '{"ok":false,"error":"Учитель не найден"}'; end if;
    pw := '';
    for lim in 1..8 loop pw := pw || substr('abcdefghjkmnpqrstuvwxyz23456789', 1 + floor(random() * 31)::int, 1); end loop;
    perform pro_set_pw(b ->> 'id', pw);
    delete from pro_sessions where tid = b ->> 'id';
    return jsonb_build_object('ok', true, 'password', pw);
  end if;

  if act = 'setActive' then
    update pro_teachers set active = ep_truthy(b -> 'active') where id = b ->> 'id';
    if not found then return '{"ok":false,"error":"Учитель не найден"}'; end if;
    return '{"ok":true}';
  end if;

  if act = 'import' then return pro_import(b); end if;

  return '{"ok":false,"error":"Неизвестное действие"}';
end $$;

-- ---------- перенос из Google-таблицы (кабинет администратора) ----------
create or replace function pro_import(b jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare x jsonb; ev jsonb; n int := 0; done bigint; off bigint;
begin
  if b ? 'offset' then
    insert into settings (k, v) values ('pro_import:events_done', '0') on conflict (k) do nothing;
    select v::bigint into done from settings where k = 'pro_import:events_done' for update;
    off := (b ->> 'offset')::bigint;
    if off <> done then return jsonb_build_object('ok', true, 'skipped', true, 'done', done, 'events', 0); end if;
    for ev in select * from jsonb_array_elements(coalesce(b -> 'events', '[]')) loop
      if coalesce(ev ->> 'sid', '') = '' then continue; end if;
      if coalesce(ev ->> 'ts', '') <> '' and exists (select 1 from pro_events e where e.sid = ev ->> 'sid' and e.ts = ev ->> 'ts'
           and e.type is not distinct from (ev ->> 'type') and e.item is not distinct from (ev ->> 'item')) then continue; end if;
      perform pro_add_event(ev, jsonb_build_object('sid', ev ->> 'sid', 'name', ev ->> 'name', 'cls', ev ->> 'cls'),
                            coalesce(ep_ts(ev ->> 'at'), ep_ts(ev ->> 'ts'), now()));
      n := n + 1;
    end loop;
    update settings set v = (b ->> 'next') where k = 'pro_import:events_done';
    return jsonb_build_object('ok', true, 'done', (b ->> 'next')::bigint, 'events', n);
  end if;

  insert into settings (k, v) values ('pro_import:base', now()::text) on conflict (k) do nothing;
  if not found then return '{"ok":true,"skipped":true}'; end if;
  for x in select * from jsonb_array_elements(coalesce(b -> 'teachers', '[]')) loop
    if coalesce(x ->> 'id', '') = '' or coalesce(x ->> 'login', '') = '' then continue; end if;
    insert into pro_teachers (id, name, school, login, salt, pw_hash, pw_kind, created_at, last_at, active)
    values (x ->> 'id', coalesce(x ->> 'name', ''), coalesce(x ->> 'school', ''), x ->> 'login', coalesce(x ->> 'salt', ''),
            coalesce(x ->> 'hash', ''), 'legacy', coalesce(ep_ts(x ->> 'created'), now()), ep_ts(x ->> 'last'), coalesce(x ->> 'active', 'да') <> 'нет')
    on conflict do nothing;
  end loop;
  for x in select * from jsonb_array_elements(coalesce(b -> 'groups', '[]')) loop
    if coalesce(x ->> 'code', '') = '' then continue; end if;
    insert into pro_groups (code, tid, title, created_at, active)
    values (upper(x ->> 'code'), coalesce(x ->> 'tid', ''), coalesce(x ->> 'title', ''), coalesce(ep_ts(x ->> 'created'), now()), coalesce(x ->> 'active', 'да') <> 'нет')
    on conflict do nothing;
  end loop;
  for x in select * from jsonb_array_elements(coalesce(b -> 'students', '[]')) loop
    if coalesce(x ->> 'sid', '') = '' then continue; end if;
    insert into pro_students (sid, name, cls, pin_hash, first_at, last_at, pct, lessons, tasks, extra, quizzes, mods, progress, actions, tid, group_code)
    values (x ->> 'sid', coalesce(x ->> 'name', ''), coalesce(x ->> 'cls', ''), coalesce(x ->> 'pin', ''),
            coalesce(ep_ts(x ->> 'first'), now()), coalesce(ep_ts(x ->> 'last'), now()),
            ep_int(x -> 'pct'), ep_int(x -> 'lessons'), ep_int(x -> 'tasks'), ep_int(x -> 'extra'), ep_int(x -> 'quizzes'),
            ep_obj(x -> 'mods'), case when jsonb_typeof(x -> 'progress') = 'object' then x -> 'progress' end, ep_int(x -> 'actions'),
            coalesce(x ->> 'tid', ''), coalesce(x ->> 'group', ''))
    on conflict (sid) do update set
      first_at = least(pro_students.first_at, excluded.first_at),
      pin_hash = case when pro_students.pin_hash <> '' then pro_students.pin_hash else excluded.pin_hash end,
      progress = case when pro_students.progress is null then excluded.progress when excluded.progress is null then pro_students.progress
                      else ep_merge(pro_students.progress, excluded.progress) end,
      tid = case when pro_students.tid <> '' then pro_students.tid else excluded.tid end,
      group_code = case when pro_students.group_code <> '' then pro_students.group_code else excluded.group_code end,
      actions = pro_students.actions + excluded.actions;
    n := n + 1;
  end loop;
  return jsonb_build_object('ok', true, 'students', n);
end $$;

-- ---------- входные точки для сайта ----------
create or replace function pro_post(text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare b jsonb;
begin
  begin b := $1::jsonb; exception when others then return '{"ok":false,"error":"bad json"}'; end;
  if b ? 'action' then return pro_api(b); end if;
  return pro_save(b);
end $$;

create or replace function pro_get(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare s pro_students; g pro_groups; tname text;
begin
  p := ep_obj(p);
  if p ->> 'action' = 'exists' then
    return jsonb_build_object('ok', true, 'exists', exists (
      select 1 from pro_students where ep_norm(name) = ep_norm(p ->> 'name') and ep_norm(cls) = ep_norm(p ->> 'cls')));
  end if;
  if p ->> 'action' = 'group' then
    select * into g from pro_groups where code = upper(trim(coalesce(p ->> 'code', ''))) and active;
    if not found then return '{"ok":false,"error":"Класс с таким кодом не найден"}'; end if;
    select name into tname from pro_teachers where id = g.tid;
    return jsonb_build_object('ok', true, 'code', g.code, 'title', g.title, 'teacher', coalesce(tname, ''));
  end if;
  if p ->> 'action' = 'restore' then
    if coalesce(p ->> 'pin', '') = '' then return '{"ok":false,"error":"Ученик не найден"}'; end if;
    select * into s from pro_students
    where ep_norm(name) = ep_norm(p ->> 'name') and ep_norm(cls) = ep_norm(p ->> 'cls') and pin_hash = p ->> 'pin'
    order by first_at desc limit 1;
    if not found then return '{"ok":false,"error":"Ученик с таким именем, классом и PIN не найден"}'; end if;
    select * into g from pro_groups where code = s.group_code and active;
    return jsonb_build_object('ok', true, 'sid', s.sid, 'name', s.name, 'cls', s.cls,
      'group', coalesce(g.code, ''), 'groupTitle', coalesce(g.title, ''), 'progress', s.progress);
  end if;
  return '{"ok":true,"hello":"Easy Python PRO"}';
end $$;

-- ---------- права: снаружи доступны только pro_post и pro_get ----------
revoke execute on function pro_legacy_hash(text, text), pro_pw_ok(pro_teachers, text), pro_set_pw(text, text), pro_token(text, text),
  pro_who(text), pro_set_admin_key(text), pro_teacher_json(pro_teachers), pro_new_code(), pro_visible(jsonb, pro_students),
  pro_event_json(pro_events, boolean), pro_student_json(pro_students), pro_add_event(jsonb, jsonb, timestamptz),
  pro_save(jsonb), pro_api(jsonb), pro_import(jsonb), pro_post(text), pro_get(jsonb)
  from public, anon, authenticated;
grant execute on function pro_post(text) to anon, authenticated;
grant execute on function pro_get(jsonb) to anon, authenticated;

select 'Готово: база Easy Python PRO создана' as result;
