import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import TextReveal from './TextReveal'

gsap.registerPlugin(useGSAP, SplitText)

type HeadlineWord = {
  text: string
  italic?: boolean
  breakBefore?: boolean
}

const HEADLINE_WORDS: HeadlineWord[] = [
  { text: 'I' },
  { text: 'would' },
  { text: 'prefer' },
  { text: 'not', italic: true, breakBefore: true },
  { text: 'to.' },
]

const LETTER_COUNT = HEADLINE_WORDS.reduce(
  (count, word) => count + word.text.length,
  0,
)

const letterFilterId = (index: number) => `hero-letter-ripple-${index}`

type LetterState = {
  element: HTMLElement
  enterTl: gsap.core.Timeline | null
  leaveTl: gsap.core.Timeline | null
}

type HeroHeadlineProps = {
  onLetterPlay: (letter: string) => void
  onFieldClick: () => void
  onFieldHover: () => void
}

export default function HeroHeadline({
  onLetterPlay,
  onFieldClick,
  onFieldHover,
}: HeroHeadlineProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const displacementRefs = useRef<(SVGFEDisplacementMapElement | null)[]>([])
  const letterStatesRef = useRef<LetterState[]>([])
  const onLetterPlayRef = useRef(onLetterPlay)

  useEffect(() => {
    onLetterPlayRef.current = onLetterPlay
  }, [onLetterPlay])

  const handleLetterEnter = (index: number) => {
    const state = letterStatesRef.current[index]
    const displacement = displacementRefs.current[index]
    if (!state || !displacement) return

    // Every letter is its own string: play its own fragment on entering it
    // (the sound hook ignores this while sound is toggled off).
    onLetterPlayRef.current(state.element.textContent ?? '')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    state.leaveTl?.kill()
    state.enterTl?.kill()
    state.element.style.filter = `url(#${letterFilterId(index)})`

    // Deterministic per-letter variation so no two letters move identically.
    const lift = 2.4 + Math.abs(Math.sin((index + 1) * 1.7)) * 2.4
    const tilt = (index % 2 === 0 ? 1 : -1) * (0.8 + ((index * 7) % 5) * 0.2)
    const settleDuration = 0.52 + ((index * 5) % 4) * 0.04

    const timeline = gsap.timeline()
    state.enterTl = timeline

    // Brief ripple that resembles a string plucked and then vibrating out.
    timeline.to(
      displacement,
      { attr: { scale: 5 }, duration: 0.12, ease: 'power2.out' },
      0,
    )
    timeline.to(
      displacement,
      { attr: { scale: 2.2 }, duration: 0.5, ease: 'power3.out' },
      0.14,
    )

    timeline.to(
      state.element,
      {
        y: -lift,
        rotate: tilt,
        duration: 0.12,
        ease: 'power2.out',
      },
      0.015,
    )

    timeline.to(
      state.element,
      {
        y: 0,
        rotate: 0,
        duration: settleDuration,
        ease: 'elastic.out(1, 0.48)',
      },
      0.14,
    )
  }

  const handleLetterLeave = (index: number) => {
    const state = letterStatesRef.current[index]
    const displacement = displacementRefs.current[index]
    if (!state) return

    state.enterTl?.kill()
    state.leaveTl?.kill()

    const timeline = gsap.timeline({
      onComplete: () => {
        if (state.leaveTl !== timeline) return
        state.leaveTl = null
        state.element.style.filter = 'none'
      },
    })
    state.leaveTl = timeline

    if (displacement) {
      timeline.to(
        displacement,
        { attr: { scale: 0 }, duration: 0.4, ease: 'power2.out' },
        0,
      )
    }

    timeline.to(
      state.element,
      {
        y: 0,
        rotate: 0,
        duration: 0.36,
        ease: 'power3.out',
        overwrite: 'auto',
      },
      0,
    )
  }

  useGSAP(
    () => {
      const headline = headlineRef.current
      if (!headline) return

      const wordElements = Array.from(
        headline.querySelectorAll<HTMLElement>('[data-hero-word]'),
      )
      const splits: SplitText[] = []
      const cleanups: (() => void)[] = []
      const letters: LetterState[] = []
      let letterIndex = 0

      for (const wordElement of wordElements) {
        const split = SplitText.create(wordElement, {
          type: 'chars',
          charsClass: 'hero-char',
          aria: 'auto',
        })
        splits.push(split)

        for (const charElement of split.chars) {
          const index = letterIndex++
          const element = charElement as HTMLElement
          const state: LetterState = {
            element,
            enterTl: null,
            leaveTl: null,
          }
          letters.push(state)

          const onEnter = (event: Event) => {
            // Touch taps toggle sound via the field click instead of hover-plucking.
            if ((event as PointerEvent).pointerType === 'touch') return
            handleLetterEnter(index)
          }
          const onLeave = () => handleLetterLeave(index)

          element.addEventListener('pointerenter', onEnter)
          element.addEventListener('pointerleave', onLeave)
          element.addEventListener('pointercancel', onLeave)

          cleanups.push(() => {
            element.removeEventListener('pointerenter', onEnter)
            element.removeEventListener('pointerleave', onLeave)
            element.removeEventListener('pointercancel', onLeave)
          })
        }
      }

      letterStatesRef.current = letters

      return () => {
        for (const cleanup of cleanups) cleanup()
        for (const state of letters) {
          state.enterTl?.kill()
          state.leaveTl?.kill()
          state.element.style.filter = 'none'
        }
        for (const split of splits) split.revert()
        letterStatesRef.current = []
      }
    },
    { scope: headlineRef },
  )

  return (
    <div
      className="hero-headline-field w-fit max-w-full cursor-pointer"
      onClick={onFieldClick}
      onPointerEnter={onFieldHover}
    >
      <svg
        className="pointer-events-none absolute w-0 h-0 overflow-hidden"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {Array.from({ length: LETTER_COUNT }, (_, index) => (
            <filter
              key={index}
              id={letterFilterId(index)}
              x="-20%"
              y="-40%"
              width="140%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.014 0.07"
                numOctaves="2"
                seed={index + 4}
                result={`rippleNoise-${index}`}
              />
              <feDisplacementMap
                ref={(element) => {
                  displacementRefs.current[index] = element
                }}
                in="SourceGraphic"
                in2={`rippleNoise-${index}`}
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          ))}
        </defs>
      </svg>

      <h1
        ref={headlineRef}
        className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance w-fit max-w-full"
      >
        {HEADLINE_WORDS.map((word, index) => (
          <Fragment key={word.text + index}>
            {word.breakBefore ? <br /> : index > 0 ? ' ' : null}
            <span
              data-hero-word
              className={`hero-word${word.italic ? ' italic text-lotus-pink' : ''}`}
            >
              {word.text}
            </span>
          </Fragment>
        ))}
      </h1>
      <TextReveal
        as="p"
        variant="fade"
        y={10}
        duration={0.6}
        delay={0.25}
        className="mt-gutter-sm font-label text-label-md uppercase tracking-widest text-secondary"
      >
        — Slavoj Žižek
      </TextReveal>
    </div>
  )
}
