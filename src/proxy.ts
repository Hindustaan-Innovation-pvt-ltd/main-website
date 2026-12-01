import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const TRACKING_PARAMS = [
  'from',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'ref',
];

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const rawHost = (
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    url.hostname
  )
    .split(',')[0]
    .trim()
    .toLowerCase();
  const hostWithoutPort = rawHost.split(':')[0];

  const forwardedProto = request.headers
    .get('x-forwarded-proto')
    ?.split(',')[0]
    .trim()
    .toLowerCase();

  // Redirect www or explicit HTTP requests on hindustaan.in to canonical https://hindustaan.in (301)
  if (
    hostWithoutPort.startsWith('www.') ||
    (hostWithoutPort === 'hindustaan.in' && forwardedProto === 'http')
  ) {
    const cleanHost = hostWithoutPort.startsWith('www.')
      ? hostWithoutPort.slice(4)
      : hostWithoutPort;
    const proto = forwardedProto || url.protocol.replace(':', '');
    const targetUrl = url.clone();
    targetUrl.hostname = cleanHost;
    if (cleanHost === 'hindustaan.in') {
      targetUrl.protocol = 'https:';
      targetUrl.port = '';
    } else if (proto) {
      targetUrl.protocol = `${proto}:`;
    }
    return NextResponse.redirect(targetUrl, 301);
  }

  const response = NextResponse.next();

  // Prevent parameterized /contact?... URLs (e.g. ?subject=...) from being indexed as duplicates
  if (url.pathname === '/contact' && url.search.length > 0) {
    response.headers.set('X-Robots-Tag', 'noindex, follow');
  }

  // Reinforce canonical URL via HTTP Link header when tracking/referral query params are present
  const hasTrackingParam = TRACKING_PARAMS.some((param) => url.searchParams.has(param));
  if (hasTrackingParam) {
    const cleanPath = url.pathname === '/' ? '' : url.pathname;
    response.headers.set('Link', `<https://hindustaan.in${cleanPath}>; rel="canonical"`);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
