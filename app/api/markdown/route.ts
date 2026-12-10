import { NextResponse } from 'next/server'
import { renderRouteAsMarkdown } from '@/lib/markdown-renderer'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  const urlObj = new URL(request.url)
  const headerPath = request.headers.get('x-lh-md-path')
  const rawPath =
    headerPath ||
    urlObj.searchParams.get('path') ||
    (urlObj.pathname !== '/api/markdown' ? urlObj.pathname : '/')
  const markdown = renderRouteAsMarkdown(rawPath)

  if (!markdown) {
    return new NextResponse('# 404 — Markdown Document Not Found\n\nInspect https://lionheartadvertising.com/llms.txt for all verified routes.\n', {
      status: 404,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'X-Robots-Tag': 'noindex, follow',
        Vary: 'Accept',
      },
    })
  }

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
      Vary: 'Accept',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
