"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/** Contagem regressiva até a reabertura. Ao chegar em zero, leva a pessoa para o app. */
export function ReopenCountdown({ target }: { target: number }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        window.location.replace("/");
        return;
      }
      setLeft(ms);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const s = left === null ? null : Math.floor(left / 1000);
  const parts = s === null ? null : [
    { v: Math.floor(s / 3600), l: "horas" },
    { v: Math.floor((s % 3600) / 60), l: "minutos" },
    { v: s % 60, l: "segundos" },
  ];

  return (
    <div className="mt-6" role="timer" aria-label="Tempo até o ELOS abrir">
      <div className="flex items-start justify-center gap-2.5">
        {(parts ?? [{ v: 0, l: "horas" }, { v: 0, l: "minutos" }, { v: 0, l: "segundos" }]).map((p) => (
          <div key={p.l} className="w-[84px] rounded-2xl bg-[var(--card)] py-3 shadow-[0_1px_2px_rgb(16_16_24/0.06)]">
            <p className="text-4xl font-extrabold tabular-nums leading-none tracking-tight text-[var(--ink)]">{parts ? pad(p.v) : "--"}</p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">{p.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
