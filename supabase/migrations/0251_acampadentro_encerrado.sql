-- Acampadentro encerrado: as Relíquias venceram. O app mostra só os parabéns para quem é da tribo.
-- Cada pessoa lê a própria linha (a leitura geral de event_members só valia durante o evento).
drop policy if exists event_members_read_own on public.event_members;
create policy event_members_read_own on public.event_members for select to authenticated using (user_id = auth.uid());
-- quem entrar depois não é mais colocado em tribo (senão ganharia os parabéns sem ter participado)
drop trigger if exists event_assign on public.profiles;
-- o tema e os dados do evento deixam de ser servidos
update public.event_settings set active = false where id = true;
