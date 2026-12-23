// Serves the files in public/. Pages and manifests are checked with the server on
// every visit (so an update shows at once) but are only downloaded again if they changed.
const MANIFESTS = ['/app-manifest.json', '/manifest.json'];     // the second is for phones that installed an early version

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/index.html') {        // serve it, instead of redirecting to "/"
      url.pathname = '/';
      request = new Request(url, request);
    }
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    const type = headers.get('content-type') || '';
    if (MANIFESTS.includes(url.pathname) && response.ok) headers.set('content-type', 'application/manifest+json');
    if (type.includes('text/html') || MANIFESTS.includes(url.pathname) || url.pathname === '/service-worker.js') {
      headers.set('cache-control', 'no-cache');
    }
    headers.set('x-content-type-options', 'nosniff');
    headers.set('referrer-policy', 'strict-origin-when-cross-origin');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
};
