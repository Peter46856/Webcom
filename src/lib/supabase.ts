import 'server-only';
import { createClient } from '@supabase/supabase-js';

export function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);
}

function credentials() {
  const url = process.env.SUPABASE_URL,
    key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.');
  return { url, key };
}

// Administrator and authentication requests must never be cached.
export function supabase(token?: string) {
  const { url, key } = credentials();
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          cache: 'no-store',
          signal: AbortSignal.timeout(10_000),
        }),
    },
  });
}

// Public reads are shared across visitors. Tagging them lets the route be
// prerendered/ISR and lets admin mutations refresh content on demand.
export function publicSupabase(tags: string[], revalidate = 3600) {
  const { url, key } = credentials();
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          next: { revalidate, tags },
          signal: AbortSignal.timeout(10_000),
        }),
    },
  });
}
