import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let activeLenis: Lenis | null = null
let cancelActiveSnap: (() => void) | null = null
let resumeActiveSnap: (() => void) | null = null

/**
 * Pause/resume the shared Lenis instance for overlays such as the case-study
 * dialog. Any pending section snap and the active snap tween are cancelled so
 * the page cannot jump behind the overlay. Returns false when no Lenis
 * instance is active (reduced motion), so callers fall back to native locks.
 */
export function setPageScrollLocked(locked: boolean): boolean {
  if (!activeLenis) return false
  if (locked) {
    cancelActiveSnap?.()
    activeLenis.stop()
  } else {
    activeLenis.start()
    resumeActiveSnap?.()
  }
  return true
}

// Scroll feel: a touch softer than Lenis's default (0.1) and slightly
// damped wheel travel so the page moves with deliberate, paper-like weight.
const SCROLL_LERP = 0.085
const WHEEL_MULTIPLIER = 0.92

// Anchor jumps: short hops stay snappy, long jumps settle over ~1.2s max.
const ANCHOR_DURATION_MIN = 0.7
const ANCHOR_DURATION_MAX = 1.35
const ANCHOR_DURATION_BASE = 0.55
const ANCHOR_DISTANCE_DIVISOR = 4500

// Section snapping: wait for scrolling to go quiet, then gently settle onto
// the nearest major section when it is within half a viewport (so current
// full-page sections always settle, while taller future sections can still
// be read freely in the middle). Never intercepts or locks user input.
const SNAP_IDLE_DELAY_MS = 160
const SNAP_POLL_DELAY_MS = 70
const SNAP_CAPTURE_RATIO = 0.5
const SNAP_MIN_DISTANCE = 10
// Settlement shape: start from the motion's current velocity when the snap
// target lies ahead (Hermite ease), or from rest when reversing, so the glide
// into the section never launches abruptly from a near stop.
const SNAP_HANDOFF_VELOCITY = 0.85
const SNAP_MAX_INITIAL_SLOPE = 2
const SNAP_DURATION_FLOOR = 0.32
const SNAP_DURATION_MIN = 0.5
const SNAP_DURATION_MAX = 0.95
const SNAP_DURATION_BASE = 0.42
const SNAP_DURATION_DIVISOR = 1300

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)
const easeInOutQuad = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

/** Cubic Hermite ease starting at normalized slope `m0` and ending at rest. */
const createSettleEase = (m0: number) => (t: number) => {
  const t2 = t * t
  const t3 = t2 * t
  return 3 * t2 - 2 * t3 + m0 * (t3 - 2 * t2 + t)
}

const SCROLL_KEYS = new Set([
  'ArrowDown',
  'ArrowUp',
  'PageDown',
  'PageUp',
  ' ',
  'Spacebar',
  'Home',
  'End',
])

const INTERACTIVE_SPACE_TARGET =
  'button, a[href], input, select, textarea, summary, [contenteditable="true"], [role="button"], [role="tab"], [role="link"]'

const getHeaderHeight = () =>
  Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
  ) || 0

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const getMaxScroll = () => {
  const scrollingElement = document.scrollingElement ?? document.documentElement
  return Math.max(0, scrollingElement.scrollHeight - window.innerHeight)
}

/**
 * Major scroll stops: one per full-page ScenePanel plus the footer end when a
 * footer sits below the final panel. Sticky panels keep sticky heights in flow,
 * so each section's resting position is the combined height of the panels
 * before it (the page itself starts directly below the header).
 */
const getSnapPoints = (): number[] => {
  const maxScroll = getMaxScroll()
  const panels = Array.from(
    document.querySelectorAll<HTMLElement>('[data-scene-panel]'),
  )
  const points: number[] = []
  let flowOffset = 0

  for (const panel of panels) {
    points.push(clamp(flowOffset, 0, maxScroll))
    flowOffset += panel.offsetHeight
  }

  const lastPanelStop = points[points.length - 1]
  if (
    lastPanelStop !== undefined &&
    document.querySelector('footer') &&
    maxScroll > lastPanelStop + 2
  ) {
    points.push(maxScroll)
  }

  return points
}

/**
 * Resolve the document scroll position for an in-page target.
 *
 * ScenePanels are `position: sticky`, so their live bounding rect is not a
 * reliable flow position once they've stuck. Their flow offset is instead the
 * combined height of the panels before them, which also respects
 * `.section-page`'s `scroll-margin-top: var(--header-height)`.
 */
const getTargetScrollY = (id: string): number | null => {
  const element = document.getElementById(id)
  if (!element) return null

  const maxScroll = getMaxScroll()

  let targetY: number
  if (element.hasAttribute('data-scene-panel')) {
    const panels = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scene-panel]'),
    )
    const index = panels.indexOf(element)
    targetY = panels
      .slice(0, Math.max(0, index))
      .reduce((total, panel) => total + panel.offsetHeight, 0)
  } else {
    targetY =
      element.getBoundingClientRect().top + window.scrollY - getHeaderHeight()
  }

  return clamp(targetY, 0, maxScroll)
}

const getTargetScrollYFromHash = (hash: string): number | null => {
  if (!hash || hash === '#') return null

  let id = hash.slice(1)
  try {
    id = decodeURIComponent(id)
  } catch {
    // Keep the raw hash fragment if it is not valid URI-encoded text.
  }

  return getTargetScrollY(id)
}

const getNearestStop = (points: number[], y: number) => {
  let stop = points[0]
  let distance = Number.POSITIVE_INFINITY
  for (const candidate of points) {
    const candidateDistance = Math.abs(candidate - y)
    if (candidateDistance < distance) {
      stop = candidate
      distance = candidateDistance
    }
  }
  return { stop, distance }
}

/**
 * Only settle when close enough to a section stop. Half a viewport covers the
 * midpoint between full-page sections (their height is slightly under 100svh
 * because of the header), so every current section snaps to the nearest one
 * while content taller than a viewport keeps a free-scrolling middle band.
 */
const getSnapTargetFrom = (
  referenceY: number,
  minDistance: number,
): number | null => {
  const points = getSnapPoints()
  if (points.length === 0) return null

  const { stop, distance } = getNearestStop(points, referenceY)
  if (distance < minDistance) return null
  if (distance > window.innerHeight * SNAP_CAPTURE_RATIO) return null
  return stop
}

const getSnapTarget = (y: number): number | null =>
  getSnapTargetFrom(y, SNAP_MIN_DISTANCE)

const isTypingTarget = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
}

/**
 * Smooth scrolling with Lenis, driven by GSAP's ticker so both share one rAF
 * loop, plus gentle idle section snapping. Stacking remains native CSS sticky;
 * Lenis only interpolates the window scroll position, which keeps sticky
 * pages, anchors, parallax and touch scrolling intact.
 *
 * Input is never intercepted or locked: wheel/touch/keyboard events stay
 * native to Lenis/browser. Once input has gone quiet and Lenis's glide has
 * decelerated, Lenis tweens to the nearest major section with a short eased
 * settle. Any fresh user input immediately cancels that settle so scrolling
 * always feels free.
 *
 * Why not ScrollTrigger `snap`? ScrollTrigger's snap is coupled to its own
 * scrubbed trigger animations and writes scroll positions directly, which
 * conflicts with Lenis's smooth wheel interpolation (and would require a
 * scrollerProxy / ScrollSmoother setup). Keeping the settle on Lenis.scrollTo
 * preserves a single scroll engine; ScrollTrigger still updates from Lenis's
 * scroll events for reveals and parallax.
 *
 * Native touch scrolling is left untouched (`syncTouch: false`), keyboard
 * scrolling stays native (`smoothKeyboard: false`), and nothing is created
 * when `prefers-reduced-motion: reduce` is active.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup: (() => void) | null = null

    const setup = () => {
      cleanup?.()
      cleanup = null

      if (reduceMotionQuery.matches) return

      const lenis = new Lenis({
        lerp: SCROLL_LERP,
        wheelMultiplier: WHEEL_MULTIPLIER,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
        gestureOrientation: 'vertical',
        smoothKeyboard: false,
        anchors: false,
        autoRaf: false,
        respectReducedMotion: true,
      })
      activeLenis = lenis

      const tick = (time: number) => {
        // GSAP ticker time is in seconds; Lenis expects milliseconds.
        lenis.raf(time * 1000)
      }
      gsap.ticker.add(tick)
      // Keep scroll updates frame-aligned instead of delaying them.
      gsap.ticker.lagSmoothing(0)

      // Let ScrollTrigger follow Lenis's smoothed scroll every frame.
      const handleLenisScroll = () => {
        ScrollTrigger.update()
      }
      lenis.on('scroll', handleLenisScroll)

      // Recalculate trigger positions once layout/fonts settle.
      let cancelled = false
      ScrollTrigger.refresh()
      if ('fonts' in document) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh()
        })
      }

      let snapTimer: number | null = null
      let resizeTimer: number | null = null
      let isSnapping = false
      let snapToken = 0
      let isTouching = false
      let lastInputAt = 0

      const clearSnapTimer = () => {
        if (snapTimer !== null) {
          window.clearTimeout(snapTimer)
          snapTimer = null
        }
      }

      const cancelSnapTargeting = () => {
        clearSnapTimer()
        snapToken += 1
        isSnapping = false
      }

      const canSnap = () =>
        !cancelled &&
        !isSnapping &&
        !isTouching &&
        !lenis.isStopped &&
        !lenis.isLocked

      const scheduleSnapCheck = (delay = SNAP_IDLE_DELAY_MS) => {
        if (!canSnap()) return
        clearSnapTimer()
        snapTimer = window.setTimeout(runSnapCheck, delay)
      }

      /** Keep a single polling timer alive while Lenis is still gliding. */
      const pollSnapCheck = (delay = SNAP_POLL_DELAY_MS) => {
        if (!canSnap() || snapTimer !== null) return
        snapTimer = window.setTimeout(runSnapCheck, delay)
      }

      const runSnapCheck = () => {
        snapTimer = null
        if (!canSnap()) return

        // Never settle before the user has actually stopped providing input.
        if (performance.now() - lastInputAt < SNAP_IDLE_DELAY_MS) {
          pollSnapCheck(SNAP_POLL_DELAY_MS)
          return
        }

        const y = window.scrollY
        let target: number | null
        let duration: number
        let easing: (t: number) => number = easeInOutQuad

        if (lenis.isScrolling === 'smooth') {
          // Let explicit anchor/programmatic navigation finish on its own.
          if (lenis.userData?.navigation) {
            pollSnapCheck(SNAP_POLL_DELAY_MS)
            return
          }

          // Smooth wheel glides still have momentum; choose the stop from
          // where the wheel gesture is actually headed, not the lagging frame.
          target = getSnapTargetFrom(lenis.targetScroll, 0)
          if (target === null) {
            pollSnapCheck(SNAP_POLL_DELAY_MS)
            return
          }

          const delta = target - y
          const distance = Math.abs(delta)
          if (distance <= 0.5) return

          const velocity = lenis.velocity
          const movingAway =
            Math.abs(velocity) > 0.05 &&
            Math.sign(velocity) !== Math.sign(delta)

          duration = clamp(
            SNAP_DURATION_BASE + distance / SNAP_DURATION_DIVISOR,
            SNAP_DURATION_MIN,
            SNAP_DURATION_MAX,
          )

          if (movingAway) {
            // Reversing direction: wait until Lenis has slowed to a near stop
            // before gliding back, so there is no abrupt velocity flip.
            if (Math.abs(velocity) > SNAP_HANDOFF_VELOCITY) {
              pollSnapCheck(SNAP_POLL_DELAY_MS)
              return
            }
          } else if (Math.abs(velocity) > 0.05) {
            // Continuing in the same direction: hand off early with a Hermite
            // ease whose initial slope matches the current scroll velocity.
            const speed = Math.abs(velocity) * 60 // px per second
            if (
              speed > (SNAP_MAX_INITIAL_SLOPE * distance) / duration
            ) {
              const matchedDuration =
                (SNAP_MAX_INITIAL_SLOPE * distance) / speed
              if (matchedDuration < SNAP_DURATION_FLOOR) {
                // Too fast for this remaining distance to land smoothly yet;
                // let Lenis keep decelerating before handing off.
                pollSnapCheck(SNAP_POLL_DELAY_MS)
                return
              }
              duration = matchedDuration
            }
            const m0 = Math.min(
              SNAP_MAX_INITIAL_SLOPE,
              (speed * duration) / distance,
            )
            easing = createSettleEase(m0)
          }
        } else {
          target = getSnapTarget(y)
          if (target === null) return

          const distance = Math.abs(target - y)
          duration = clamp(
            SNAP_DURATION_BASE + distance / SNAP_DURATION_DIVISOR,
            SNAP_DURATION_MIN,
            SNAP_DURATION_MAX,
          )
        }

        const token = ++snapToken
        isSnapping = true

        lenis.scrollTo(target, {
          duration,
          easing,
          force: true,
          userData: { sectionSnap: true },
          onComplete: () => {
            if (token !== snapToken) return
            isSnapping = false
          },
        })
      }

      /**
       * Cancel an active settle tween when the user starts a new gesture.
       * `lenis.reset()` stops the tween at the current position and resyncs
       * Lenis so the incoming wheel/touch/key gesture continues naturally
       * from where the page is right now.
       */
      const interruptSnap = () => {
        if (!isSnapping) return
        clearSnapTimer()
        snapToken += 1
        isSnapping = false
        lenis.reset()
        scheduleSnapCheck(SNAP_IDLE_DELAY_MS)
      }

      const scrollToY = (y: number, immediate = false) => {
        cancelSnapTargeting()
        if (immediate) {
          lenis.scrollTo(y, { immediate: true, force: true })
          return
        }

        const distance = Math.abs(y - window.scrollY)
        if (distance < 2) return

        const duration = clamp(
          ANCHOR_DURATION_BASE + distance / ANCHOR_DISTANCE_DIVISOR,
          ANCHOR_DURATION_MIN,
          ANCHOR_DURATION_MAX,
        )
        lenis.scrollTo(y, {
          duration,
          easing: easeOutQuart,
          force: true,
          userData: { navigation: true },
        })
      }

      // --- Idle snap scheduling: quiet time after real scroll motion --------
      const handleWindowScroll = () => {
        if (isSnapping || !canSnap()) return
        if (lenis.isScrolling === 'smooth') {
          // Lenis's smooth wheel glide still emits scroll frames; poll for
          // the handoff point instead of restarting the idle clock each frame.
          pollSnapCheck(SNAP_POLL_DELAY_MS)
          return
        }
        scheduleSnapCheck(SNAP_IDLE_DELAY_MS)
      }

      // --- Input interrupts an in-flight settle; nothing is ever blocked ----
      const handleWheelCapture = (event: WheelEvent) => {
        if (event.ctrlKey) return
        lastInputAt = performance.now()
        clearSnapTimer()
        interruptSnap()
      }

      const handleTouchStartCapture = () => {
        lastInputAt = performance.now()
        isTouching = true
        clearSnapTimer()
        interruptSnap()
      }

      const handleTouchMoveCapture = () => {
        lastInputAt = performance.now()
        if (isSnapping) interruptSnap()
      }

      const handleTouchEnd = (event: TouchEvent) => {
        if (event.touches.length > 0) return
        lastInputAt = performance.now()
        isTouching = false
        scheduleSnapCheck(SNAP_IDLE_DELAY_MS)
      }

      const handleKeyDownCapture = (event: KeyboardEvent) => {
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          !SCROLL_KEYS.has(event.key) ||
          isTypingTarget(event.target)
        ) {
          return
        }
        if (
          (event.key === ' ' || event.key === 'Spacebar') &&
          event.target instanceof Element &&
          event.target.closest(INTERACTIVE_SPACE_TARGET)
        ) {
          return
        }
        lastInputAt = performance.now()
        clearSnapTimer()
        interruptSnap()
      }

      const handlePointerDownCapture = () => {
        lastInputAt = performance.now()
        if (isSnapping) interruptSnap()
      }

      const handleAnchorClick = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          lenis.isStopped ||
          lenis.isLocked
        ) {
          return
        }

        const targetNode = event.target
        if (!(targetNode instanceof Element)) return

        const link = targetNode.closest<HTMLAnchorElement>('a[href]')
        if (!link || (link.target && link.target !== '_self')) return
        if (link.hasAttribute('download')) return

        const url = new URL(link.href, window.location.href)
        if (
          url.origin !== window.location.origin ||
          url.pathname !== window.location.pathname ||
          url.search !== window.location.search ||
          !url.hash
        ) {
          return
        }

        const y = getTargetScrollYFromHash(url.hash)
        if (y === null) return

        event.preventDefault()

        if (window.location.hash !== url.hash) {
          window.history.pushState(null, '', url.hash)
        }
        scrollToY(y)
      }

      let historyFrame = 0
      const handleHistoryChange = () => {
        if (historyFrame !== 0) return
        historyFrame = window.requestAnimationFrame(() => {
          historyFrame = 0
          if (lenis.isStopped || lenis.isLocked) return
          const y = getTargetScrollYFromHash(window.location.hash)
          if (y !== null) scrollToY(y)
        })
      }

      const handleResize = () => {
        clearSnapTimer()
        interruptSnap()
        if (resizeTimer !== null) window.clearTimeout(resizeTimer)
        resizeTimer = window.setTimeout(() => {
          resizeTimer = null
          if (cancelled) return
          lenis.resize()
          scheduleSnapCheck(SNAP_IDLE_DELAY_MS)
        }, 150)
      }

      cancelActiveSnap = () => {
        cancelSnapTargeting()
      }
      resumeActiveSnap = () => {
        scheduleSnapCheck(SNAP_IDLE_DELAY_MS)
      }

      window.addEventListener('scroll', handleWindowScroll, { passive: true })
      window.addEventListener('wheel', handleWheelCapture, {
        capture: true,
        passive: true,
      })
      window.addEventListener('touchstart', handleTouchStartCapture, {
        capture: true,
        passive: true,
      })
      window.addEventListener('touchmove', handleTouchMoveCapture, {
        capture: true,
        passive: true,
      })
      window.addEventListener('touchend', handleTouchEnd, { passive: true })
      window.addEventListener('touchcancel', handleTouchEnd, { passive: true })
      window.addEventListener('keydown', handleKeyDownCapture, {
        capture: true,
        passive: true,
      })
      window.addEventListener('pointerdown', handlePointerDownCapture, {
        capture: true,
        passive: true,
      })
      window.addEventListener('resize', handleResize)
      document.addEventListener('click', handleAnchorClick)
      window.addEventListener('popstate', handleHistoryChange)
      window.addEventListener('hashchange', handleHistoryChange)

      // Respect a deep link / restored hash on first load without an animation.
      if (window.location.hash) {
        const initialY = getTargetScrollYFromHash(window.location.hash)
        if (initialY !== null) scrollToY(initialY, true)
      }

      cleanup = () => {
        cancelled = true
        cancelSnapTargeting()
        if (resizeTimer !== null) window.clearTimeout(resizeTimer)
        if (historyFrame !== 0) window.cancelAnimationFrame(historyFrame)
        window.removeEventListener('scroll', handleWindowScroll)
        window.removeEventListener('wheel', handleWheelCapture, {
          capture: true,
        })
        window.removeEventListener('touchstart', handleTouchStartCapture, {
          capture: true,
        })
        window.removeEventListener('touchmove', handleTouchMoveCapture, {
          capture: true,
        })
        window.removeEventListener('touchend', handleTouchEnd)
        window.removeEventListener('touchcancel', handleTouchEnd)
        window.removeEventListener('keydown', handleKeyDownCapture, {
          capture: true,
        })
        window.removeEventListener('pointerdown', handlePointerDownCapture, {
          capture: true,
        })
        window.removeEventListener('resize', handleResize)
        document.removeEventListener('click', handleAnchorClick)
        window.removeEventListener('popstate', handleHistoryChange)
        window.removeEventListener('hashchange', handleHistoryChange)
        lenis.off('scroll', handleLenisScroll)
        gsap.ticker.remove(tick)
        gsap.ticker.lagSmoothing(500, 33)
        if (activeLenis === lenis) activeLenis = null
        if (cancelActiveSnap) cancelActiveSnap = null
        if (resumeActiveSnap) resumeActiveSnap = null
        lenis.destroy()
      }
    }

    setup()
    reduceMotionQuery.addEventListener('change', setup)

    return () => {
      reduceMotionQuery.removeEventListener('change', setup)
      cleanup?.()
    }
  }, [])
}
