// The search launch has no origin, credentials or customer write paths.
import routes from './routes.json' with {type:'json'};

const canonicalOrigin = 'https://flowtus.net';

// Only redirect known pages. A mistyped or private path must remain a genuine 404.
function pagePath(pathname) {
  if (pathname === '/') return '/nl/';
  const match = pathname.match(/^\/(nl|en)(?:\/(?:([a-z0-9-]+)(?:\.html|\/)?)?)?$/);
  if (!match) return pathname;
  const [,lang,slug] = match;
  const page = '/'+lang+'/'+(!slug || slug==='index' ? '' : slug);
  return Object.hasOwn(routes,page) ? page : pathname;
}

export default {
  async fetch(request, env) {
    const {origin, hostname, pathname, search} = new URL(request.url);
    if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
    const target = pagePath(pathname);
    const production = hostname==='flowtus.net' || hostname==='www.flowtus.net';
    if (target !== pathname || (production && origin !== canonicalOrigin)) {
      return Response.redirect((production ? canonicalOrigin : origin)+target+search,301);
    }
    if (!Object.hasOwn(routes,pathname)) return new Response(null,{status:404});
    const asset = await env.ASSETS.fetch(new Request(origin+routes[pathname],{method:request.method}));
    if (asset.status !== 200) return new Response(null,{status:404});
    const sample = pathname.startsWith('/samples/');
    const headers = new Headers(asset.headers);
    // Sandboxed portfolio demos have opaque origins. Only the public fonts need CORS.
    if (pathname.endsWith('.ttf')) headers.set('Access-Control-Allow-Origin','*');
    headers.set('Referrer-Policy','no-referrer');
    headers.set('X-Content-Type-Options','nosniff');
    headers.set('Permissions-Policy','geolocation=(), microphone=(), camera=()');
    headers.set('Content-Security-Policy',"default-src 'self'; style-src 'self' 'sha256-g2+TD6R0CIth/mcxOnrVBH9OXEfGvW/x9ehR7zRw2pY='; base-uri 'none'; object-src 'none'; form-action 'none'; "+
      (sample ? "frame-ancestors 'self'" : "frame-ancestors 'none'; frame-src 'self' https://cal.com"));
    if (origin !== canonicalOrigin || sample || pathname.endsWith('/privacy') || pathname.endsWith('/crm')) headers.set('X-Robots-Tag','noindex');
    return new Response(request.method==='HEAD'?null:asset.body,{headers});
  }
};
