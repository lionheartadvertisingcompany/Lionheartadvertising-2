import type { SVGProps } from 'react'

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <img
      src="/assets/logo-main.png"
      alt="Lion Heart Advertising Enterprise Logo"
      className={props.className}
      style={{ height: '32px', width: 'auto', objectFit: 'contain' }}
    />
  )
}
