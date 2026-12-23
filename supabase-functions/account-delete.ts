// LifeChange: удаление аккаунта самим пользователем. Supabase -> Edge Functions -> account-delete -> файл index.ts
// Вызов с сайта (js/lcAccDel.js): POST, Authorization: Bearer <токен пользователя>, тело {"confirm":"DELETE"}.
// Удаляется только владелец токена: id берётся из токена, а не из запроса. Verify JWT в настройках функции выключен, проверяем сами.
// Порядок: фото отчётов и аватар из хранилища, затем SQL account_wipe (всё остальное одной транзакцией).

const ORIGINS = ['https://lifechange.uz', 'https://www.lifechange.uz']

Deno.serve(async (req) => {
  const o = req.headers.get('origin') || ''
  const cors: Record<string, string> = {
    'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  }
  const out = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return out(405, { error: 'method' })

  const url = Deno.env.get('SUPABASE_URL')!, key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const H = { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }
  try {
    const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
    if (!token) return out(401, { error: 'not_auth' })
    const body = await req.json().catch(() => ({}))
    if (body?.confirm !== 'DELETE') return out(400, { error: 'confirm' })

    const ur = await fetch(url + '/auth/v1/user', { headers: { apikey: key, Authorization: 'Bearer ' + token } })
    const user = ur.ok ? await ur.json() : null
    const uid = user?.id
    if (!uid || !/^[0-9a-f-]{36}$/.test(uid)) return out(401, { error: 'not_auth' })

    // администратора не удаляем (иначе сайт останется без хозяина); проверяем до удаления файлов
    const pr = await fetch(`${url}/rest/v1/profiles?select=is_admin&id=eq.${uid}`, { headers: H })
    if (!pr.ok) return out(500, { error: 'profile' })
    if ((await pr.json())?.[0]?.is_admin) return out(403, { error: 'admin_account' })

    for (const bucket of ['reports', 'avatars']) {
      for (let i = 0; i < 50; i++) {
        const l = await fetch(`${url}/storage/v1/object/list/${bucket}`, { method: 'POST', headers: H, body: JSON.stringify({ prefix: uid, limit: 100, offset: 0 }) })
        if (!l.ok) return out(500, { error: 'storage_list' })
        const names = ((await l.json()) as { name: string }[]).map((x) => `${uid}/${x.name}`)
        if (!names.length) break
        const d = await fetch(`${url}/storage/v1/object/${bucket}`, { method: 'DELETE', headers: H, body: JSON.stringify({ prefixes: names }) })
        if (!d.ok) return out(500, { error: 'storage_delete' })
      }
    }

    const w = await fetch(`${url}/rest/v1/rpc/account_wipe`, { method: 'POST', headers: H, body: JSON.stringify({ u: uid }) })
    if (!w.ok) return out(500, { error: 'wipe' })
    return out(200, { ok: true })
  } catch (_e) {
    return out(500, { error: 'server' })
  }
})
