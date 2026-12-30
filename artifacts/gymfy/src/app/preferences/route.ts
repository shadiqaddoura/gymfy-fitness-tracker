import { NextResponse, type NextRequest } from 'next/server';
import { isLocale } from '@/i18n/config';
import {
  isTheme,
  preferenceCookies,
  preferenceMaxAge,
  type Preferences,
} from '@/lib/preferences/config';

/**
 * Stores language and theme. The server sets these cookies because Safari
 * expires cookies written by page scripts after seven days.
 */
export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const changes = parseChanges(body);
  if (!changes) return new NextResponse(null, { status: 400 });

  const secure = isHttps(request);
  const response = new NextResponse(null, { status: 204 });
  for (const [key, value] of Object.entries(changes)) {
    response.cookies.set({
      name: preferenceCookies[key as keyof Preferences],
      value,
      path: '/',
      maxAge: preferenceMaxAge,
      // The app may run inside a cross-site iframe, which needs all three.
      sameSite: secure ? 'none' : 'lax',
      secure,
      partitioned: secure,
    });
  }
  return response;
}

function parseChanges(body: unknown): Partial<Preferences> | null {
  if (typeof body !== 'object' || body === null) return null;
  const changes: Partial<Preferences> = {};
  if ('locale' in body) {
    if (!isLocale(body.locale)) return null;
    changes.locale = body.locale;
  }
  if ('theme' in body) {
    if (!isTheme(body.theme)) return null;
    changes.theme = body.theme;
  }
  return Object.keys(changes).length > 0 ? changes : null;
}

/** TLS ends at the proxy, so trust what the browser and proxy report. */
function isHttps(request: NextRequest): boolean {
  if (request.headers.get('origin')?.startsWith('https://')) return true;
  const forwarded = request.headers.get('x-forwarded-proto');
  if (forwarded) return forwarded.split(',')[0]?.trim() === 'https';
  return request.nextUrl.protocol === 'https:';
}
