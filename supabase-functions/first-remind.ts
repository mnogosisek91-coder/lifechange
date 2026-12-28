// LifeChange: первое напоминание новичку «сегодня день 1». Supabase -> Edge Functions -> first-remind -> index.ts (Verify JWT выключен).
// Зовёт cron first-remind. Доступ: заголовок x-cron-secret = push_cfg.cron_secret. Кому и что слать, решает first_remind_claim().
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

function srvKey(): string {
  try { const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); const v = k.default || Object.values(k)[0]; if (v) return String(v); } catch (_) { /* старые ключи */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
}
const sb = createClient(Deno.env.get("SUPABASE_URL")!, srvKey(), { auth: { persistSession: false, autoRefreshToken: false } });
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });

type Sub = { id: number; endpoint: string; p256dh: string; auth: string; lang: string };
type Row = { user_id: string; ch_key: string; tg_id: number | null; subs: Sub[] };
const NAME: Record<string, [string, string, string]> = {
  c5_title: ["«Магия утра»", "«Ertalabki sehr»", "“Morning Magic”"], l1_title: ["«Английский язык»", "«Ingliz tili»", "“English”"],
  c13_title: ["«10 страниц в день»", "«Kuniga 10 bet»", "“10 Pages a Day”"], c11_title: ["«Минус сахар»", "«Shakarsiz»", "“Minus Sugar”"],
  c3_title: ["«Брось курить»", "«Chekishni tashlash»", "“Quit Smoking”"], c15_title: ["«Дневник благодарности»", "«Minnatdorchilik kundaligi»", "“Gratitude Journal”"],
};
const name = (k: string, i: 0 | 1 | 2) => (NAME[k] || ["твой челлендж", "chellenjing", "your challenge"])[i];
function msg(k: string, lang: string) {
  if (lang === "uz") return { t: "Bugun 1-kun ⚡", b: `${name(k, 1)} boshlanadi. Uchtagina vazifa, kecha uchquningni yoqqanding.` };
  if (lang === "en") return { t: "Today is day 1 ⚡", b: `${name(k, 2)} starts now. Just three tasks: you lit your spark yesterday.` };
  return { t: "Сегодня день 1 ⚡", b: `Начинаем ${name(k, 0)}. Всего три задания, а искру ты вчера уже зажёг.` };
}

Deno.serve(async (req) => {
  const { data: cr } = await sb.from("push_cfg").select("k,v");
  const cfg: Record<string, string> = Object.fromEntries((cr || []).map((r: { k: string; v: string }) => [r.k, r.v]));
  if (!cfg.cron_secret || req.headers.get("x-cron-secret") !== cfg.cron_secret) return json({ error: "forbidden" }, 401);
  const { data, error } = await sb.rpc("first_remind_claim");
  if (error) return json({ error: error.message }, 500);
  const rows = (data || []) as Row[], token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  webpush.setVapidDetails(cfg.vapid_subject, cfg.vapid_public, cfg.vapid_private);
  let push = 0, tg = 0; const gone: number[] = [], failed: number[] = [];
  for (const r of rows) {
    const path = /^[a-z0-9]+_title$/.test(r.ch_key || "") ? "./?ch=" + r.ch_key : "./";
    for (const s of r.subs || []) {
      const m = msg(r.ch_key, s.lang);
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify({ title: m.t, body: m.b, url: path, tag: "lc-first" }), { TTL: 6 * 3600, urgency: "normal" });
        push++;
      } catch (e) { const c = (e as { statusCode?: number }).statusCode; (c === 404 || c === 410 ? gone : failed).push(s.id); }
    }
    if (r.tg_id && token) {
      const a = msg(r.ch_key, "ru"), z = msg(r.ch_key, "uz");
      const x = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: r.tg_id, text: `${a.t}\n${a.b}\n\n— — —\n\n${z.t}\n${z.b}`, reply_markup: { inline_keyboard: [[{ text: "⚡ Начать · Boshlash", web_app: { url: "https://lifechange.uz/?ch=" + r.ch_key } }]] } }) }).then((q) => q.json()).catch(() => ({ ok: false }));
      if (x.ok) tg++;
    }
  }
  if (gone.length) await sb.rpc("push_gone", { p_ids: gone });
  if (failed.length) await sb.rpc("push_fail", { p_ids: failed });
  return json({ due: rows.length, push, tg, gone: gone.length, failed: failed.length });
});
