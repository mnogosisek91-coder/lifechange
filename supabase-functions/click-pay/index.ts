// LifeChange: приём запросов Click (Prepare / Complete) и передача их в базу.
// Вся проверка (подпись, сумма, повторы) — в SQL-функции click_callback; здесь только приём и ответ.
// В настройках функции обязательно выключить «Verify JWT»: Click не присылает токен Supabase.
import { createClient } from "jsr:@supabase/supabase-js@2";

const json = (b: unknown) => new Response(JSON.stringify(b), { headers: { "Content-Type": "application/json; charset=utf-8" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: -8, error_note: "Error in request from click" });
  const p: Record<string, string> = {};
  try {
    const ct = req.headers.get("content-type") || "";
    if (ct.includes("application/json")) {
      const b = await req.json();
      for (const k of Object.keys(b || {})) p[k] = b[k] == null ? "" : String(b[k]);
    } else {
      new URLSearchParams(await req.text()).forEach((v, k) => { p[k] = v; });
    }
  } catch {
    return json({ error: -8, error_note: "Error in request from click" });
  }
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data, error } = await sb.rpc("click_callback", { p });
  if (error) {
    console.error("click_callback", error.message);
    return json({ click_trans_id: Number(p.click_trans_id) || null, merchant_trans_id: p.merchant_trans_id ?? null, error: -7, error_note: "Failed to update user" });
  }
  return json(data);
});
