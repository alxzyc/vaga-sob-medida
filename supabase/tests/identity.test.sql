begin;
create extension if not exists pgtap with schema extensions;
select plan(10);
insert into auth.users(id, email) values
 ('00000000-0000-4000-8000-000000000001', 'first@example.test'),
 ('00000000-0000-4000-8000-000000000002', 'second@example.test');
select is((select count(*)::int from public.profiles), 2, 'identity trigger creates profiles');
select is((select count(*)::int from public.user_settings), 2, 'identity trigger creates settings');
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated"}';
select is((select count(*)::int from public.profiles), 1, 'user sees only own profile');
select is((select count(*)::int from public.user_settings), 1, 'user sees only own settings');
update public.profiles set timezone = 'UTC' where user_id = '00000000-0000-4000-8000-000000000002';
reset role;
select is((select timezone from public.profiles where user_id = '00000000-0000-4000-8000-000000000002'), 'America/Sao_Paulo', 'foreign updates are invisible');
set local role authenticated;
delete from public.profiles where user_id = '00000000-0000-4000-8000-000000000002';
reset role;
select is((select count(*)::int from public.profiles where user_id = '00000000-0000-4000-8000-000000000002'), 1, 'foreign deletes are invisible');
set local role authenticated;
select throws_ok($$insert into public.profiles(user_id) values ('00000000-0000-4000-8000-000000000002')$$, '42501', null, 'foreign inserts fail RLS');
select throws_ok($$update public.profiles set user_id = '00000000-0000-4000-8000-000000000002' where user_id = '00000000-0000-4000-8000-000000000001'$$, '42501', null, 'ownership cannot be changed');
reset role;
-- Isolate the FK invariant from RLS: even privileged writes cannot cross owners.
select throws_ok($$update public.user_settings set profile_id = (select id from public.profiles where user_id = '00000000-0000-4000-8000-000000000002') where user_id = '00000000-0000-4000-8000-000000000001'$$, '23503', null, 'composite FK prevents cross-tenant linkage');
set local role anon;
select throws_ok($$select * from public.profiles$$, '42501', null, 'anonymous reads denied');
reset role;
select * from finish();
rollback;
