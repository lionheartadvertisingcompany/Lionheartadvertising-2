interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
}

export function Logo({ className = 'h-9 w-auto', variant = 'light' }: LogoProps) {
  const isDark = variant === 'dark'
  const src = isDark ? '/assets/logo-dark-bg.webp' : '/assets/logo-main.webp'

  return (
    <img
      src={src}
      alt="Lion Heart Advertising — AI-Driven Digital Marketing & SEO Agency Logo"
      width={isDark ? 480 : 300}
      height={isDark ? 361 : 222}
      loading={isDark ? 'lazy' : 'eager'}
      decoding="async"
      className={`object-contain ${className}`}
    />
  )
}
