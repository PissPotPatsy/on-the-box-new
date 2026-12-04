const MANIFESTS = ['/manifest.json', '/app-manifest.json'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // /index.html used to answer with a 307 to "/". Serve it directly instead so
    // no launch can be diverted through a redirect.
    if (url.pathname === '/index.html') {
      url.pathname = '/';
      return env.ASSETS.fetch(new Request(url, request));
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    const type = headers.get('content-type') || '';
    const isManifest = MANIFESTS.includes(url.pathname);

    if (isManifest && response.ok) {
      headers.set('content-type', 'application/manifest+json');
    }

    // Pages and manifests must never come from a stale cache: an old manifest
    // makes phones install an app pointing at the old start address.
    if (response.ok && (type.includes('text/html') || isManifest)) {
      headers.set('cache-control', 'no-store, must-revalidate');
      return new Response(response.body, { status: response.status, headers });
    }

    return new Response(response.body, { status: response.status, headers });
  }
};
