import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );
}

/**
 * Returns the absolute redirect URL for Supabase OAuth flows.
 * Prioritizes window.location.origin in the browser, falling back to
 * NEXT_PUBLIC_SITE_URL or NEXT_PUBLIC_VERCEL_URL in SSR / server environments.
 */
export function getAuthRedirectUrl(path: string = '/auth/callback'): string {
  let baseUrl = '';

  if (typeof window !== 'undefined' && window.location?.origin) {
    baseUrl = window.location.origin;
  } else if (process.env.NEXT_PUBLIC_SITE_URL) {
    baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
  } else if (process.env.NEXT_PUBLIC_VERCEL_URL) {
    baseUrl = `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`;
  } else {
    baseUrl = 'http://localhost:3000';
  }

  // Ensure protocol
  if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
    baseUrl = `https://${baseUrl}`;
  }

  // Trim trailing slashes
  baseUrl = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  return `${baseUrl}${cleanPath}`;
}