// Parfum: serviço que lista e apaga fotos do Cloudinary (Cloudflare Worker)
// ---------------------------------------------------------------------------
// Fica na Cloudflare para a chave secreta do Cloudinary NUNCA ir para o app.
// Só aceita pedidos de quem está logado no Parfum com a conta Google liberada.
//
// Configure no painel da Cloudflare (Worker > Settings > Variables and Secrets):
//   CLOUD_NAME             (Text)   nome da conta Cloudinary, ex.: dyhakqdoo
//   ALLOWED_EMAIL          (Text)   e-mail da conta Google que pode apagar
//   CLOUDINARY_API_KEY     (Secret) Cloudinary > Settings > API Keys
//   CLOUDINARY_API_SECRET  (Secret) Cloudinary > Settings > API Keys
// Opcionais:
//   FIREBASE_PROJECT       (Text)   padrão: parfum-72a3c
//   ALLOWED_ORIGIN         (Text)   padrão: https://holandarodrigo.github.io
//
// Rotas:
//   GET  /list    -> { photos: [{ public_id, url, created_at }] }
//   POST /delete  body { public_ids: [...] } -> { deleted: { id: "deleted" | "not_found" } }

const JWK_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let _keys = null, _keysAt = 0;

export default {
  async fetch(req, env) {
    const origin = env.ALLOWED_ORIGIN || 'https://holandarodrigo.github.io';
    const cors = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin'
    };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
      status, headers: { ...cors, 'Content-Type': 'application/json' }
    });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const missing = ['CLOUD_NAME', 'ALLOWED_EMAIL', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'].filter(k => !env[k]);
    if (missing.length) return json({ error: 'Faltam variáveis no Worker: ' + missing.join(', ') }, 500);

    // 1) Confere o login (token do Firebase do Parfum)
    let user;
    try {
      const tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
      user = await verifyFirebaseToken(tok, env.FIREBASE_PROJECT || 'parfum-72a3c');
    } catch (e) {
      return json({ error: 'Login inválido: ' + e.message }, 401);
    }
    const allowed = env.ALLOWED_EMAIL.trim().toLowerCase();
    if (!user.email_verified || String(user.email || '').toLowerCase() !== allowed) {
      return json({ error: 'Esta conta não pode mexer nas fotos da nuvem' }, 403);
    }

    const base = `https://api.cloudinary.com/v1_1/${env.CLOUD_NAME}/resources/image/upload`;
    const auth = 'Basic ' + btoa(env.CLOUDINARY_API_KEY + ':' + env.CLOUDINARY_API_SECRET);
    const path = new URL(req.url).pathname.replace(/\/+$/, '');

    // 2) Lista todas as fotos da conta (mais novas primeiro)
    if (req.method === 'GET' && path.endsWith('/list')) {
      const photos = [];
      let cursor = '';
      for (let page = 0; page < 10; page++) {
        const u = `${base}?max_results=500&direction=desc${cursor ? '&next_cursor=' + encodeURIComponent(cursor) : ''}`;
        const r = await fetch(u, { headers: { Authorization: auth } });
        const d = await r.json();
        if (!r.ok) return json({ error: d?.error?.message || 'Cloudinary HTTP ' + r.status }, 502);
        (d.resources || []).forEach(x => photos.push({ public_id: x.public_id, url: x.secure_url, created_at: x.created_at }));
        if (!d.next_cursor) break;
        cursor = d.next_cursor;
      }
      photos.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return json({ photos });
    }

    // 3) Apaga as fotos escolhidas
    if (req.method === 'POST' && path.endsWith('/delete')) {
      let body;
      try { body = await req.json(); } catch (e) { return json({ error: 'Pedido sem JSON' }, 400); }
      const ids = Array.isArray(body?.public_ids) ? body.public_ids.filter(x => typeof x === 'string' && x && x.length < 300) : [];
      if (!ids.length) return json({ error: 'Nenhuma foto escolhida' }, 400);
      if (ids.length > 100) return json({ error: 'No máximo 100 fotos por vez' }, 400);
      const qs = ids.map(id => 'public_ids[]=' + encodeURIComponent(id)).join('&') + '&invalidate=true';
      const r = await fetch(`${base}?${qs}`, { method: 'DELETE', headers: { Authorization: auth } });
      const d = await r.json();
      if (!r.ok) return json({ error: d?.error?.message || 'Cloudinary HTTP ' + r.status }, 502);
      return json({ deleted: d.deleted || {} });
    }

    return json({ error: 'Rota não encontrada' }, 404);
  }
};

// ── Verificação do token do Firebase (RS256) sem bibliotecas ──────────────
function b64urlToBytes(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
async function getKeys() {
  if (_keys && Date.now() - _keysAt < 3600e3) return _keys;
  const r = await fetch(JWK_URL);
  if (!r.ok) throw new Error('não consegui baixar as chaves do Google');
  _keys = (await r.json()).keys || [];
  _keysAt = Date.now();
  return _keys;
}
async function verifyFirebaseToken(token, projectId) {
  const parts = (token || '').split('.');
  if (parts.length !== 3) throw new Error('token ausente');
  const dec = new TextDecoder();
  const header = JSON.parse(dec.decode(b64urlToBytes(parts[0])));
  const payload = JSON.parse(dec.decode(b64urlToBytes(parts[1])));
  if (header.alg !== 'RS256') throw new Error('algoritmo inesperado');
  let jwk = (await getKeys()).find(k => k.kid === header.kid);
  if (!jwk) { _keys = null; jwk = (await getKeys()).find(k => k.kid === header.kid); }
  if (!jwk) throw new Error('chave desconhecida');
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(parts[2]),
    new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) throw new Error('assinatura inválida');
  const now = Math.floor(Date.now() / 1000);
  if (payload.aud !== projectId) throw new Error('projeto errado');
  if (payload.iss !== 'https://securetoken.google.com/' + projectId) throw new Error('emissor errado');
  if (!payload.exp || payload.exp < now - 30) throw new Error('login expirado');
  if (!payload.iat || payload.iat > now + 300) throw new Error('data inválida');
  if (!payload.sub) throw new Error('sem usuário');
  return payload;
}
