import { createClient } from "@/lib/supabase/server";
import { ChampionsView } from "./ChampionsView";

// Premiados de 2026 (fixos: os destaques mudam com o tempo, o prêmio não).
const ELO_ID = "b433b6ef-d2a2-4514-b32a-ad10d26b8256"; // Elo Feminino 12–13
const DEVOTIONAL_ID = "89e1fa70-3d08-4ff4-b923-6c1af5867238";
const BIBLE_ID = "a9ae85f7-1560-4a4c-b6e5-f23c427a75e1";

/** Parabéns aos premiados com gratuidade nos eventos de 2027. Todos veem; quem ganhou recebe o recado em primeira pessoa. */
export async function ChampionsCard() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  const id = auth.user?.id;
  if (!id) return null;
  const { data } = await supabase.from("profiles").select("elo_id, role").eq("id", id).maybeSingle();
  const me = data as { elo_id: string | null; role: string } | null;
  const won = id === DEVOTIONAL_ID || id === BIBLE_ID || (me?.elo_id === ELO_ID && (me.role === "cria" || me.role === "leader"));
  return <ChampionsView won={won} />;
}
