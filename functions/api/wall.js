// Cloudflare Pages Function: shared cloud storage for the confession wall.
// Uses KV binding WALL_KV (namespace: campus-wall-kv). Store one JSON blob under KEY.
const KEY = 'wall_state_v1';

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const kv = env.WALL_KV;
  if (!kv) return json({ error: 'KV binding WALL_KV not configured' }, 500);
  try {
    if (request.method === 'GET') {
      const raw = await kv.get(KEY);
      if (!raw) return json({ empty: true });
      return json(JSON.parse(raw));
    }
    if (request.method === 'POST' || request.method === 'PUT') {
      const text = await request.text();
      if (text.length > 1500000) return json({ error: 'payload too large' }, 413);
      let body;
      try { body = JSON.parse(text); } catch (e) { return json({ error: 'invalid json' }, 400); }
      if (!body || !Array.isArray(body.users) || !Array.isArray(body.posts)) return json({ error: 'invalid payload' }, 400);
      const data = {
        users: body.users,
        posts: body.posts,
        friends: Array.isArray(body.friends) ? body.friends : [],
        chats: (body.chats && typeof body.chats === 'object') ? body.chats : {},
        updatedAt: Date.now()
      };
      await kv.put(KEY, JSON.stringify(data));
      return json({ ok: true, updatedAt: data.updatedAt });
    }
    return json({ error: 'method not allowed' }, 405);
  } catch (e) {
    return json({ error: 'server error: ' + (e && e.message ? e.message : 'unknown') }, 500);
  }
}
