// LifeChange: пуши «По моим следам» хозяину сертификата. Supabase -> Edge Functions -> cert-walk -> index.ts (Verify JWT выключен).
// Зовёт cron cert-walk. Доступ: заголовок x-cron-secret = push_cfg.cron_secret. Кому и что слать, решает cert_walk_claim().
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

function srvKey(): string {
  try { const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); const v = k.default || Object.values(k)[0]; if (v) return String(v); } catch (_) { /* старые ключи */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
}
const sb = createClient(Deno.env.get("SUPABASE_URL")!, srvKey(), { auth: { persistSession: false, autoRefreshToken: false } });
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });

type Sub = { id: number; endpoint: string; p256dh: string; auth: string; lang: string };
type Row = { name: string; kind: string; n: number; left_n: number; tg_id: number | null; subs: Sub[] };
const ot = (k: number) => k + " " + (k % 10 === 1 && k % 100 !== 11 ? "отчёт" : k % 10 > 1 && k % 10 < 5 && (k % 100 < 11 || k % 100 > 14) ? "отчёта" : "отчётов");

function msg(r: Row, lang: string): { t: string; b: string } {
  const w = r.name, n = r.n, k = r.left_n;
  if (lang === "uz") return ({
    s1: { t: `👣 ${w}: izingizdan birinchi hisobot`, b: `Sizga +300 uchqun. Yarmigacha ${k} ta hisobot qoldi, u yerda yana +600.` },
    go: { t: `👣 ${w}: ${n}-hisobot topshirildi`, b: `Yarmigacha ${k} ta hisobot qoldi va sizga +600 uchqun. Qo'llab-quvvatlang.` },
    s2: { t: `👣 ${w}: yo'lning yarmi`, b: `Sizga +600 uchqun. Sertifikatgacha ${k} ta hisobot qoldi.` },
    near: { t: `👣 ${w}: marra yaqin`, b: `${k} ta hisobot qoldi va sizga +1 000 uchqun va 500 qimmatbaho tosh.` },
    s3: { t: `👣 ${w}: sertifikat olindi!`, b: "Sizga +1 000 uchqun va 500 qimmatbaho tosh." },
    pro: { t: "👑 Sizga bir oylik PRO", b: "Izingizdan uch kishi oxirigacha yetdi. PRO yoqildi." },
    quiet: { t: `👣 ${w}: ikkinchi kun hisobotsiz`, b: "Yo'lni tashlab qo'ymasidan yozing." },
  } as Record<string, { t: string; b: string }>)[r.kind];
  if (lang === "en") return ({
    s1: { t: `👣 ${w}: first report in your footsteps`, b: `+300 sparks for you. ${k} more reports to the middle, +600 there.` },
    go: { t: `👣 ${w}: report no. ${n} is in`, b: `${k} more to the middle and +600 sparks for you. Cheer them on.` },
    s2: { t: `👣 ${w}: halfway there`, b: `+600 sparks for you. ${k} more reports to the certificate.` },
    near: { t: `👣 ${w}: the finish is close`, b: `${k} more reports: +1,000 sparks and 500 gems for you.` },
    s3: { t: `👣 ${w}: certificate earned!`, b: "+1,000 sparks and 500 gems for you." },
    pro: { t: "👑 A month of PRO for you", b: "Three people reached the end in your footsteps. PRO is on." },
    quiet: { t: `👣 ${w}: second day without a report`, b: "Send a message before the path is dropped." },
  } as Record<string, { t: string; b: string }>)[r.kind];
  return ({
    s1: { t: `👣 ${w}: первый отчёт по твоим следам`, b: `Тебе +300 искр. До середины ${ot(k)}, там ещё +600.` },
    go: { t: `👣 ${w}: сдан ${n}-й отчёт`, b: `Ещё ${ot(k)}, и тебе +600 искр. Поддержи.` },
    s2: { t: `👣 ${w}: половина пути`, b: `Тебе +600 искр. До сертификата ${ot(k)}.` },
    near: { t: `👣 ${w}: финиш рядом`, b: `Ещё ${ot(k)}, и тебе +1 000 искр и 500 самоцветов.` },
    s3: { t: `👣 ${w}: сертификат получен!`, b: "Тебе +1 000 искр и 500 самоцветов." },
    pro: { t: "👑 Тебе месяц PRO", b: "Трое дошли до конца по твоим следам. PRO уже включён." },
    quiet: { t: `👣 ${w}: второй день без отчёта`, b: "Напиши, пока путь не брошен." },
  } as Record<string, { t: string; b: string }>)[r.kind];
}

Deno.serve(async (req) => {
  const { data: cr } = await sb.from("push_cfg").select("k,v");
  const cfg: Record<string, string> = Object.fromEntries((cr || []).map((r: { k: string; v: string }) => [r.k, r.v]));
  if (!cfg.cron_secret || req.headers.get("x-cron-secret") !== cfg.cron_secret) return json({ error: "forbidden" }, 401);
  const { data, error } = await sb.rpc("cert_walk_claim");
  if (error) return json({ error: error.message }, 500);
  const rows = (data || []) as Row[], token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  webpush.setVapidDetails(cfg.vapid_subject, cfg.vapid_public, cfg.vapid_private);
  let push = 0, tg = 0; const gone: number[] = [], failed: number[] = [];
  for (const r of rows) {
    for (const s of r.subs || []) {
      const m = msg(r, s.lang);
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify({ title: m.t, body: m.b, url: "./?tab=profile", tag: "lc-walk-" + r.kind }), { TTL: 12 * 3600, urgency: "normal" });
        push++;
      } catch (e) { const c = (e as { statusCode?: number }).statusCode; (c === 404 || c === 410 ? gone : failed).push(s.id); }
    }
    if (r.tg_id && token) {
      const a = msg(r, "ru"), z = msg(r, "uz");
      const x = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: r.tg_id, text: `${a.t}\n${a.b}\n\n— — —\n\n${z.t}\n${z.b}`, reply_markup: { inline_keyboard: [[{ text: "👣 Открыть · Ochish", web_app: { url: "https://lifechange.uz/?tab=profile" } }]] } }) }).then((q) => q.json()).catch(() => ({ ok: false }));
      if (x.ok) tg++;
    }
  }
  if (gone.length) await sb.rpc("push_gone", { p_ids: gone });
  if (failed.length) await sb.rpc("push_fail", { p_ids: failed });
  return json({ due: rows.length, push, tg, gone: gone.length, failed: failed.length });
});
