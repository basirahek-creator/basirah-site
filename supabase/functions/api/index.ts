// Supabase Edge Function entry. Build the single paste-in file with: node supabase/build.mjs
import { Buffer } from 'node:buffer';
import { route } from '../../../netlify/lib/router.mjs';
import { supabaseStore } from '../../../netlify/lib/supabase-store.mjs';

globalThis.Buffer = Buffer;
const PREFIX = /^\/(functions\/v1\/)?api(?=\/|$)/;

Deno.serve(async (req) => {
  const env = Deno.env.toObject();
  const store = supabaseStore({ url: env.SUPABASE_URL, key: env.SUPABASE_SERVICE_ROLE_KEY });
  const u = new URL(req.url);
  // the Cloudflare relay tells us the real address the visitor used
  const path = req.headers.get('x-site-path') || (u.pathname.replace(PREFIX, '') || '/') + u.search;
  const site = req.headers.get('x-site-origin') || u.origin;
  const inner = new URL(path, site);
  const h = new Headers(req.headers);
  h.delete('x-site-origin'); h.delete('x-site-path');
  const body = ['GET', 'HEAD'].includes(req.method) ? undefined : await req.arrayBuffer();
  let res;
  try { res = await route(new Request(inner, { method: req.method, headers: h, body }), store, env); }
  catch (e) { console.error(e); res = new Response(JSON.stringify({ error: 'Server error' }), { status: 500, headers: { 'content-type': 'application/json' } }); }
  const out = new Headers(res.headers);
  const ct = out.get('content-type') || '';
  // Supabase turns web pages into plain text, so the real type travels in its own header and the relay puts it back
  if (/text\/html|application\/pdf|image\/svg/i.test(ct)) out.set('x-real-type', ct);
  return new Response(res.body, { status: res.status, headers: out });
});
