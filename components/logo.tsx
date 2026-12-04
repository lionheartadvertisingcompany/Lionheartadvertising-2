interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
}

export function Logo({ className = 'h-9 w-auto', variant = 'light' }: LogoProps) {
  const src = variant === 'dark' ? '/assets/logo-dark-bg.png' : '/assets/logo-main.png'

  return (
    <img
      src={src}
      alt="Lion Heart Advertising — AI-Driven Digital Marketing & SEO Agency Logo"
      className={`object-contain ${className}`}
    />
  )
}
