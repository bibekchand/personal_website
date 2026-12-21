import { useEffect, useRef, type ReactNode } from 'react'

type ScenePanelProps = {
  id: string
  zIndex: number
  className?: string
  children: ReactNode
  sticky?: boolean
  /** Allow the section to grow beyond one viewport (normal flow, no sticky pinning). */
  autoHeight?: boolean
  /** Stick/stack only on desktop (lg+); render naturally in flow below that. */
  stackFromDesktop?: boolean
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
  autoHeight = false,
  stackFromDesktop = false,
}: ScenePanelProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return

    const parent = element.parentElement

    const getPanels = () =>
      Array.from(parent?.children ?? []).filter(
        (child): child is HTMLElement =>
          child instanceof HTMLElement && child.hasAttribute('data-scene-panel'),
      )

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let sectionHeight = element.offsetHeight
    let flowTop = 0
    let headerHeight = 0

    const update = () => {
      frame = 0
      if (reduceMotionQuery.matches) {
        element.style.setProperty('--scene-progress', '0')
        return
      }

      const height = sectionHeight || element.offsetHeight
      if (!height) return

      // Use real flow offsets rather than index * height: earlier panels can be
      // auto-height (e.g. the projects list), so each panel's entry/stick/cover
      // window must be derived from the actual stacked heights before it.
      const enterStart = flowTop + headerHeight - window.innerHeight
      const stickStart = flowTop
      const coverStart = flowTop + height + headerHeight - window.innerHeight
      const coverEnd = flowTop + height

      let progress: number
      if (window.scrollY <= stickStart) {
        const span = Math.max(1, stickStart - enterStart)
        progress = (window.scrollY - enterStart) / span - 1
      } else {
        const span = Math.max(1, coverEnd - coverStart)
        progress = (window.scrollY - coverStart) / span
      }

      element.style.setProperty(
        '--scene-progress',
        Math.max(-1, Math.min(1, progress)).toFixed(4),
      )
    }

    const scheduleUpdate = () => {
      if (frame !== 0) return
      frame = window.requestAnimationFrame(update)
    }

    const measure = () => {
      const panels = getPanels()
      const index = panels.indexOf(element)
      flowTop = panels
        .slice(0, Math.max(0, index))
        .reduce((total, panel) => total + panel.offsetHeight, 0)
      sectionHeight = element.offsetHeight
      headerHeight =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            '--header-height',
          ),
        ) || 0
      scheduleUpdate()
    }

    measure()

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(element)
    if (parent) resizeObserver.observe(parent)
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
      className={`isolate overflow-hidden ${
        autoHeight
          ? 'relative'
          : `section-page ${sticky ? 'scene-panel' : 'relative'} ${
              stackFromDesktop ? 'scene-panel-stack-lg' : ''
            }`
      } ${className}`}
      style={{ zIndex }}
    >
      {children}
    </section>
  )
}
