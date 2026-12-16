const SPARKS = [
  { left: "12%", top: "18%", size: 10, delay: 0 },
  { left: "82%", top: "12%", size: 14, delay: 0.9 },
  { left: "22%", top: "72%", size: 12, delay: 1.7 },
  { left: "76%", top: "66%", size: 9, delay: 2.4 },
  { left: "50%", top: "6%", size: 8, delay: 3.1 },
];

export function LojaEmBreve() {
  return (
    <div className="loja-breve card relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <style>{`
        .loja-breve .glow { animation: loja-glow 6s ease-in-out infinite; }
        .loja-breve .bag { animation: loja-float 4s ease-in-out infinite; }
        .loja-breve .shadow-dot { animation: loja-shadow 4s ease-in-out infinite; }
        .loja-breve .spark { animation: loja-twinkle 3.6s ease-in-out infinite; }
        @keyframes loja-float { 0%,100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-12px) rotate(2deg); } }
        @keyframes loja-shadow { 0%,100% { transform: scaleX(1); opacity: .22; } 50% { transform: scaleX(.78); opacity: .12; } }
        @keyframes loja-glow { 0%,100% { transform: scale(1); opacity: .28; } 50% { transform: scale(1.15); opacity: .42; } }
        @keyframes loja-twinkle { 0%,100% { transform: scale(.6); opacity: .15; } 50% { transform: scale(1); opacity: .75; } }
        @media (prefers-reduced-motion: reduce) { .loja-breve * { animation: none !important; } }
      `}</style>

      <div
        aria-hidden
        className="glow pointer-events-none absolute h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--brand, #7c3aed)" }}
      />
      {SPARKS.map((s, i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 24 24"
          className="spark pointer-events-none absolute"
          style={{ left: s.left, top: s.top, width: s.size * 2, height: s.size * 2, animationDelay: `${s.delay}s`, color: "var(--brand, #7c3aed)" }}
        >
          <path fill="currentColor" d="M12 0c1 6.5 5.5 11 12 12-6.500 1-11 5.500-12 12-1-6.500-5.500-11-12-12C6.500 11 11 6.500 12 0Z" />
        </svg>
      ))}

      <div aria-hidden className="bag relative">
        <svg viewBox="0 0 120 132" className="h-36 w-36">
          <defs>
            <linearGradient id="loja-bag" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="1" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
          <path d="M38 46V32a22 22 0 0 1 44 0v14" fill="none" stroke="#5b21b6" strokeWidth="7" strokeLinecap="round" />
          <rect x="14" y="38" width="92" height="88" rx="24" fill="url(#loja-bag)" />
          <path d="M60 58c3 15 9 21 24 24-15 3-21 9-24 24-3-15-9-21-24-24 15-3 21-9 24-24Z" fill="#fff" />
        </svg>
      </div>
      <div aria-hidden className="shadow-dot mt-2 h-3 w-24 rounded-full bg-black opacity-20 blur-sm" />

      <h2 className="relative mt-8 text-2xl font-extrabold tracking-tight">Itens especiais em breve</h2>
      <p className="relative mt-2 max-w-xs text-sm text-[var(--muted)]">
        Estamos preparando coisas especiais para os CRIA. Fica de olho!
      </p>
    </div>
  );
}
