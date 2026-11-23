/**
 * Get locale from cookies - works in both client and server environments
 *
 * Usage:
 * - Client-side: getLocaleFromCookies() - automatically uses document.cookie
 * - Server-side: getLocaleFromCookies(request.headers.get('cookie'))
 *
 * @param cookieString - Optional cookie string for server-side usage
 * @returns Locale string (e.g., 'en', 'tr', 'fa')
 */
export function getLocaleFromCookies(cookieString?: string | null): string {
  const DEFAULT_LOCALE = "en";
  let cookies: string[];

  // Server-side: use provided cookie string
  if (cookieString) {
    cookies = cookieString.split(";");
  }
  // Client-side: use document.cookie
  else if (typeof window !== "undefined" && typeof document !== "undefined") {
    cookies = document.cookie.split(";");
  }
  // Fallback for server-side without cookie string or SSR
  else {
    return DEFAULT_LOCALE;
  }

  // Find the NEXT_LOCALE cookie
  const localeCookie = cookies.find((cookie) => cookie.trim().startsWith("NEXT_LOCALE="));

  if (localeCookie) {
    const localeValue = localeCookie.split("=")[1]?.trim();

    // Validate the locale value is not empty
    if (localeValue && localeValue.length > 0) {
      return localeValue;
    }
  }

  return DEFAULT_LOCALE;
}

/**
 * Server-side helper to get locale from NextRequest
 * Use this in middleware or API routes
 *
 * @param request - NextRequest object with cookies and headers
 * @returns Locale string
 */
export function getLocaleFromRequest(request: {
  cookies?: { get: (name: string) => { value: string } | undefined };
  headers?: { get: (name: string) => string | null };
}): string {
  const DEFAULT_LOCALE = "en";

  // Try to get from cookies object first (Next.js 13+ middleware)
  if (request.cookies) {
    const localeCookie = request.cookies.get("NEXT_LOCALE");
    if (localeCookie?.value) {
      return localeCookie.value;
    }
  }

  // Fallback to cookie header string
  if (request.headers) {
    const cookieHeader = request.headers.get("cookie");
    if (cookieHeader) {
      return getLocaleFromCookies(cookieHeader);
    }
  }

  return DEFAULT_LOCALE;
}
