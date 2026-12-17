-- Destaques do ELOS: zera ofensiva de devocional e minutos de Biblia as 23h59 BRT de 17/12/2026 (02h59 UTC de 18/12).
-- O Elo em pontuacao ja esta em 0 (XP zerado). Guarda copia em archive_2026.

create or replace function public.season_2027_reset_highlights()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if now() < timestamptz '2026-12-18 02:59:00+00' then return; end if;
  if to_regclass('archive_2026.highlights_devotional_2026') is not null then return; end if;

  create table archive_2026.highlights_devotional_2026 as
    select id, full_name, devotional_streak, devotional_streak_date from public.profiles where devotional_streak > 0;
  create table archive_2026.highlights_bible_reading_2026 as
    select * from public.bible_reading_daily;

  update public.profiles set devotional_streak = 0 where devotional_streak <> 0;
  delete from public.bible_reading_daily where day <= date '2026-12-17';

  begin
    perform cron.unschedule('season-2027-highlights-reset');
  exception when others then null;
  end;
end $$;

revoke all on function public.season_2027_reset_highlights() from public, anon, authenticated;

select cron.schedule('season-2027-highlights-reset', '59 2 18 12 *', $$select public.season_2027_reset_highlights()$$);
