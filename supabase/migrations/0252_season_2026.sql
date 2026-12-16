-- Temporada 2026: arquiva e zera pontuacoes as 00h de 18/12/2026 (BRT = 03h UTC).
-- Mantem desbloqueios (cartas, personagens, campanha, loja, conquistas, construcoes).

create table if not exists public.season_2026_meta (
  id int primary key default 1 check (id = 1),
  ran_at timestamptz
);
alter table public.season_2026_meta enable row level security;

create table if not exists public.season_2026_scores (
  user_id uuid primary key,
  full_name text,
  role text,
  elo_name text,
  is_test_account boolean not null default false,
  xp integer not null default 0,
  xp_exchanged integer not null default 0,
  coins integer not null default 0,
  devotional_streak integer not null default 0,
  status_streak integer not null default 0,
  feed_streak integer not null default 0,
  game_streak integer not null default 0,
  xp_by_type jsonb not null default '{}'::jsonb,
  details jsonb not null default '{}'::jsonb,
  captured_at timestamptz not null default now()
);
alter table public.season_2026_scores enable row level security;
drop policy if exists season_2026_scores_admin_read on public.season_2026_scores;
create policy season_2026_scores_admin_read on public.season_2026_scores
  for select using (public.is_admin());

create table if not exists public.season_2026_elos (
  elo_id uuid primary key,
  name text,
  bonus_xp integer not null default 0,
  members_xp integer not null default 0,
  captured_at timestamptz not null default now()
);
alter table public.season_2026_elos enable row level security;
drop policy if exists season_2026_elos_admin_read on public.season_2026_elos;
create policy season_2026_elos_admin_read on public.season_2026_elos
  for select using (public.is_admin());

create or replace function public.season_2026_reset(p_force boolean default false)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_cut date := date '2026-12-18';
  t text;
begin
  if not p_force and now() < timestamptz '2026-12-18 03:00:00+00' then return; end if;
  if exists (select 1 from public.season_2026_meta where ran_at is not null) then return; end if;
  insert into public.season_2026_meta (id, ran_at) values (1, now())
    on conflict (id) do update set ran_at = now();

  -- 1) Placar permanente para o admin
  insert into public.season_2026_scores
    (user_id, full_name, role, elo_name, is_test_account, xp, xp_exchanged, coins,
     devotional_streak, status_streak, feed_streak, game_streak, xp_by_type, details)
  select p.id, p.full_name, p.role, e.name, coalesce(p.is_test_account, false),
         coalesce(p.xp, 0), coalesce(p.xp_exchanged, 0), coalesce(w.balance, 0),
         coalesce(p.devotional_streak, 0), coalesce(p.status_streak, 0),
         coalesce(p.feed_streak, 0), coalesce(p.game_streak, 0),
         coalesce((select jsonb_object_agg(type, s) from (
            select type, sum(amount) s from public.xp_transactions x where x.user_id = p.id group by type) q), '{}'::jsonb),
         jsonb_build_object(
           'arena', (select to_jsonb(a) - 'user_id' - 'updated_at' from public.arena_stats a where a.user_id = p.id),
           'babel', (select jsonb_build_object('xp', b.xp_total, 'gems', b.gems, 'best_streak', b.best_streak) from public.babel_profile b where b.user_id = p.id),
           'dress', (select jsonb_build_object('tickets', d.tickets, 'best', d.best, 'perfect_days', d.perfect_days) from public.dress_stats d where d.user_id = p.id),
           'quemdesenha', (select to_jsonb(q) - 'user_id' - 'updated_at' from public.qd_stats q where q.user_id = p.id),
           'tribo', (select jsonb_build_object('xp', s.xp, 'matches', s.matches, 'wins', s.wins, 'kills', s.kills, 'best_place', s.best_place) from public.tribo_stats s where s.user_id = p.id),
           'clash_tribos', (select jsonb_build_object('xp', c.xp, 'gems', c.gems, 'trophies', c.trophies) from public.tribos_player c where c.user_id = p.id),
           'game_plays', (select jsonb_build_object('plays', count(*), 'score_total', coalesce(sum(g.score), 0), 'xp_total', coalesce(sum(g.xp_awarded), 0)) from public.game_plays g where g.user_id = p.id),
           'memory', (select jsonb_agg(jsonb_build_object('pairs', m.pairs, 'best_ms', m.best_ms, 'best_moves', m.best_moves)) from public.memory_records m where m.user_id = p.id)
         )
    from public.profiles p
    left join public.elos e on e.id = p.elo_id
    left join public.coin_wallets w on w.user_id = p.id
  on conflict (user_id) do nothing;

  insert into public.season_2026_elos (elo_id, name, bonus_xp, members_xp)
  select e.id, e.name, coalesce(e.bonus_xp, 0),
         coalesce((select sum(p.xp) from public.profiles p where p.elo_id = e.id and p.role = 'cria'), 0)
    from public.elos e
  on conflict (elo_id) do nothing;

  -- 2) Copia completa para recuperacao (schema nao exposto pela API)
  create schema if not exists archive_2026;
  revoke all on schema archive_2026 from anon, authenticated;
  foreach t in array array[
    'xp_transactions','elo_bonus_log','elos','coin_wallets','coin_ledger',
    'game_plays','arena_stats','arena_medals','babel_profile','babel_daily',
    'dress_stats','dress_daily','qd_stats','memory_records','soccer_world_stats',
    'soccer_world_players','tribo_stats','tribos_player','english_profile'
  ] loop
    execute format('create table if not exists archive_2026.%I as table public.%I', t, t);
  end loop;
  create table if not exists archive_2026.profiles as
    select id, full_name, role, elo_id, xp, xp_exchanged, devotional_streak, devotional_streak_date,
           status_streak, status_streak_date, feed_streak, feed_streak_date, game_streak, game_streak_date
      from public.profiles;

  -- 3) Zera
  perform set_config('elos.xp_bypass', 'on', true);
  update public.profiles set xp = 0, xp_exchanged = 0,
         devotional_streak = 0, status_streak = 0, feed_streak = 0, game_streak = 0;
  perform set_config('elos.xp_bypass', 'off', true);

  delete from public.xp_transactions;
  delete from public.elo_bonus_log;
  update public.elos set bonus_xp = 0;

  insert into public.coin_ledger (user_id, delta, reason)
    select user_id, -balance, 'Temporada 2026 encerrada: saldo zerado' from public.coin_wallets where balance > 0;
  update public.coin_wallets set balance = 0 where balance <> 0;

  update public.game_plays set score = 0, xp_awarded = 0 where score <> 0 or xp_awarded <> 0;

  update public.arena_stats set trophies = 0, best = 0, wins = 0, losses = 0;
  delete from public.arena_medals;

  update public.babel_profile set xp_total = 0, gems = 0, best_streak = 0, streak_milestone = 0;
  update public.babel_daily set xp = 0, goal_met = false where day < v_cut;

  update public.dress_stats set tickets = 0, best = 0, perfect_days = 0;
  update public.dress_daily set games = 0, wins = 0, podiums = 0, votes = 0, mega = 0 where day < v_cut;

  update public.qd_stats set stars = 0, matches = 0, wins = 0, drawings = 0, guesses = 0, win_streak = 0, best_streak = 0;
  delete from public.memory_records;
  delete from public.soccer_world_stats;
  update public.soccer_world_players set xp = 0;
  update public.tribo_stats set xp = 0, matches = 0, wins = 0, kills = 0, best_place = 0;
  update public.tribos_player set xp = 0, gems = 0, trophies = 0;
  update public.english_profile set streak = 0, total_done = 0, xp_lessons = 0;

  begin
    perform cron.unschedule('season-2026-reset');
  exception when others then null;
  end;
end $$;

revoke all on function public.season_2026_reset(boolean) from public, anon, authenticated;

select cron.schedule('season-2026-reset', '0 3 18 12 *', $$select public.season_2026_reset()$$);
