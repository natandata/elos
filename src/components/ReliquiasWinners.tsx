import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { EIcon } from "@/components/EIcon";

/** Parabéns às Relíquias, campeãs do Acampadentro. Só aparece para quem é da tribo. */
export async function ReliquiasWinners({ userId }: { userId: string }) {
  const { data } = await (await createClient()).from("event_members").select("tribe").eq("user_id", userId).maybeSingle();
  if ((data as { tribe?: string } | null)?.tribe !== "reliquias") return null;
  return (
    <section className="mb-4 flex flex-col items-center rounded-3xl bg-[#D93A41] px-5 py-6 text-center text-white">
      <Image src="/evento/brasao-reliquias.webp" alt="Brasão das Relíquias" width={112} height={112} />
      <h2 className="mt-3 text-2xl font-black tracking-tight">Parabéns, Relíquias! <EIcon n="trophy" s={26} /></h2>
      <p className="mt-2 max-w-sm text-sm font-semibold leading-relaxed">Sua tribo venceu o Acampadentro. Essa vitória também é sua!</p>
    </section>
  );
}
