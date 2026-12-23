// LifeChange: вечернее напоминание в Telegram «стрик под угрозой». Supabase -> Edge Functions -> tg-remind -> файл index.ts
// Запускается cron-задачей tg-remind (21:00 по Ташкенту). Пишет тем, у кого есть Telegram, идёт стрик (вчера отчёт или заморозка),
// а сегодня отчёта ещё нет. Не чаще одного раза в день (таблица tg_remind_log). Выключается командой /stop в боте.
// Плюс сертификаты (tg_cert_due): строка «до сертификата N отчётов» в напоминании, а если отчёт сдан и осталось 3, отдельное сообщение.
// Доступ: заголовок x-cron-secret = push_cfg.cron_secret (тот же секрет, что у push-send).
// Проверка без отправки: POST ?dry=1 с тем же заголовком.

const SITE = 'https://lifechange.uz'

async function tg(token: string, method: string, body: unknown) {
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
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

type Cert = { user_id: string; tg_id: number; cert_left: number; tier: 'b' | 's' | 'g'; done_today: boolean }
const CERT_RU = { b: 'Коготь дракона', s: 'Взгляд дракона', g: 'Лик дракона' }, CERT_UZ = { b: 'Ajdaho tirnog\'i', s: 'Ajdaho nigohi', g: 'Ajdaho chehrasi' }
const certRu = (c: Cert) => `📜 До сертификата «${CERT_RU[c.tier]}»: <b>${c.cert_left} ${c.cert_left === 1 ? 'отчёт' : 'отчёта'}</b>.`
const certUz = (c: Cert) => `📜 «${CERT_UZ[c.tier]}» sertifikatigacha: <b>${c.cert_left} ta hisobot</b>.`

// отчёт сегодня уже сдан, а до сертификата осталось ровно 3: одно радостное сообщение
function certText(c: Cert) {
  return (
    certRu(c) + '\nПечать уже греется. Финиш совсем близко, не бросай!' +
    '\n\n— — —\n\n' +
    certUz(c) + '\nMuhr tayyor. Marra juda yaqin, tashlab qo\'ymang!' +
    '\n\n<i>Выключить напоминания · O\'chirish: /stop</i>'
  )
}

type Due = { user_id: string; tg_id: number; streak: number; pro: boolean; freeze_left: boolean }

function text(d: Due, c?: Cert) {
  const n = d.streak
  let fr = '', fu = ''
  if (d.pro && d.freeze_left) {
    fr = '\n❄️ Не успеешь — подстрахует заморозка (1 в месяц).'
    fu = '\n❄️ Ulgurmasangiz — muzlatish yordam beradi (oyiga 1 ta).'
  } else if (d.pro) {
    fr = '\n❄️ Заморозка в этом месяце уже потрачена — подстраховки нет.'
    fu = '\n❄️ Bu oydagi muzlatish ishlatilgan — zaxira yo\'q.'
  } else if (n >= 3) {
    fr = '\n❄️ В PRO есть заморозка: один пропуск в месяц не обнулит серию.'
    fu = '\n❄️ PRO\'da muzlatish bor: oyiga bitta o\'tkazib yuborish seriyani nolga tushirmaydi.'
  }
  return (
    `🔥 Твой стрик: <b>${n} дн.</b>\n` +
    'Сегодня отчёта ещё нет — сдай до полуночи, чтобы серия не сгорела.' + fr + (c ? '\n' + certRu(c) : '') +
    '\n\n— — —\n\n' +
    `🔥 Seriyangiz: <b>${n} kun</b>\n` +
    'Bugun hali hisobot yo\'q — seriya yonib ketmasligi uchun yarim tungacha topshiring.' + fu + (c ? '\n' + certUz(c) : '') +
    '\n\n<i>Выключить напоминания · O\'chirish: /stop</i>'
  )
}

Deno.serve(async (req) => {
  try {
    const token = Deno.env.get('TELEGRAM_BOT_TOKEN')
    if (!token) return new Response('no_bot_token', { status: 500 })
    // секрет cron из push_cfg
    const cfg = await db('push_cfg?select=v&k=eq.cron_secret').then((r) => r.json()).catch(() => [])
    const secret = cfg?.[0]?.v
    if (!secret || req.headers.get('x-cron-secret') !== secret) return new Response('forbidden', { status: 403 })

    const dry = new URL(req.url).searchParams.get('dry') === '1'
    const due: Due[] = await db('rpc/tg_remind_due', { method: 'POST', body: '{}' }).then((r) => r.json())
    if (!Array.isArray(due)) return new Response(JSON.stringify({ error: due }), { status: 500 })
    // сертификаты: если функции ещё нет или она ответила ошибкой, обычные напоминания всё равно уходят
    const cr = await db('rpc/tg_cert_due', { method: 'POST', body: '{}' }).then((r) => r.json()).catch(() => [])
    const certs: Cert[] = Array.isArray(cr) ? cr : []
    const byUser = new Map(certs.map((c) => [c.user_id, c]))
    const jobs = [
      ...due.map((d) => ({ user_id: d.user_id, tg_id: d.tg_id, kind: 'streak', text: text(d, byUser.get(d.user_id)), btn: '✅ Сдать отчёт · Hisobot topshirish' })),
      ...certs.filter((c) => c.done_today && c.cert_left === 3).map((c) => ({ user_id: c.user_id, tg_id: c.tg_id, kind: 'cert', text: certText(c), btn: '📜 Открыть LifeChange · Ochish' })),
    ]
    if (dry) return new Response(JSON.stringify({ dry: true, count: jobs.length, jobs: jobs.map((j) => ({ kind: j.kind, text: j.text })) }), { headers: { 'Content-Type': 'application/json' } })

    const today = new Date(Date.now() + 5 * 3600 * 1000).toISOString().slice(0, 10) // Ташкент
    let sent = 0, failed = 0
    for (const d of jobs) {
      // сначала пишем в журнал: если запись уже есть (повторный запуск), второй раз не шлём
      const ins = await db('tg_remind_log?on_conflict=user_id,day', {
        method: 'POST',
        headers: { Prefer: 'resolution=ignore-duplicates,return=representation' },
        body: JSON.stringify({ user_id: d.user_id, day: today, kind: d.kind }),
      }).then((r) => r.json()).catch(() => [])
      if (!Array.isArray(ins) || ins.length === 0) continue
      const r = await tg(token, 'sendMessage', {
        chat_id: d.tg_id,
        text: d.text,
        parse_mode: 'HTML',
        reply_markup: { inline_keyboard: [[{ text: d.btn, web_app: { url: SITE } }]] },
      })
      if (r.ok) sent++; else failed++
      await db(`tg_remind_log?user_id=eq.${d.user_id}&day=eq.${today}`, { method: 'PATCH', body: JSON.stringify({ ok: !!r.ok }) })
      await new Promise((res) => setTimeout(res, 60)) // не упираемся в лимиты Telegram
    }
    return new Response(JSON.stringify({ due: jobs.length, sent, failed }), { headers: { 'Content-Type': 'application/json' } })
  } catch (e) {
    return new Response(JSON.stringify({ error: String((e as Error).message || e) }), { status: 500 })
  }
})
