-- Ate 15/01/2027 00h BRT (03h UTC): crias nao ganham XP por nenhum caminho e lideres nao criam missoes.
-- Os gatilhos deixam de fazer efeito sozinhos depois dessa data.

create or replace function public.season_pause_active() returns boolean
language sql stable set search_path = public
as $$ select now() < timestamptz '2027-01-15 03:00:00+00' $$;

create or replace function public.season_pause_is_cria(p_user uuid) returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = p_user and role = 'cria') $$;
revoke all on function public.season_pause_is_cria(uuid) from public, anon, authenticated;

create or replace function public.season_pause_profile_xp() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if public.season_pause_active() and new.role = 'cria' and new.xp > old.xp then
    new.xp := old.xp;
  end if;
  return new;
end $$;
drop trigger if exists trg_zz_season_pause_xp on public.profiles;
create trigger trg_zz_season_pause_xp before update on public.profiles
  for each row execute function public.season_pause_profile_xp();

create or replace function public.season_pause_xp_tx() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if public.season_pause_active() and new.amount > 0 and public.season_pause_is_cria(new.user_id) then
    return null;
  end if;
  return new;
end $$;
drop trigger if exists trg_zz_season_pause_tx on public.xp_transactions;
create trigger trg_zz_season_pause_tx before insert on public.xp_transactions
  for each row execute function public.season_pause_xp_tx();

create or replace function public.season_pause_elo_bonus() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if public.season_pause_active() and new.bonus_xp > old.bonus_xp then
    new.bonus_xp := old.bonus_xp;
  end if;
  return new;
end $$;
drop trigger if exists trg_zz_season_pause_bonus on public.elos;
create trigger trg_zz_season_pause_bonus before update on public.elos
  for each row execute function public.season_pause_elo_bonus();

create or replace function public.season_pause_elo_bonus_log() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if public.season_pause_active() and new.amount > 0 then return null; end if;
  return new;
end $$;
drop trigger if exists trg_zz_season_pause_bonus_log on public.elo_bonus_log;
create trigger trg_zz_season_pause_bonus_log before insert on public.elo_bonus_log
  for each row execute function public.season_pause_elo_bonus_log();

-- XP interno dos jogos (Babel, A Ultima Tribo, Clash of Tribos, ArenaSoccer)
create or replace function public.season_pause_game_xp() returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  col text := tg_argv[0];
  was integer := 0;
  val integer;
begin
  if not public.season_pause_active() or not public.season_pause_is_cria(new.user_id) then return new; end if;
  if tg_op = 'UPDATE' then was := coalesce((to_jsonb(old) ->> col)::integer, 0); end if;
  val := coalesce((to_jsonb(new) ->> col)::integer, 0);
  if val > was then
    new := jsonb_populate_record(new, jsonb_build_object(col, was));
  end if;
  return new;
end $$;

drop trigger if exists trg_zz_season_pause on public.babel_profile;
create trigger trg_zz_season_pause before insert or update on public.babel_profile
  for each row execute function public.season_pause_game_xp('xp_total');
drop trigger if exists trg_zz_season_pause on public.babel_daily;
create trigger trg_zz_season_pause before insert or update on public.babel_daily
  for each row execute function public.season_pause_game_xp('xp');
drop trigger if exists trg_zz_season_pause on public.tribo_stats;
create trigger trg_zz_season_pause before insert or update on public.tribo_stats
  for each row execute function public.season_pause_game_xp('xp');
drop trigger if exists trg_zz_season_pause on public.tribos_player;
create trigger trg_zz_season_pause before insert or update on public.tribos_player
  for each row execute function public.season_pause_game_xp('xp');
drop trigger if exists trg_zz_season_pause on public.soccer_world_players;
create trigger trg_zz_season_pause before insert or update on public.soccer_world_players
  for each row execute function public.season_pause_game_xp('xp');

create or replace function public.season_pause_missions() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if public.season_pause_active()
     and exists (select 1 from public.profiles where id = new.created_by and role = 'leader') then
    raise exception 'A criação de missões está pausada e volta no dia 15 de janeiro.';
  end if;
  return new;
end $$;
drop trigger if exists trg_zz_season_pause_missions on public.missions;
create trigger trg_zz_season_pause_missions before insert on public.missions
  for each row execute function public.season_pause_missions();
