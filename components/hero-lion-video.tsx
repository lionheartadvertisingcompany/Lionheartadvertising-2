'use client'

import { useEffect, useState } from 'react'

interface HeroLionVideoProps {
  poster: string
}

/**
 * Desktop-only (>= 1024px) looping lion hero background video.
 * On mobile viewports (< 1024px) and for prefers-reduced-motion users,
 * this component renders nothing so zero video bytes download and mobile LCP
 * paints purely from the instant geo-EXIF WebP lion poster image.
 */
export function HeroLionVideo({ poster }: HeroLionVideoProps) {
  const [enableVideo, setEnableVideo] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 1024px)')
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => {
      setEnableVideo(desktopMq.matches && !motionMq.matches)
    }

    sync()
    desktopMq.addEventListener('change', sync)
    motionMq.addEventListener('change', sync)
    return () => {
      desktopMq.removeEventListener('change', sync)
      motionMq.removeEventListener('change', sync)
    }
  }, [])

  if (!enableVideo) return null

  return (
    <video
      src="/assets/lion-heart-hero.mp4"
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      onCanPlay={() => setReady(true)}
      className={
        'pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_35%] transition-opacity duration-500 ' +
        (ready ? 'opacity-100' : 'opacity-0')
      }
    />
  )
}
