// Cloudflare Pages Function: upload post media (image/video) as binary into KV
function json(data, status) {
  return new Response(JSON.stringify(data), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'method not allowed' }, 405);
  const kv = env.WALL_KV;
  if (!kv) return json({ error: 'KV binding WALL_KV not configured' }, 500);
  try {
    const type = request.headers.get('Content-Type') || '';
    let kind = '';
    if (type.indexOf('image/') === 0) kind = 'image';
    else if (type.indexOf('video/') === 0) kind = 'video';
    else return json({ error: '只支持图片或视频文件' }, 400);
    const buf = await request.arrayBuffer();
    if (!buf || !buf.byteLength) return json({ error: '空文件' }, 400);
    if (buf.byteLength > 18 * 1024 * 1024) return json({ error: '文件太大（上限约 18MB）' }, 413);
    const id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    await kv.put('media:' + id, buf);
    await kv.put('media_meta:' + id, JSON.stringify({ type: kind, mime: type, size: buf.byteLength, createdAt: Date.now() }));
    return json({ ok: true, id: id, url: '/api/media/' + id, type: kind });
  } catch (e) {
    return json({ error: 'upload failed: ' + (e && e.message ? e.message : 'unknown') }, 500);
  }
}
