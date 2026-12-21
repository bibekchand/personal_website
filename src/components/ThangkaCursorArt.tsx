import type { CSSProperties } from 'react'
import type {
  ThangkaCursorVariant,
  ThangkaTidbitVariant,
} from '../constants/thangkaCursor'

const SINDOR = 'var(--color-sindoor-red)'
const INDIGO = 'var(--color-deep-indigo)'
const GOLD = 'var(--color-antique-gold)'

type SvgProps = {
  className?: string
  style?: CSSProperties
}

// Minimal cursor set: a small solid arrow, a small spark for interactive
// elements, and a slim I-beam for text.
export function ThangkaCursorSvg({
  variant,
  className,
  style,
}: SvgProps & { variant: ThangkaCursorVariant }) {
  if (variant === 'spark') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
        style={style}
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill={INDIGO}
        />
      </svg>
    )
  }

  if (variant === 'ibeam') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
        style={style}
      >
        <path
          d="M8 4.5H16M8 19.5H16M12 4.5V19.5"
          stroke={INDIGO}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {/* Small solid arrowhead pointer — hotspot at the tip (3, 3) */}
      <path d="M3 3L25 11.5L11.5 25L3 3Z" fill={SINDOR} />
    </svg>
  )
}

export function ThangkaTidbitSvg({
  variant,
  className,
  style,
}: SvgProps & { variant: ThangkaTidbitVariant }) {
  if (variant === 'dot') {
    return (
      <svg
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        className={className}
        style={style}
      >
        <circle cx="6" cy="6" r="4" fill={SINDOR} />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z"
        fill={GOLD}
      />
    </svg>
  )
}
