interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
}

export function Logo({ className = 'h-9 w-auto', variant = 'light' }: LogoProps) {
  const isDark = variant === 'dark'
  const src = isDark ? '/assets/logo-dark-bg.png' : '/assets/logo-main.png'

  return (
    <img
      src={src}
      alt="Lion Heart Advertising — AI-Driven Digital Marketing & SEO Agency Logo"
      width={isDark ? 480 : 300}
      height={isDark ? 361 : 222}
      className={`object-contain ${className}`}
    />
  )
}
