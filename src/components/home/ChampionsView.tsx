const WINNERS = [
  { icon: "🏆", title: "Elo Feminino 12–13", reason: "1º lugar em pontuação · todas do Elo" },
  { icon: "🔥", title: "Laysa S.", reason: "Maior ofensiva de devocional" },
  { icon: "📖", title: "Gabriel M.", reason: "Mais minutos lendo a Bíblia" },
];

export function ChampionsView({ won }: { won: boolean }) {
  return (
    <section className="mb-5 rounded-3xl px-4 py-5 text-[#3a2600]" style={{ background: "linear-gradient(135deg, #fff1b0, #ffcf4d)" }} aria-label="Premiados de 2026">
      <div className="text-center">
        <p className="text-3xl" aria-hidden>🎉</p>
        <h2 className="mt-1 text-2xl font-black tracking-tight">{won ? "Parabéns, você ganhou!" : "Parabéns aos campeões!"}</h2>
        <p className="mt-2 inline-block rounded-full bg-[#3a2600] px-4 py-1.5 text-sm font-black text-[#ffe27a]">🎟️ Gratuidade em todos os eventos de 2027</p>
      </div>
      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
        {WINNERS.map((w) => (
          <li key={w.title} className="flex items-center gap-3 rounded-2xl bg-white/70 p-3">
            <span className="text-2xl" aria-hidden>{w.icon}</span>
            <span className="min-w-0">
              <span className="block text-base font-black leading-tight">{w.title}</span>
              <span className="block text-xs font-semibold text-[#6b4d0a]">{w.reason}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
