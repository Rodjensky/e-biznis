import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.includes('.')) return NextResponse.next();
  const domain = (process.env.STORE_DOMAIN || 'ebiznis.ht').toLowerCase();
  const hostname = request.nextUrl.hostname.toLowerCase();
  const suffix = `.${domain}`;

  if (!hostname.endsWith(suffix)) return NextResponse.next();

  const slug = hostname.slice(0, -suffix.length);
  if (!slug || slug.includes('.') || ['www', 'app', 'api'].includes(slug)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/site/${slug}${url.pathname === '/' ? '' : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'],
};
