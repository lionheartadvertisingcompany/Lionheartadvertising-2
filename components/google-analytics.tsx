'use client'

import { useEffect } from 'react'
import { GA_MEASUREMENT_ID, trackPhoneCallClick } from '@/lib/analytics'

export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return

    window.dataLayer = window.dataLayer || []
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag() {
        // Google's gtag.js requires the native Arguments object in dataLayer (not a plain Array)
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true })
    }

    const src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
    if (!document.querySelector(`script[src="${src}"]`)) {
      const script = document.createElement('script')
      script.async = true
      script.src = src
      document.head.appendChild(script)
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest?.('a[href^="tel:"]') as HTMLAnchorElement | null
      if (!anchor) return
      const href = anchor.getAttribute('href') || ''
      trackPhoneCallClick({
        phone: href.replace(/^tel:/i, '').trim(),
        linkText: (anchor.textContent || '').trim().slice(0, 80),
        pagePath: window.location.pathname,
      })
    }

    document.addEventListener('click', handleClick, { passive: true })
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
