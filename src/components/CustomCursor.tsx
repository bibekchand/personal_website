import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ThangkaCursorVariant } from '../constants/thangkaCursor'
import { ThangkaCursorSvg } from './ThangkaCursorArt'

type CursorMode =
  | 'default'
  | 'button'
  | 'link'
  | 'project'
  | 'clickable'
  | 'text'

const CURSOR_CLASS = 'custom-cursor-active'
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

const MODE_ART: Record<
  CursorMode,
  {
    variant: ThangkaCursorVariant
    size: number
    frame: number
    hotspotX: number
    hotspotY: number
  }
> = {
  default: { variant: 'arrow', size: 28, frame: 32, hotspotX: 3, hotspotY: 3 },
  button: { variant: 'spark', size: 16, frame: 24, hotspotX: 12, hotspotY: 12 },
  link: { variant: 'spark', size: 16, frame: 24, hotspotX: 12, hotspotY: 12 },
  project: { variant: 'arrow', size: 28, frame: 32, hotspotX: 3, hotspotY: 3 },
  clickable: {
    variant: 'spark',
    size: 16,
    frame: 24,
    hotspotX: 12,
    hotspotY: 12,
  },
  text: { variant: 'ibeam', size: 26, frame: 24, hotspotX: 12, hotspotY: 12 },
}

const MODE_SCALE: Record<CursorMode, number> = {
  default: 1,
  button: 1.4,
  link: 1.4,
  project: 1,
  clickable: 1.4,
  text: 1,
}

function getCursorMode(event: PointerEvent): CursorMode {
  const target = event.target
  if (!(target instanceof Element)) return 'default'

  // Keep the I-beam while text is being selected or edited.
  if (event.buttons === 1 && window.getSelection()?.toString()) return 'text'

  if (
    target.closest(
      "[data-cursor='button'], button, [role='button'], input[type='button'], input[type='submit']",
    )
  ) {
    return 'button'
  }

  if (target.closest("[data-cursor='link'], a[href], [role='link']")) {
    return 'link'
  }

  if (
    target.closest("input, textarea, [contenteditable], [data-cursor='text']")
  ) {
    return 'text'
  }

  if (target.closest("[data-cursor='project'], article")) {
    return 'project'
  }

  if (target.closest("summary, label, [tabindex]:not([tabindex='-1'])")) {
    return 'clickable'
  }

  if (target.closest('p, li, blockquote, figcaption')) {
    return 'text'
  }

  return 'default'
}

export function CustomCursor() {
  const reduceMotion = Boolean(useReducedMotion())
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const [pressed, setPressed] = useState(false)

  const hasPointerRef = useRef(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const smoothX = useSpring(x, {
    stiffness: reduceMotion ? 1000 : 220,
    damping: reduceMotion ? 100 : 26,
    mass: reduceMotion ? 0.1 : 0.35,
  })
  const smoothY = useSpring(y, {
    stiffness: reduceMotion ? 1000 : 220,
    damping: reduceMotion ? 100 : 26,
    mass: reduceMotion ? 0.1 : 0.35,
  })

  const cursorX = reduceMotion ? x : smoothX
  const cursorY = reduceMotion ? y : smoothY
  const velocityX = useVelocity(cursorX)
  const tilt = useTransform(velocityX, [-1600, 0, 1600], [10, 0, -10])

  useEffect(() => {
    const media = window.matchMedia(FINE_POINTER_QUERY)
    const syncEnabled = () => setEnabled(media.matches)

    syncEnabled()
    media.addEventListener('change', syncEnabled)
    return () => media.removeEventListener('change', syncEnabled)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const root = document.documentElement

    const setNativeCursorHidden = (hidden: boolean) => {
      if (hidden) {
        if (!root.classList.contains(CURSOR_CLASS)) {
          root.classList.add(CURSOR_CLASS)
        }
        return
      }

      root.classList.remove(CURSOR_CLASS)
    }

    const syncMode = (event: PointerEvent) => {
      const nextMode = getCursorMode(event)
      setMode((current) => (current === nextMode ? current : nextMode))
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return

      if (!hasPointerRef.current) {
        x.jump(event.clientX)
        y.jump(event.clientY)
        if (!reduceMotion) {
          smoothX.jump(event.clientX)
          smoothY.jump(event.clientY)
        }
        hasPointerRef.current = true
      } else {
        x.set(event.clientX)
        y.set(event.clientY)
      }
      setNativeCursorHidden(true)
      setVisible(true)
      syncMode(event)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      setPressed(true)
    }

    const handlePointerUp = (event: PointerEvent) => {
      setPressed(false)
      syncMode(event)
    }

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget) return

      hasPointerRef.current = false
      setVisible(false)
      setPressed(false)
      setNativeCursorHidden(false)
    }

    const handleWindowBlur = () => {
      hasPointerRef.current = false
      setVisible(false)
      setPressed(false)
      setNativeCursorHidden(false)
    }

    document.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    })
    document.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    })
    document.addEventListener('pointerup', handlePointerUp, { passive: true })
    document.addEventListener('pointercancel', handlePointerUp, {
      passive: true,
    })
    document.addEventListener('pointerout', handlePointerOut, {
      passive: true,
    })
    window.addEventListener('blur', handleWindowBlur)

    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('pointerup', handlePointerUp)
      document.removeEventListener('pointercancel', handlePointerUp)
      document.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('blur', handleWindowBlur)
      root.classList.remove(CURSOR_CLASS)
    }
  }, [enabled, reduceMotion, x, y, smoothX, smoothY])

  if (!enabled) return null

  const scale = MODE_SCALE[mode]
  const art = MODE_ART[mode]
  const hotspotX = -(art.hotspotX / art.frame) * art.size
  const hotspotY = -(art.hotspotY / art.frame) * art.size

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[10000]"
      style={{ x: cursorX, y: cursorY, willChange: 'transform' }}
      initial={{ opacity: 0, scale: MODE_SCALE.default }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: pressed ? scale * 0.82 : scale,
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: 'spring', stiffness: 420, damping: 28, mass: 0.25 }
      }
    >
      <div
        className="absolute"
        style={{
          transform: `translate(${hotspotX}px, ${hotspotY}px)`,
        }}
      >
        <motion.div
          style={{
            rotate: reduceMotion ? 0 : tilt,
            transformOrigin: `${(art.hotspotX / art.frame) * 100}% ${(art.hotspotY / art.frame) * 100}%`,
          }}
        >
          <ThangkaCursorSvg
            variant={art.variant}
            style={{ width: art.size, height: art.size }}
            className="block"
          />
        </motion.div>
      </div>
    </motion.div>
  )
}
