const htmlError = (status, title, detail) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#080a12"><title>${title} | Meta Sites</title><style>body{margin:0;background:#080a12;color:#f1f3ff;font:16px/1.7 system-ui,sans-serif;display:grid;min-height:100vh;place-items:center}.box{max-width:620px;padding:36px;border:1px solid #33334e;border-radius:16px;background:#111420}a{color:#79e2df}.eyebrow{font:11px monospace;letter-spacing:.16em;color:#a999ff}</style></head><body><main class="box"><p class="eyebrow">META SITES / EDGE ROUTE</p><h1>${title}</h1><p>${detail}</p><a href="/">Return to the HTML home page ↗</a></main></body></html>`, {status, headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});

export default {
  async fetch(request, env) {
    const incoming = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return htmlError(405, 'Method not supported', 'This static-site proxy accepts only GET and HEAD requests.');
    }
    let origin;
    try {
      origin = new URL(env.GITHUB_PAGES_ORIGIN || '');
    } catch (_) {
      return htmlError(500, 'Origin is not configured', 'Set GITHUB_PAGES_ORIGIN to the HTTPS GitHub Pages project URL in the Worker configuration.');
    }
    if (origin.hostname.toLowerCase().includes('your_github_username')) {
      return htmlError(500, 'Origin placeholder remains', 'Replace YOUR_GITHUB_USERNAME in wrangler.toml with the real GitHub account name before deploying this Worker.');
    }
    if (origin.protocol !== 'https:' || !origin.hostname.endsWith('.github.io')) {
      return htmlError(500, 'Origin configuration needs attention', 'Use a fixed HTTPS GitHub Pages origin such as https://OWNER.github.io/Meta-Sites. The Worker will not proxy arbitrary hosts.');
    }

    const basePath = origin.pathname.replace(/\/+$/, '');
    const upstreamUrl = new URL(origin.origin);
    upstreamUrl.pathname = `${basePath}${incoming.pathname}` || '/';
    upstreamUrl.search = incoming.search;
    let upstream;
    try {
      const upstreamRequest = new Request(upstreamUrl.toString(), request);
      upstream = await fetch(upstreamRequest, { redirect: 'manual' });
    } catch (_) {
      return htmlError(502, 'The Pages origin did not answer', 'Check the GitHub Pages URL and latest deployment, then try this HTML route again.');
    }

    const headers = new Headers(upstream.headers);
    headers.set('x-meta-sites-edge', 'github-pages-origin');
    headers.set('x-content-type-options', 'nosniff');
    const location = headers.get('location');
    if (location) {
      try {
        const destination = new URL(location, upstreamUrl);
        if (destination.origin === origin.origin && destination.pathname.startsWith(basePath)) {
          const publicPath = destination.pathname.slice(basePath.length) || '/';
          destination.protocol = incoming.protocol;
          destination.host = incoming.host;
          destination.pathname = publicPath;
          headers.set('location', destination.toString());
        }
      } catch (_) { /* Leave non-URL or external redirects unchanged. */ }
    }
    return new Response(upstream.body, {status: upstream.status, statusText: upstream.statusText, headers});
  }
};
