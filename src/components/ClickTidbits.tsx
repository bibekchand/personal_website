import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import {
  THANGKA_TIDBIT_VARIANTS,
  type ThangkaTidbitVariant,
} from '../constants/thangkaCursor'
import { ThangkaTidbitSvg } from './ThangkaCursorArt'

type Tidbit = {
  id: number
  x: number
  y: number
  variant: ThangkaTidbitVariant
  tx: number
  ty: number
  rotate: number
}

const TIDBIT_COUNT = 8
const BURST_DURATION = 440
const BURST_EASE: [number, number, number, number] = [0.2, 0, 0, 1]
const TIDBIT_CLASS: Record<ThangkaTidbitVariant, string> = {
  spark: 'h-2 w-2',
  dot: 'h-[5px] w-[5px]',
}

export function ClickTidbits() {
  const reduceMotion = useReducedMotion()
  const [tidbits, setTidbits] = useState<Tidbit[]>([])
  const idRef = useRef(0)
  const timeoutsRef = useRef<number[]>([])

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      // Ignore non-primary button clicks (e.g. right click)
      if (event.button !== 0) return

      const batch: Tidbit[] = []
      for (let i = 0; i < TIDBIT_COUNT; i++) {
        const angle =
          ((Math.PI * 2) / TIDBIT_COUNT) * i + (Math.random() * 0.25 - 0.125)
        const distance = 20 + (i % 2) * 10
        const id = ++idRef.current

        batch.push({
          id,
          x: event.clientX,
          y: event.clientY,
          variant:
            THANGKA_TIDBIT_VARIANTS[i % THANGKA_TIDBIT_VARIANTS.length] ??
            'spark',
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance,
          rotate: (angle * 180) / Math.PI + 90,
        })
      }

      const ids = new Set(batch.map((tidbit) => tidbit.id))
      setTidbits((prev) => [...prev.slice(-(TIDBIT_COUNT * 6 - 1)), ...batch])

      const timeout = window.setTimeout(
        () => {
          setTidbits((prev) => prev.filter((tidbit) => !ids.has(tidbit.id)))
        },
        reduceMotion ? 400 : BURST_DURATION,
      )
      timeoutsRef.current.push(timeout)
    }

    window.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    })
    return () => window.removeEventListener('pointerdown', handlePointerDown)
  }, [reduceMotion])

  useEffect(() => {
    return () => {
      for (const timeout of timeoutsRef.current) {
        window.clearTimeout(timeout)
      }
      timeoutsRef.current = []
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    >
      <AnimatePresence>
        {tidbits.map((tidbit) => (
          <span
            key={tidbit.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: tidbit.x, top: tidbit.y }}
          >
            <motion.span
              className="block"
              initial={
                reduceMotion
                  ? { opacity: 0, scale: 0.9, rotate: tidbit.rotate }
                  : { opacity: 1, scale: 0.7, rotate: 0, x: 0, y: 0 }
              }
              animate={
                reduceMotion
                  ? { opacity: [0, 1, 0], scale: 1, rotate: tidbit.rotate }
                  : {
                      opacity: 0,
                      scale: 1,
                      rotate: tidbit.rotate,
                      x: tidbit.tx,
                      y: tidbit.ty,
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0.4, ease: 'easeOut' }
                  : { duration: BURST_DURATION / 1000, ease: BURST_EASE }
              }
            >
              <ThangkaTidbitSvg
                variant={tidbit.variant}
                className={TIDBIT_CLASS[tidbit.variant]}
              />
            </motion.span>
          </span>
        ))}
      </AnimatePresence>
    </div>
  )
}
