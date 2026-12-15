import type { Metadata } from "next";
import Link from "next/link";
import { ReopenCountdown } from "@/components/ReopenCountdown";
import { MAINTENANCE_END_AT } from "@/lib/maintenance";

export const metadata: Metadata = { title: "ELOS em manutenção", robots: { index: false } };

/** Tela de manutenção: no lugar do login enquanto o app está fechado (só o admin entra, por /admin-access). Não depende do banco. */
export default function ManutencaoPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[var(--bg)] px-6 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)] text-3xl font-black text-[var(--accent-ink)]">E</div>
      <h1 className="text-3xl font-black tracking-tight text-[var(--ink)]">ELOS em manutenção</h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
        O aplicativo está fechado para manutenção. <strong>Voltamos hoje, dia 15 de dezembro, às 22h.</strong> Obrigado pela compreensão e por fazer parte do ELOS.
      </p>
      <ReopenCountdown target={MAINTENANCE_END_AT} />
      <Link href="/admin-access" className="mt-10 text-xs font-medium text-[var(--muted)] underline underline-offset-4">
        Acesso do administrador
      </Link>
    </main>
  );
}
