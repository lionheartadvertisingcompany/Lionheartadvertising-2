interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
}

export function Logo({ className = 'h-12 w-auto', variant = 'light' }: LogoProps) {
  const isDark = variant === 'dark'
  const src = isDark ? '/assets/logo-dark-bg.webp' : '/assets/logo-main.webp'

  return (
    <img
      src={src}
      alt="Lion Heart Advertising — AI-Driven Digital Marketing & SEO Agency Logo"
      width={isDark ? 365 : 278}
      height={isDark ? 420 : 320}
      loading={isDark ? 'lazy' : 'eager'}
      decoding="async"
      className={`object-contain ${className}`}
    />
  )
}
