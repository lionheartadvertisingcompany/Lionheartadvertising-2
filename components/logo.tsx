import type { SVGProps } from 'react'

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 2 4 6v6c0 4.5 3.2 8.4 8 10 4.8-1.6 8-5.5 8-10V6l-8-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.5 9 12l3 1.2L15 12l-3-4.5Z"
        fill="currentColor"
      />
      <path
        d="M9 12v2.2c0 1.1.7 2.1 1.8 2.5l1.2.4 1.2-.4c1.1-.4 1.8-1.4 1.8-2.5V12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
