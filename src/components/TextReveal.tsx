import {
  useRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export type TextRevealVariant = 'mask' | 'words' | 'fade'

type TextRevealProps = {
  /** Element to render (h2, p, div, span, figcaption, ...). */
  as?: ElementType
  id?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
  /**
   * mask  — masked word-by-word reveal for major headings (Technique A)
   * words — grouped word opacity + upward move for paragraphs (Technique B)
   * fade  — simple fade + lift for labels and metadata
   */
  variant?: TextRevealVariant
  /** Seconds between words (mask) or word groups (words). */
  stagger?: number
  /** Tween duration in seconds. */
  duration?: number
  /** Upward travel in px for `words` / `fade` variants. */
  y?: number
  /** Starting offset percent for `mask` words (must clear the line box). */
  yPercent?: number
  /** Delay before the reveal starts once triggered, in seconds. */
  delay?: number
  /**
   * Viewport fraction (0–1) the element's top should reach before revealing.
   * 0.86 means it starts as the element enters the lower 14% of the viewport.
   */
  triggerStart?: number
  /** Play only once (default) or reset and replay when scrolled back above. */
  once?: boolean
  /** Words animated together in the `words` variant. */
  wordsPerGroup?: number
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className' | 'id' | 'style'>

const VARIANT_DEFAULTS = {
  mask: { duration: 0.9, stagger: 0.055, yPercent: 110 },
  words: { duration: 0.65, stagger: 0.06, y: 20, wordsPerGroup: 3 },
  fade: { duration: 0.55, y: 12 },
} as const

const getHeaderHeight = () =>
  Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
  ) || 0

/** Layout offset of `element` inside `ancestor` (unaffected by GSAP transforms). */
const getOffsetWithin = (element: HTMLElement, ancestor: HTMLElement) => {
  let offset = 0
  let node: HTMLElement | null = element

  while (node && node !== ancestor) {
    offset += node.offsetTop
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null
  }

  return node === ancestor
    ? offset
    : element.getBoundingClientRect().top - ancestor.getBoundingClientRect().top
}

/** Document flow offset for elements outside a ScenePanel. */
const getDocumentOffsetTop = (element: HTMLElement) => {
  let offset = 0
  let node: HTMLElement | null = element

  while (node) {
    offset += node.offsetTop
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null
  }

  return offset
}

/**
 * Sticky panels freeze their children once they reach the header, so anything
 * below `triggerStart` of the viewport would otherwise wait for extra scroll
 * after the section has already landed (e.g. via an anchor link). Trigger all
 * panel content just before its page finishes rising into place.
 */
const PANEL_ENTRY_LEAD = 0.05

/**
 * Resolve the absolute window scroll position at which an element inside a
 * stacked ScenePanel reaches `triggerStart` of the viewport.
 *
 * Sticky panels freeze their children once stuck, so ScrollTrigger's normal
 * rect measurement would drift on refresh. Instead we derive the position from
 * the stable flow layout: header + preceding panel heights + local offset. This
 * keeps triggers accurate after resizes and deep links without pinning.
 */
const getTriggerScrollY = (element: HTMLElement, triggerStart: number) => {
  const headerHeight = getHeaderHeight()
  const panel = element.closest<HTMLElement>('[data-scene-panel]')

  let documentTop: number
  let panelCap = Number.POSITIVE_INFINITY

  if (panel) {
    const panels = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scene-panel]'),
    )
    let precedingHeight = 0
    for (const candidate of panels) {
      if (candidate === panel) break
      precedingHeight += candidate.offsetHeight
    }
    documentTop =
      headerHeight + precedingHeight + getOffsetWithin(element, panel)
    // Only sticky panels freeze at the header; taller auto-height sections
    // scroll normally, so their children should trigger as they enter view.
    if (
      panel.classList.contains('scene-panel') &&
      getComputedStyle(panel).position === 'sticky'
    ) {
      panelCap = Math.max(
        0,
        precedingHeight - window.innerHeight * PANEL_ENTRY_LEAD,
      )
    }
  } else {
    documentTop = getDocumentOffsetTop(element)
  }

  const target = Math.max(0, documentTop - window.innerHeight * triggerStart)
  return Math.min(target, panelCap)
}

export default function TextReveal({
  as: Tag = 'span',
  id,
  className,
  style,
  children,
  variant = 'mask',
  stagger,
  duration,
  y,
  yPercent,
  delay = 0,
  triggerStart = 0.86,
  once = true,
  wordsPerGroup,
  ...rest
}: TextRevealProps) {
  const elementRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const element = elementRef.current
      if (!element) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let split: SplitText | null = null
        let timeline: gsap.core.Timeline | null = null
        let trigger: ScrollTrigger | null = null
        let hasPlayed = false

        const cleanup = () => {
          trigger?.kill()
          timeline?.kill()
          if (split) {
            split.revert()
            split = null
          } else if (variant === 'fade') {
            gsap.set(element, { clearProps: 'opacity,transform' })
          }
        }

        try {
          const resolvedDuration =
            duration ?? VARIANT_DEFAULTS[variant].duration
          timeline = gsap.timeline({ paused: true, delay })

          if (variant === 'fade') {
            const startY = y ?? VARIANT_DEFAULTS.fade.y
            gsap.set(element, { y: startY, opacity: 0 })
            timeline.to(element, {
              y: 0,
              opacity: 1,
              duration: resolvedDuration,
              ease: 'power2.out',
            })
          } else {
            split = SplitText.create(element, {
              type: 'words',
              ...(variant === 'mask' ? { mask: 'words' as const } : null),
              wordsClass: 'reveal-word',
              aria: 'auto',
            })
            const words = split.words as HTMLElement[]

            if (variant === 'mask') {
              const startYPercent =
                yPercent ?? VARIANT_DEFAULTS.mask.yPercent
              const resolvedStagger =
                stagger ?? VARIANT_DEFAULTS.mask.stagger
              gsap.set(words, { yPercent: startYPercent, opacity: 0 })
              timeline.to(words, {
                yPercent: 0,
                opacity: 1,
                duration: resolvedDuration,
                ease: 'power3.out',
                stagger: resolvedStagger,
              })
            } else {
              const startY = y ?? VARIANT_DEFAULTS.words.y
              const groupSize = Math.max(
                1,
                wordsPerGroup ?? VARIANT_DEFAULTS.words.wordsPerGroup,
              )
              const resolvedStagger =
                stagger ?? VARIANT_DEFAULTS.words.stagger
              gsap.set(words, { y: startY, opacity: 0 })
              for (let index = 0; index < words.length; index += groupSize) {
                const group = words.slice(index, index + groupSize)
                const groupIndex = Math.floor(index / groupSize)
                timeline.to(
                  group,
                  {
                    y: 0,
                    opacity: 1,
                    duration: resolvedDuration,
                    ease: 'power2.out',
                  },
                  groupIndex * resolvedStagger,
                )
              }
            }
          }
        } catch {
          cleanup()
          return
        }

        const play = () => {
          if (!timeline || hasPlayed) return
          hasPlayed = true
          timeline.play(0)
        }

        const reset = () => {
          if (!timeline) return
          hasPlayed = false
          timeline.pause(0)
        }

        try {
          trigger = ScrollTrigger.create({
            start: () => getTriggerScrollY(element, triggerStart),
            end: 'max',
            onEnter: play,
            onLeaveBack: once ? undefined : reset,
          })

          // ScrollTrigger suppresses callbacks during its initial refresh, so
          // reveal anything already in view on load / deep link immediately.
          if (window.scrollY >= getTriggerScrollY(element, triggerStart)) {
            play()
          }
        } catch {
          cleanup()
          return
        }

        return cleanup
      })

      return () => {
        mm.revert()
      }
    },
    {
      dependencies: [
        variant,
        stagger,
        duration,
        y,
        yPercent,
        delay,
        triggerStart,
        once,
        wordsPerGroup,
      ],
      revertOnUpdate: true,
    },
  )

  return (
    <Tag
      ref={elementRef as never}
      id={id}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
