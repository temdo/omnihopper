// Cloudflare Worker entry. Static files from ./dist are served by Workers Static Assets;
// only /api/* reaches this code (see run_worker_first in wrangler.jsonc).
import { handleEnquiry } from './enquiry.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/enquiry') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleEnquiry(request, env);
    }
    if (pathname.startsWith('/api/')) return new Response('Not Found', { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
