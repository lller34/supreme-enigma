// Cloudflare Pages Function: serve stored post media from KV
export async function onRequest(context) {
  const { request, params, env } = context;
  const kv = env.WALL_KV;
  if (!kv) return new Response('KV not configured', { status: 500 });
  try {
    const id = params && params.id ? String(params.id) : '';
    if (!id || !/^m[a-z0-9]+$/i.test(id)) return new Response('Not found', { status: 404 });
    const metaRaw = await kv.get('media_meta:' + id);
    if (!metaRaw) return new Response('Not found', { status: 404 });
    let meta = {};
    try { meta = JSON.parse(metaRaw); } catch (e) {}
    const buf = await kv.get('media:' + id, { type: 'arrayBuffer' });
    if (!buf) return new Response('Not found', { status: 404 });
    const headers = {
      'Content-Type': meta.mime || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Accept-Ranges': 'none'
    };
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers: headers });
    return new Response(buf, { status: 200, headers: headers });
  } catch (e) {
    return new Response('error: ' + (e && e.message ? e.message : 'unknown'), { status: 500 });
  }
}
