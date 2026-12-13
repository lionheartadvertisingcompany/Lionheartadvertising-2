import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Lion Heart Advertising — AI SEO, AEO, GEO & 24/7 Voice Agency',
    short_name: 'Lion Heart',
    description:
      'Atlantic Highlands, NJ & Delray Beach, FL agency for Local SEO, AEO, GEO, Next.js web architecture, and 24/7 bilingual AI Voice lead capture.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf8f4',
    theme_color: '#071a2f',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
