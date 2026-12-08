import { useId, type SVGProps } from 'react'

import { A_PATH, CUT_PATH, LOOP_PATH } from './auralith-mark-data'

/**
 * Auralith UI brand mark ("laço no pé"): the original A without rings, flat 3-stop gradient,
 * cyan bottom-left to violet top-right on a 64x64 grid. Showcase-only (not exported by the library).
 * Colors come from CSS variables so the light theme can use a slightly darker cyan for contrast.
 */
interface AuralithMarkProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number | string
  title?: string
}

export function AuralithMark({ size = 64, title, ...props }: AuralithMarkProps) {
  const id = useId().replace(/:/g, '')
  const gradientId = `auralith-mark-g-${id}`
  const maskId = `auralith-mark-m-${id}`

  return (
    <svg
      aria-hidden={title ? undefined : true}
      fill="none"
      height={size}
      role={title ? 'img' : undefined}
      viewBox="0 0 64 64"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id={gradientId} x1="10" x2="54" y1="54" y2="14">
          <stop offset="0" style={{ stopColor: 'var(--mark-start, #6fe0ff)' }} />
          <stop offset=".5" style={{ stopColor: 'var(--mark-mid, #687eff)' }} />
          <stop offset="1" style={{ stopColor: 'var(--mark-end, #8b66ff)' }} />
        </linearGradient>
        <mask height="64" id={maskId} maskUnits="userSpaceOnUse" width="64" x="0" y="0">
          <rect fill="#fff" height="64" width="64" />
          <path d={CUT_PATH} stroke="#000" strokeLinecap="round" strokeWidth="11" />
        </mask>
      </defs>
      <path d={LOOP_PATH} mask={`url(#${maskId})`} stroke={`url(#${gradientId})`} strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
      <path d={A_PATH} stroke={`url(#${gradientId})`} strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
    </svg>
  )
}
