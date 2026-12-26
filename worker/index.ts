interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const HOST = 'deskbench.ai';

// _redirects can't match on hostname or protocol, so www and http are handled here.
export default {
  fetch(request: Request, env: Env): Response | Promise<Response> {
    const url = new URL(request.url);
    const ours = url.hostname === HOST || url.hostname === `www.${HOST}`;
    if (ours && (url.hostname !== HOST || url.protocol !== 'https:')) {
      url.hostname = HOST;
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
