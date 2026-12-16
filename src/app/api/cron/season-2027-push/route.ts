import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendPushToUsers } from "@/lib/push-server";

export const dynamic = "force-dynamic";

// One-shot route: removed right after the push is sent.
export async function POST(request: NextRequest) {
  const hash = createHash("sha256").update(request.headers.get("x-token") ?? "").digest("hex");
  if (hash !== "17a90d2c20a2a6146476e6518c34f9479867ff0f67ba1feadc44bebe7842df32") return NextResponse.json({ error: "no" }, { status: 401 });
  if (!process.env.VAPID_PRIVATE_KEY) return NextResponse.json({ error: "no vapid" }, { status: 503 });
  const supabase = createAdminClient();
  if (!supabase) return NextResponse.json({ error: "no service role" }, { status: 503 });

  const { data, error } = await supabase
    .from("profiles")
    .select("id")
    .in("role", ["cria", "leader"])
    .eq("approved", true)
    .eq("is_test_account", false);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const ids = (data ?? []).map((p) => p.id as string);
  const subs = await supabase.rpc("push_subscriptions_for", { p_user_ids: ids });
  if (subs.error) return NextResponse.json({ error: subs.error.message }, { status: 500 });

  await sendPushToUsers(
    ids,
    {
      title: "🏁 Começou a Temporada 2027!",
      body: "Todo mundo voltou pro zero e larga do mesmo lugar. Bora fazer os primeiros pontos?",
      url: "/app",
    },
    supabase,
  );
  return NextResponse.json({ ok: true, people: ids.length, devices: (subs.data ?? []).length });
}
