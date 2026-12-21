// LifeChange: разовое объявление о гороскопе в Telegram. Supabase -> Edge Functions -> horo-announce -> index.ts
// Кому: horo_announce_due() — есть Telegram, знак не введён, ещё не слали. Каждому один раз (horo_announce_log).
// Доступ: заголовок x-cron-secret = push_cfg.cron_secret. Проверка без отправки: POST ?dry=1. После рассылки функцию можно удалить.
const TEXT =
  '✨ <b>В LifeChange появился гороскоп</b>\n' +
  'Узнай свой знак, натальную карту и энергию дня. А за дни с отчётами загораются звёзды твоего созвездия. Займёт минуту.' +
  '\n\n— — —\n\n' +
  "✨ <b>LifeChange'da munajjimnoma paydo bo'ldi</b>\n" +
  "Burjingni, natal kartangni va kun energiyasini bil. Hisobot topshirgan kunlaring uchun esa burjing yulduzlari yonadi. Bir daqiqa ketadi."
const J = { headers: { 'Content-Type': 'application/json' } }

function db(path: string, init: RequestInit = {}) {
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  return fetch(Deno.env.get('SUPABASE_URL')! + '/rest/v1/' + path, {
    ...init,
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', ...(init.headers || {}) },
  })
}

Deno.serve(async (req) => {
  try {
    const token = Deno.env.get('TELEGRAM_BOT_TOKEN')
    if (!token) return new Response('no_bot_token', { status: 500 })
    const cfg = await db('push_cfg?select=v&k=eq.cron_secret').then((r) => r.json()).catch(() => [])
    const secret = cfg?.[0]?.v
    if (!secret || req.headers.get('x-cron-secret') !== secret) return new Response('forbidden', { status: 403 })
    const due = await db('rpc/horo_announce_due', { method: 'POST', body: '{}' }).then((r) => r.json())
    if (!Array.isArray(due)) return new Response(JSON.stringify({ error: due }), { status: 500 })
    if (new URL(req.url).searchParams.get('dry') === '1') return new Response(JSON.stringify({ dry: true, count: due.length }), J)
    let sent = 0
    const errors: string[] = []
    for (const d of due) {
      // сначала журнал: повторный запуск второй раз не шлёт
      const ins = await db('horo_announce_log?on_conflict=user_id', {
        method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=representation' }, body: JSON.stringify({ user_id: d.user_id }),
      }).then((r) => r.json()).catch(() => [])
      if (!Array.isArray(ins) || ins.length === 0) continue
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: d.tg_id, text: TEXT, parse_mode: 'HTML', reply_markup: { inline_keyboard: [[{ text: '✨ Узнать свой знак · Burjingni bil', web_app: { url: 'https://lifechange.uz/goroskop/' } }]] } }),
      }).then((x) => x.json()).catch(() => ({ ok: false, description: 'network' }))
      if (r.ok) sent++; else errors.push(String(r.description || 'error'))
      await db('horo_announce_log?user_id=eq.' + d.user_id, { method: 'PATCH', body: JSON.stringify({ ok: !!r.ok }) })
      await new Promise((res) => setTimeout(res, 60))
    }
    return new Response(JSON.stringify({ due: due.length, sent, errors }), J)
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 })
  }
})
