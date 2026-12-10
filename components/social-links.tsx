'use client'

import { SOCIAL_PROFILES } from '@/lib/social'

interface SocialLinksProps {
  variant?: 'dark' | 'light'
}

export function SocialLinks({ variant = 'dark' }: SocialLinksProps) {
  const linkClass =
    variant === 'dark'
      ? 'lh-social-pill'
      : 'inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#071a2f]/18 bg-[#f5f7fb] px-3.5 py-2 text-xs font-semibold text-[#071a2f] hover:border-[#0504aa] hover:text-[#0504aa] md:min-h-[34px] md:py-1.5'

  return (
    <nav
      aria-label="Official Social Media Profiles"
      className={variant === 'dark' ? 'lh-social-row' : 'mt-3 flex flex-wrap gap-2'}
    >
      {SOCIAL_PROFILES.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer me"
          className={linkClass}
        >
          {s.label}
        </a>
      ))}
    </nav>
  )
}
