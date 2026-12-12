import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const BYPASS_PREFIXES = ['/api', '/_next', '/assets', '/images']
const BYPASS_EXACT = new Set([
  '/robots.txt',
  '/sitemap.xml',
  '/llms.txt',
  '/llms-full.txt',
  '/favicon.ico',
  '/icon-light-32x32.png',
  '/apple-icon.png',
])

export function proxy(request: NextRequest) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl

  if (
    BYPASS_EXACT.has(pathname) ||
    BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return NextResponse.next()
  }

  // 0. Legacy Google/Bing AJAX crawl fragments (?_escaped_fragment_=/contact, /webdesign, etc.)
  const escapedFragment = request.nextUrl.searchParams.get('_escaped_fragment_')
  if (escapedFragment !== null) {
    const frag = escapedFragment.toLowerCase().replace(/^\/+|\/+$/g, '')
    let targetPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    if (frag === 'contact') targetPath = '/contact'
    else if (frag === 'webdesign' || frag === 'development') targetPath = '/services/web-development'
    else if (frag === 'payperclick') targetPath = '/services/digital-marketing'
    else if (frag === 'strategy') targetPath = '/services/strategy-analytics'
    const cleanUrl = request.nextUrl.clone()
    cleanUrl.pathname = targetPath
    cleanUrl.search = ''
    return NextResponse.redirect(cleanUrl, 301)
  }

  // 1. Explicit `.md` suffix (e.g. /services/aeo-geo-ai-search.md, /locations/red-bank-nj.md, /index.md)
  if (/\.md$/i.test(pathname)) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-lh-md-path', pathname)
    const rewriteUrl = request.nextUrl.clone()
    rewriteUrl.pathname = '/api/markdown'
    rewriteUrl.searchParams.set('path', pathname)
    return NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } })
  }

  // 2. Skip other static file extensions (.png, .jpg, .webp, .xml, .txt, .html, .ico, .svg, .json, .js, .css)
  if (/\.[a-z0-9]{2,5}$/i.test(pathname)) {
    return NextResponse.next()
  }

  // 3. Content negotiation via `Accept: text/markdown` (AI agents / LLM fetchers)
  const accept = (request.headers.get('accept') || '').toLowerCase()
  const wantsMarkdown =
    accept.includes('text/markdown') &&
    (!accept.includes('text/html') || accept.indexOf('text/markdown') < accept.indexOf('text/html'))

  if (wantsMarkdown) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-lh-md-path', pathname)
    const rewriteUrl = request.nextUrl.clone()
    rewriteUrl.pathname = '/api/markdown'
    rewriteUrl.searchParams.set('path', pathname)
    return NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|assets/|images/).*)'],
}
