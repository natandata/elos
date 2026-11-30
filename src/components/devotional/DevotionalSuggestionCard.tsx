import Link from "next/link";
import { GradientCard } from "@/components/home/GradientCard";
import { createClient } from "@/lib/supabase/server";
import { suggestionFor } from "@/lib/devotionalSuggestions";
import { todayBrasilia } from "@/lib/birthday";
import { EIcon } from "@/components/EIcon";

/** Devocional de 15 minutos, em versão discreta: uma linha fechada; abre para mostrar a liturgia. */
export async function DevotionalSuggestionCard() {
  const today = todayBrasilia();
  const s = suggestionFor(today);
  const supabase = await createClient();
  // o louvor do devocional vem da biblioteca do Spot Cria: uma música diferente por dia, entre as mais recentes
  const { data } = await supabase.from("spot_tracks").select("video_id, title").order("created_at", { ascending: false }).limit(30);
  const praises = ((data ?? []) as { video_id: string; title: string }[]).map((r) => ({ url: `https://www.youtube.com/watch?v=${r.video_id}`, title: r.title }));
  const day = Math.floor(new Date(`${today}T00:00:00Z`).getTime() / 86_400_000);
  const praise = praises.length ? praises[day % praises.length] : null;

  return (
    <GradientCard tone="ocean" ariaLabel="Devocional de 15 minutos">
    <details className="group text-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2">
        <span className="min-w-0 truncate">
          <b><EIcon n="book" s={18} /> Devocional de 15 min</b> <span className="text-[var(--muted)]">· {s.theme} · {s.ref}</span>
        </span>
        <span className="shrink-0 text-xs font-bold text-[var(--accent-strong)] group-open:hidden">ver</span>
      </summary>
      <ol className="mt-2 space-y-1.5 text-xs text-[var(--muted)]">
        <li>
          <b className="text-[var(--ink)]">2 min · <EIcon n="pray" s={16} /> Oração:</b> {s.pray.charAt(0).toLowerCase() + s.pray.slice(1)}.
        </li>
        <li>
          <b className="text-[var(--ink)]">4 min · <EIcon n="music" s={16} /> Louvor:</b>{" "}
          {praise ? (
            <a href={praise.url} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--accent-strong)] underline">
              {praise.title}
            </a>
          ) : (
            "ainda não há músicas no Spot Cria."
          )}
        </li>
        <li>
          <b className="text-[var(--ink)]">7 min · <EIcon n="scroll" s={16} /> {s.ref} (NVI):</b> {s.ask}
        </li>
        <li>
          <b className="text-[var(--ink)]">2 min · <EIcon n="pencil" s={16} /> Oração final:</b> agradeça e escolha uma atitude para hoje.
        </li>
      </ol>
      <Link href="/app/devocional" className="mt-2 block text-xs font-bold text-[var(--accent-strong)]">
        Registrar meu devocional →
      </Link>
    </details>
    </GradientCard>
  );
}
