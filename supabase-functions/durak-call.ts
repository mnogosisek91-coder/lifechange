// LifeChange: зов в «Дурака». Supabase -> Edge Functions -> durak-call -> index.ts. «Verify JWT» выключить: доступ по заголовку x-cron-secret.
// Вызывает SQL-функция durak_call (pg_net), тело {"id": номер вызова}. Сначала пуш, если ни один не дошёл — Telegram-бот.
import webpush from "npm:web-push@3.6.7";

const URL_ = Deno.env.get("SUPABASE_URL")!;
function srvKey(): string {
  try { const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); const v = k.default || Object.values(k)[0]; if (v) return String(v); } catch (_) { /* старые ключи */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
}
const KEY = srvKey();
async function db(path: string, init: RequestInit = {}) {
  const h: Record<string, string> = { apikey: KEY, "Content-Type": "application/json" };
  if (KEY.startsWith("eyJ")) h.Authorization = "Bearer " + KEY; // новые секретные ключи передаются только в apikey
  const r = await fetch(URL_ + "/rest/v1/" + path, { ...init, headers: h });
  const t = await r.text();
  if (!r.ok) throw new Error(path + " " + r.status + " " + t.slice(0, 200));
  return t ? JSON.parse(t) : null;
}
const rpc = (f: string, b: unknown) => db("rpc/" + f, { method: "POST", body: JSON.stringify(b) });
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });

type L = "ru" | "uz" | "en";
const ST: Record<L, string[]> = {
  ru: ["20 отжиманий", "моет посуду", "час без телефона", "прогулка 20 минут"],
  uz: ["20 marta otjimaniye", "idish yuvadi", "1 soat telefonsiz", "20 daqiqa sayr"],
  en: ["20 push-ups", "washes the dishes", "an hour without a phone", "a 20-minute walk"],
};
const T: Record<L, (n: string, s: number) => { t: string; b: string }> = {
  ru: (n, s) => ({ t: `${n} зовёт в дурака 🃏`, b: `Проигравший: ${ST.ru[s]}. Садись, пока место свободно.` }),
  uz: (n, s) => ({ t: `${n} durakka chaqiryapti 🃏`, b: `Yutqazgan: ${ST.uz[s]}. Joy bo'sh ekan, o'tir.` }),
  en: (n, s) => ({ t: `${n} challenges you to Durak 🃏`, b: `The loser: ${ST.en[s]}. Take a seat while it is free.` }),
};
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));

Deno.serve(async (req) => {
  try {
    const rows = (await db("push_cfg?select=k,v")) as { k: string; v: string }[];
    const cfg = Object.fromEntries(rows.map((r) => [r.k, r.v]));
    if (!cfg.cron_secret || req.headers.get("x-cron-secret") !== cfg.cron_secret) return json({ error: "forbidden" }, 401);
    const id = Number((await req.json().catch(() => ({}))).id);
    if (!Number.isInteger(id)) return json({ error: "bad_id" }, 400);
    const c = await rpc("durak_call_take", { p_id: id });
    if (!c) return json({ skip: true });
    const st = Math.min(3, Math.max(0, Number(c.stake) || 0));
    const link = (l: string) => "/durak/?r=" + c.room + "&l=" + l;

    webpush.setVapidDetails(cfg.vapid_subject, cfg.vapid_public, cfg.vapid_private);
    let ok = 0;
    const gone: number[] = [], failed: number[] = [];
    await Promise.all(c.subs.map(async (s: { id: number; endpoint: string; p256dh: string; auth: string; lang: string }) => {
      const l = (["ru", "uz", "en"].includes(s.lang) ? s.lang : "ru") as L, m = T[l](c.name, st);
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
          JSON.stringify({ title: m.t, body: m.b, url: link(l), tag: "lc-durak" }), { TTL: 900, urgency: "high" });
        ok++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) gone.push(s.id); else failed.push(s.id);
      }
    }));
    if (gone.length) await rpc("push_gone", { p_ids: gone }).catch(() => {});
    if (failed.length) await rpc("push_fail", { p_ids: failed }).catch(() => {});

    let via = ok ? "push" : "none";
    const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
    if (!ok && c.tg && token) {
      const r = T.ru(c.name, st), u = T.uz(c.name, st);
      const x = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: c.tg, parse_mode: "HTML", text: `<b>${esc(r.t)}</b>\n${r.b}\n\n<b>${esc(u.t)}</b>\n${u.b}`,
          reply_markup: { inline_keyboard: [[{ text: "Сесть за стол · Stolga o'tirish", web_app: { url: "https://lifechange.uz" + link("ru") } }]] } }),
      }).then((q) => q.json()).catch(() => ({ ok: false }));
      if (x.ok) via = "tg";
    }
    await rpc("durak_call_done", { p_id: id, p_via: via }).catch(() => {});
    return json({ via, push: ok, gone: gone.length, failed: failed.length });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
