'use client'

import { SOCIAL_PROFILES } from '@/lib/social'

interface SocialLinksProps {
  variant?: 'dark' | 'light'
}

export function SocialLinks({ variant = 'dark' }: SocialLinksProps) {
  const linkClass =
    variant === 'dark'
      ? 'lh-social-pill'
      : 'lh-pill hover:border-[#0504aa] hover:text-[#0504aa]'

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
