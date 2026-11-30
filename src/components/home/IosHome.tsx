import Link from "next/link";
import { XpBar } from "@/components/XpBar";
import { formatXp } from "@/lib/types";

// Peças do Início com a linguagem visual "Apple": título grande, destaque único em gradiente e listas agrupadas.
// As cores são as do próprio acesso (--accent e derivadas).

const PATHS = {
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  book: <path d="M12 6C10 4 7 4 3 5v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zM12 6v14" />,
  help: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m5.6 5.6 3.6 3.6m5.6 5.6 3.6 3.6m0-12.8-3.6 3.6m-5.6 5.6-3.6 3.6" /></>,
  chev: <path d="m9 5 7 7-7 7" />,
};

function Icon({ name, size = 22 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[name]}
    </svg>
  );
}

export function IosTitle({ title }: { title: string }) {
  const date = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "long", day: "numeric", month: "long" });
  return (
    <header className="mb-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{date}</p>
      <h1 className="text-[34px] font-extrabold leading-tight tracking-tight">{title}</h1>
    </header>
  );
}

export function IosProgress({ xp, position, eloName, available, awaiting }: { xp: number; position: number; eloName: string; available: number; awaiting: number }) {
  const stats = [
    { icon: "target" as const, value: available, label: "missões disponíveis" },
    { icon: "clock" as const, value: awaiting, label: "aguardando aprovação" },
  ];
  return (
    <section className="mb-5">
      <div data-tour="xp-card" className="rounded-3xl p-5 text-[var(--accent-ink)]" style={{ background: "linear-gradient(160deg, var(--accent), color-mix(in srgb, var(--accent) 62%, var(--accent-strong)))" }}>
        <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">Seu progresso</p>
        <p className="mt-0.5 text-[38px] font-extrabold leading-tight tracking-tight tabular-nums">{formatXp(xp)} XP</p>
        <div className="mt-2">
          <XpBar xp={xp} tone="onAccent" />
        </div>
        <p className="mt-2 text-sm font-semibold opacity-90">{position > 0 ? `#${position} no ${eloName}` : eloName}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <Link key={s.label} href="/app/cria/missoes" className="card p-4 transition active:scale-[0.98]">
            <span className="text-[var(--accent-strong)]">
              <Icon name={s.icon} />
            </span>
            <p className="mt-1 text-[28px] font-bold leading-tight tracking-tight tabular-nums">{s.value}</p>
            <p className="text-[13px] text-[var(--muted)]">{s.label}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function IosToday() {
  const rows = [
    { href: "/app/devocional", icon: "book" as const, color: "var(--accent)", ink: "var(--accent-ink)", title: "Meu devocional", sub: "Separe um tempo hoje" },
    { href: "/app/cria/missoes", icon: "target" as const, color: "#34c759", ink: "#fff", title: "Missões", sub: "Veja o que falta fazer" },
    { href: "/app/chat/ajuda", icon: "help" as const, color: "#ff9500", ink: "#fff", title: "Preciso de ajuda", sub: "Falar com meu líder" },
  ];
  return (
    <section className="mb-5">
      <h2 className="mb-2 px-1 text-[21px] font-bold">Hoje</h2>
      <div className="card overflow-hidden">
        {rows.map((r, i) => (
          <Link key={r.href} href={r.href} className="flex items-center gap-3 pl-4 transition active:bg-[var(--accent-soft)]">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px]" style={{ background: r.color, color: r.ink }}>
              <Icon name={r.icon} size={19} />
            </span>
            <span className={`flex min-w-0 flex-1 items-center gap-3 py-2.5 pr-4 ${i ? "border-t border-[var(--line)]" : ""}`}>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold">{r.title}</span>
                <span className="block text-[13px] text-[var(--muted)]">{r.sub}</span>
              </span>
              <span className="text-[var(--muted)] opacity-60">
                <Icon name="chev" size={16} />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
