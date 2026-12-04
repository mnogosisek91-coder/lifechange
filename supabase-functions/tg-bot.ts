// LifeChange: ответы Telegram-бота (@LifeChangeAuth_bot). Supabase -> Edge Functions -> tg-bot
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
      menu_button: { type: 'web_app', text: 'Открыть LifeChange', web_app: { url: SITE } },
    })
    const ok = a.ok && b.ok
    return new Response(ok ? 'OK: бот настроен ✅' : 'Ошибка: ' + JSON.stringify({ webhook: a, menu: b }), {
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
  } else {
    await tg(token, 'sendMessage', { chat_id, text: HINT, reply_markup: keyboard() })
  }
  return new Response('ok')
}

if (import.meta.main) {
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
}
