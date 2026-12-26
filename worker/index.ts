interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const HOST = 'deskbench.ai';

/** Safari only plays films from servers that can send a part of a file. Static files here always come whole. */
async function part(request: Request, whole: Response): Promise<Response> {
  const [, from = '', to = ''] = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '') ?? [];
  const headers = new Headers(whole.headers);
  headers.set('Accept-Ranges', 'bytes');
  if (whole.status !== 200 || request.method !== 'GET' || (!from && !to))
    return new Response(whole.body, { status: whole.status, headers });
  const film = await whole.arrayBuffer();
  const size = film.byteLength;
  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(film.slice(start, end + 1), { status: 206, headers });
}

// _redirects can't match on hostname or protocol, so www and http are handled here.
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const ours = url.hostname === HOST || url.hostname === `www.${HOST}`;
    if (ours && (url.hostname !== HOST || url.protocol !== 'https:')) {
      url.hostname = HOST;
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    const answer = await env.ASSETS.fetch(request);
    return url.pathname.endsWith('.mp4') ? part(request, answer) : answer;
  },
};
