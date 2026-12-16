import { Card, EmptyState, PageHeader } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

type Details = {
  arena?: { trophies?: number; wins?: number } | null;
  game_plays?: { score_total?: number } | null;
};

type Row = {
  user_id: string;
  full_name: string | null;
  role: string | null;
  elo_name: string | null;
  xp: number;
  coins: number;
  devotional_streak: number;
  details: Details;
};

type EloRow = { elo_id: string; name: string | null; bonus_xp: number; members_xp: number };

const n = (v: number | null | undefined) => (v ?? 0).toLocaleString("pt-BR");

export default async function Pontuacao2026Page() {
  await requireRole("admin");
  const supabase = await createClient();
  const [scores, elos] = await Promise.all([
    supabase
      .from("season_2026_scores")
      .select("user_id, full_name, role, elo_name, xp, coins, devotional_streak, details")
      .eq("is_test_account", false)
      .neq("role", "admin")
      .order("xp", { ascending: false }),
    supabase.from("season_2026_elos").select("elo_id, name, bonus_xp, members_xp"),
  ]);
  const rows = (scores.data ?? []) as Row[];
  const teams = ((elos.data ?? []) as EloRow[]).sort(
    (a, b) => b.members_xp + b.bonus_xp - (a.members_xp + a.bonus_xp),
  );

  return (
    <div>
      <PageHeader title="Pontuação 2026" subtitle="O placar final da temporada, visível só para o admin." />
      {scores.error || elos.error ? (
        <EmptyState>Não foi possível carregar o placar.</EmptyState>
      ) : rows.length === 0 ? (
        <EmptyState>O placar será salvo aqui à meia-noite de 18 de dezembro, antes de tudo zerar.</EmptyState>
      ) : (
        <div className="space-y-4">
          <Card>
            <h2 className="mb-3 text-lg font-bold">Elos</h2>
            <ol className="space-y-2">
              {teams.map((t, i) => (
                <li key={t.elo_id} className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate">
                    {i + 1}. {t.name}
                  </span>
                  <span className="shrink-0 text-sm font-bold">
                    {n(t.members_xp + t.bonus_xp)} XP
                    <span className="ml-1 font-normal text-[var(--muted)]">(bônus {n(t.bonus_xp)})</span>
                  </span>
                </li>
              ))}
            </ol>
          </Card>
          <Card>
            <h2 className="mb-3 text-lg font-bold">Pessoas</h2>
            <ol className="divide-y divide-[var(--border)]">
              {rows.map((r, i) => (
                <li key={r.user_id} className="py-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0 truncate">
                      {i + 1}. {r.full_name}
                    </span>
                    <span className="shrink-0 text-sm font-bold">{n(r.xp)} XP</span>
                  </div>
                  <div className="text-xs text-[var(--muted)]">
                    {[
                      r.elo_name,
                      r.role === "leader" ? "líder" : null,
                      `${n(r.coins)} moedas`,
                      `ofensiva devocional ${n(r.devotional_streak)}`,
                      `${n(r.details?.arena?.trophies)} troféus`,
                      `${n(r.details?.arena?.wins)} vitórias na Arena`,
                      `${n(r.details?.game_plays?.score_total)} pts nos jogos`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      )}
    </div>
  );
}
