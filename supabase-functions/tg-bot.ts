// LifeChange: ответы Telegram-бота (@LifeChangeAuth_bot). Supabase -> Edge Functions -> tg-bot -> файл index.ts
// Токен берётся из того же секрета TELEGRAM_BOT_TOKEN, что и у telegram-auth (в код его не вставлять!).
// Настройка вебхука: один раз открыть в браузере  .../functions/v1/tg-bot?setup=1
// На вход на сайте (telegram-auth) эта функция никак не влияет.

const SITE = 'https://lifechange.uz'
const BANNER = SITE + '/assets/tg/welcome.png'
const CHANNEL = 'https://t.me/lifechange_discipline'

const enc = new TextEncoder()
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')

// Секрет вебхука выводится из токена, отдельный секрет заводить не нужно
async function hookSecret(token: string) {
  return hex(await crypto.subtle.digest('SHA-256', enc.encode('lc-webhook:' + token))).slice(0, 48)
}

function keyboard() {
  return {
    inline_keyboard: [
      [{ text: '🚀 Открыть LifeChange · Ochish', web_app: { url: SITE } }],
      [{ text: '📢 Наш канал · Kanalimiz', url: CHANNEL }],
    ],
  }
}

export const WELCOME =
  '🔥 <b>Добро пожаловать в LifeChange!</b>\n\n' +
  'Здесь дисциплина становится привычкой:\n' +
  '✅ привычки и челленджи: спорт, деньги, карьера, ИИ, языки\n' +
  '🐉 свой дракон-питомец и игры\n' +
  '⚡ искры за отчёты и призы от партнёров\n' +
  '🧠 психолог и поддержка сообщества\n\n' +
  'Жми <b>«Открыть LifeChange»</b> и начни прямо сейчас 👇\n\n' +
  '— — —\n\n' +
  '🔥 <b>LifeChange\'ga xush kelibsiz!</b>\n\n' +
  'Bu yerda intizom odatga aylanadi:\n' +
  '✅ odatlar va chellenjlar: sport, pul, karyera, AI, tillar\n' +
  '🐉 shaxsiy ajdaho va o\'yinlar\n' +
  '⚡ uchqunlar va hamkorlardan sovrinlar\n' +
  '🧠 psixolog va hamjamiyat yordami\n\n' +
  '<b>«Ochish»</b> tugmasini bosing va hoziroq boshlang 👇'

export const HINT =
  'Вся платформа открывается кнопкой ниже 👇\n' +
  'Butun platforma pastdagi tugma orqali ochiladi 👇'

// Запросы к базе от имени сервера (ключ service role берётся из окружения функции, в код не вставлять)
function db(path: string, body: unknown) {
  const url = Deno.env.get('SUPABASE_URL')!
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  return fetch(url + '/rest/v1/' + path, {
    method: 'POST',
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then((r) => r.json()).catch(() => null)
}

const NOT_LINKED =
  'Этот Telegram пока не привязан к аккаунту LifeChange. Открой платформу кнопкой ниже и войди через Telegram 👇\n\n' +
  "Bu Telegram hali LifeChange akkauntiga ulanmagan. Pastdagi tugma orqali platformani oching va Telegram orqali kiring 👇"

async function statusText(tgId: number) {
  const s = await db('rpc/tg_status', { p_tg: tgId })
  if (!s) return null
  const n = s.streak | 0, today = s.today | 0
  const fr = s.pro ? (s.freeze_left ? '❄️ Заморозка: 1 есть на этот месяц' : '❄️ Заморозка в этом месяце уже потрачена') : '❄️ Заморозка стрика — в PRO'
  const fu = s.pro ? (s.freeze_left ? '❄️ Muzlatish: bu oyga 1 ta bor' : '❄️ Bu oydagi muzlatish ishlatilgan') : "❄️ Seriyani muzlatish — PRO'da"
  return (
    `📊 <b>${s.name ? String(s.name).replace(/[<>&]/g, '') : 'Твой прогресс'}</b>\n\n` +
    `🔥 Стрик: <b>${n} дн.</b>\n` +
    (today > 0 ? `✅ Сегодня отчётов: ${today}\n` : '⏳ Сегодня отчёта ещё нет\n') +
    `⚡ Искры: ${s.points | 0}\n${fr}\n` +
    `🔔 Напоминания: ${s.off ? 'выключены (/remind)' : 'включены (/stop)'}\n\n— — —\n\n` +
    `🔥 Seriya: <b>${n} kun</b>\n` +
    (today > 0 ? `✅ Bugungi hisobotlar: ${today}\n` : "⏳ Bugun hali hisobot yo'q\n") +
    `⚡ Uchqunlar: ${s.points | 0}\n${fu}\n` +
    `🔔 Eslatmalar: ${s.off ? "o'chirilgan (/remind)" : 'yoqilgan (/stop)'}`
  )
}

async function tg(token: string, method: string, body: unknown) {
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return await r.json().catch(() => ({ ok: false }))
}

export async function handle(req: Request, token: string, selfUrl: string): Promise<Response> {
  const url = new URL(req.url)
  const secret = await hookSecret(token)

  // Разовая настройка: вебхук + кнопка меню
  if (req.method === 'GET' && url.searchParams.get('setup') === '1') {
    const a = await tg(token, 'setWebhook', {
      url: selfUrl,
      secret_token: secret,
      allowed_updates: ['message'],
      drop_pending_updates: true,
    })
    const b = await tg(token, 'setChatMenuButton', {
      menu_button: { type: 'web_app', text: 'LifeChange', web_app: { url: SITE } },
    })
    const c = await tg(token, 'setMyCommands', {
      commands: [
        { command: 'start', description: 'Открыть LifeChange · Ochish' },
        { command: 'status', description: 'Мой стрик и отчёты · Mening seriyam' },
        { command: 'stop', description: 'Выключить напоминания · Eslatmalarni o‘chirish' },
        { command: 'remind', description: 'Включить напоминания · Eslatmalarni yoqish' },
      ],
    })
    const ok = a.ok && b.ok && c.ok
    return new Response(ok ? 'OK: бот настроен ✅' : 'Ошибка: ' + JSON.stringify({ webhook: a, menu: b, commands: c }), {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  if (req.method !== 'POST') return new Response('ok')
  // Принимаем только запросы от Telegram
  if (req.headers.get('x-telegram-bot-api-secret-token') !== secret) return new Response('forbidden', { status: 403 })

  const upd = await req.json().catch(() => null)
  const msg = upd?.message
  if (!msg || msg.chat?.type !== 'private') return new Response('ok')
  const chat_id = msg.chat.id
  const text: string = msg.text || ''

  if (text.startsWith('/start')) {
    const r = await tg(token, 'sendPhoto', {
      chat_id, photo: BANNER, caption: WELCOME, parse_mode: 'HTML', reply_markup: keyboard(),
    })
    // если картинка не загрузилась, отправляем просто текст
    if (!r.ok) await tg(token, 'sendMessage', { chat_id, text: WELCOME, parse_mode: 'HTML', reply_markup: keyboard() })
  } else if (/^\/status\b/.test(text)) {
    const t = await statusText(msg.from?.id ?? chat_id)
    await tg(token, 'sendMessage', { chat_id, text: t || NOT_LINKED, parse_mode: 'HTML', reply_markup: keyboard() })
  } else if (/^\/(stop|remind)\b/.test(text)) {
    const off = text.startsWith('/stop')
    const ok = await db('rpc/tg_remind_set', { p_tg: msg.from?.id ?? chat_id, p_off: off })
    const t = ok !== true ? NOT_LINKED : off
      ? '🔕 Вечерние напоминания выключены. Включить снова: /remind\n\n🔕 Kechki eslatmalar o‘chirildi. Qayta yoqish: /remind'
      : '🔔 Напоминания включены: вечером напомню, если стрик под угрозой. Выключить: /stop\n\n🔔 Eslatmalar yoqildi: seriya xavf ostida bo‘lsa, kechqurun eslataman. O‘chirish: /stop'
    await tg(token, 'sendMessage', { chat_id, text: t, reply_markup: keyboard() })
  } else {
    await tg(token, 'sendMessage', { chat_id, text: HINT, reply_markup: keyboard() })
  }
  return new Response('ok')
}

Deno.serve(async (req) => {
  try {
    const token = Deno.env.get('TELEGRAM_BOT_TOKEN')
    if (!token) return new Response('no_bot_token', { status: 500 })
    const base = Deno.env.get('SUPABASE_URL') || ''
    return await handle(req, token, base + '/functions/v1/tg-bot')
  } catch (_e) {
    return new Response('ok') // Telegram не должен повторять запрос бесконечно
  }
})
