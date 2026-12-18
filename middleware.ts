import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Geo-route the /education page: US visitors get the US variant, everyone else
// the UK/international one. Only /education is matched; /education/us is served
// directly (so it is a real, shareable, separately-cached URL). A rewrite (not a
// redirect) keeps /education as the canonical entry point while serving the
// region body, and cannot loop because the rewrite target is outside the matcher.
//
// An edu_region cookie set by the switcher always wins over the geo guess.
export const config = { matcher: '/education' };

export function middleware(req: NextRequest) {
  const override = req.cookies.get('edu_region')?.value;
  const country =
    req.geo?.country || req.headers.get('x-vercel-ip-country') || '';

  const region = override === 'us' || override === 'uk'
    ? override
    : country === 'US'
      ? 'us'
      : 'uk';

  if (region === 'us') {
    const url = req.nextUrl.clone();
    url.pathname = '/education/us';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}
