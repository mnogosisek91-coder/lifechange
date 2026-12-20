// LifeChange: утренний гороскоп в Telegram. Supabase -> Edge Functions -> horo-morning -> файл index.ts
// Запускается cron-задачей horo-morning в 08:00 по Ташкенту (03:00 UTC). Пишет тем, кто включил
// «Утренний гороскоп в Telegram» в разделе «Гороскоп» и вошёл через Telegram. Не чаще раза в день (horo_morning_log).
// Тексты и расчёты берутся с сайта (goroskop/engine.js и content.js) — те же, что видит человек в разделе.
// Доступ: заголовок x-cron-secret = push_cfg.cron_secret. Проверка без отправки: POST ?dry=1 с тем же заголовком.

import * as Astronomy from 'npm:astronomy-engine@2.1.19'

const SITE = 'https://lifechange.uz'

type Due = {
  user_id: string; tg_id: number; name: string | null; y: number; m: number; d: number; hh: number | null; mm: number | null
  lat: number | null; lon: number | null; tz: string | null; off_min: number | null; sun: number; lang: string; challenges: string[] | null
}

// deno-lint-ignore no-explicit-any
let LIB: { H: any; C: any } | null = null
async function lib() {
  if (LIB) return LIB
  ;(globalThis as any).Astronomy = Astronomy
  const v = Date.now() // берём свежие файлы с сайта
  const eng = await fetch(SITE + '/goroskop/engine.js?b=' + v).then((r) => r.text())
  const con = await fetch(SITE + '/goroskop/content.js?b=' + v).then((r) => r.text())
  ;(0, eval)(eng)
  ;(0, eval)(con + '\n;globalThis.HC = HC;')
  LIB = { H: (globalThis as any).LCHoro, C: (globalThis as any).HC }
  return LIB
}

const esc = (s: string) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const pad = (n: number) => (n < 10 ? '0' : '') + n

// deno-lint-ignore no-explicit-any
export function buildText(H: any, C: any, u: Due, now: Date) {
  const I = u.lang === 'uz' ? 1 : 0
  const t = (p: string[]) => esc(p[I] || p[0])
  const loc = new Date(now.getTime() + 5 * 3600000)
  const td = { y: loc.getUTCFullYear(), m: loc.getUTCMonth() + 1, d: loc.getUTCDate(), n: Math.floor(loc.getTime() / 86400000) }
  const place = u.tz ? { tz: u.tz, lat: u.lat ?? 41.31, lon: u.lon ?? 69.28 } : { off: u.off_min ?? 300, lat: u.lat ?? 41.31, lon: u.lon ?? 69.28 }
  const ch = H.chart({ y: u.y, m: u.m, d: u.d, hh: u.hh, mm: u.mm, place })
  const s = ch.sun
  const D = C.daily(H, { y: u.y, m: u.m, d: u.d, sun: s, moon: ch.moon, asc: ch.asc, userCh: u.challenges || [], td })
  const lun = H.lunar(now)
  const S = C.SIGN[s]
  const ld = I ? `Oy taqvimi: ${lun.day}-kun` : `${lun.day}-й лунный день`
  const head = I ? 'Shaxsan sen uchun' : 'Лично для тебя'
  const task = I ? 'Mini-topshiriq' : 'Мини-задание'
  const power = I ? 'Superkuch' : 'Суперсила'
  const mean = I ? 'Sen uchun bu degani:' : 'А для тебя это значит:'
  const off = I ? "O'chirish — sayt «Munajjimnoma» bo'limida." : 'Выключить можно в разделе «Гороскоп» на сайте.'
  const text =
    `☀️ <b>${t(S.n)} · ${pad(td.d)}.${pad(td.m)}</b>\n` +
    `<i>${head}${u.name ? ', ' + esc(u.name) : ''}</i>\n\n` +
    `${t(D.th)}\n\n` +
    `📝 <b>${task}:</b> ${t(D.tk)}\n` +
    `⚡ ${power}: ${t(S.power)}\n\n` +
    `🌙 ${t(C.MD[D.ms])}\n` +
    `🌔 ${ld} · ${t(C.PH[lun.phase])}. ${t(C.LD[lun.day - 1])}\n` +
    `💫 <i>${mean}</i> ${t(D.acc)}\n\n` +
    `<i>${t(C.MOTTO)}</i>\n<i>${off}</i>`
  const btn = I ? '✅ Belgilash va uchqun olish' : '✅ Отметить и забрать искры'
  return { text, button: { text: btn, web_app: { url: `${SITE}/goroskop/?lang=${I ? 'uz' : 'ru'}` } } }
}

async function tg(token: string, method: string, body: unknown) {
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  })
  return await r.json().catch(() => ({ ok: false }))
}

function db(path: string, init: RequestInit = {}) {
  const url = Deno.env.get('SUPABASE_URL')!
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  return fetch(url + '/rest/v1/' + path, {
    ...init,
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', ...(init.headers || {}) },
  })
}

if (typeof Deno !== 'undefined' && Deno.serve) Deno.serve(async (req) => {
  try {
    const token = Deno.env.get('TELEGRAM_BOT_TOKEN')
    if (!token) return new Response('no_bot_token', { status: 500 })
    const cfg = await db('push_cfg?select=v&k=eq.cron_secret').then((r) => r.json()).catch(() => [])
    const secret = cfg?.[0]?.v
    if (!secret || req.headers.get('x-cron-secret') !== secret) return new Response('forbidden', { status: 403 })

    const dry = new URL(req.url).searchParams.get('dry') === '1'
    const due: Due[] = await db('rpc/horo_morning_due', { method: 'POST', body: '{}' }).then((r) => r.json())
    if (!Array.isArray(due)) return new Response(JSON.stringify({ error: due }), { status: 500 })
    const { H, C } = await lib()
    const now = new Date()
    if (dry) {
      return new Response(JSON.stringify({ dry: true, count: due.length, sample: due.slice(0, 3).map((u) => buildText(H, C, u, now).text) }), { headers: { 'Content-Type': 'application/json' } })
    }
    const today = new Date(now.getTime() + 5 * 3600 * 1000).toISOString().slice(0, 10)
    let sent = 0, failed = 0
    for (const u of due) {
      // сначала журнал: повторный запуск в тот же день второй раз не шлёт
      const ins = await db('horo_morning_log?on_conflict=user_id,day', {
        method: 'POST',
        headers: { Prefer: 'resolution=ignore-duplicates,return=representation' },
        body: JSON.stringify({ user_id: u.user_id, day: today }),
      }).then((r) => r.json()).catch(() => [])
      if (!Array.isArray(ins) || ins.length === 0) continue
      let msg
      try { msg = buildText(H, C, u, now) } catch (_e) { failed++; continue }
      const r = await tg(token, 'sendMessage', {
        chat_id: u.tg_id, text: msg.text, parse_mode: 'HTML', reply_markup: { inline_keyboard: [[msg.button]] },
      })
      if (r.ok) sent++; else failed++
      await new Promise((res) => setTimeout(res, 40)) // мягко к лимитам Telegram
    }
    return new Response(JSON.stringify({ ok: true, due: due.length, sent, failed }), { headers: { 'Content-Type': 'application/json' } })
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 })
  }
})
