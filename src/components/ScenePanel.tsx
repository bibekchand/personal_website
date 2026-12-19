import { useEffect, useRef, type ReactNode } from 'react'

type ScenePanelProps = {
  id: string
  zIndex: number
  className?: string
  children: ReactNode
  sticky?: boolean
}

/**
 * Full-viewport editorial page that sticks below the sticky header.
 * Later panels use a higher zIndex so each page slides over the previous one
 * as you scroll, producing a stacked-pages scroll effect like an archive.
 *
 * Also exposes `--scene-progress` (-1 while entering, 0 when stuck, 1 while
 * being covered by the next page) so descendants with `.scene-parallax` can
 * drift subtly with scroll.
 */
export default function ScenePanel({
  id,
  zIndex,
  className = '',
  children,
  sticky = true,
}: ScenePanelProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return

    const parent = element.parentElement
    const panels = Array.from(parent?.children ?? []).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child.hasAttribute('data-scene-panel'),
    )
    const stackIndex = Math.max(0, panels.indexOf(element))

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let sectionHeight = element.offsetHeight

    const update = () => {
      frame = 0
      if (reduceMotionQuery.matches) {
        element.style.setProperty('--scene-progress', '0')
        return
      }

      const height = sectionHeight || element.offsetHeight
      if (!height) return

      const rawProgress = window.scrollY / height - stackIndex
      const progress = Math.max(-1, Math.min(1, rawProgress))
      element.style.setProperty('--scene-progress', progress.toFixed(4))
    }

    const scheduleUpdate = () => {
      if (frame !== 0) return
      frame = window.requestAnimationFrame(update)
    }

    const measure = () => {
      sectionHeight = element.offsetHeight
      scheduleUpdate()
    }

    update()

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(element)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', measure)
    reduceMotionQuery.addEventListener('change', scheduleUpdate)

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', measure)
      reduceMotionQuery.removeEventListener('change', scheduleUpdate)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id={id}
      data-scene-panel=""
      className={`section-page isolate overflow-hidden ${sticky ? 'scene-panel' : 'relative'} ${className}`}
      style={{ zIndex }}
    >
      {children}
    </section>
  )
}
