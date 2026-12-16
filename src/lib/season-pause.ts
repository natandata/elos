/** Até 15/01/2027 00h (Brasília): crias não ganham XP e líderes não criam missões. A trava real está no banco (migration 0253). */
export const SEASON_PAUSE_END = Date.UTC(2027, 0, 15, 3, 0, 0);

export function isSeasonPause(now = Date.now()): boolean {
  return now < SEASON_PAUSE_END;
}

export const LEADER_MISSIONS_PAUSED = "A criação de missões está pausada e volta no dia 15 de janeiro.";
