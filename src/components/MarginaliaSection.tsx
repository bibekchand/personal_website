import { useState, type CSSProperties } from 'react'
import ScenePanel from './ScenePanel'
import TextReveal from './TextReveal'

type MarginaliaEntry = {
  date: string
  title: string
  body: string
  dateClassName: string
  iconClassName: string
  hoverClassName: string
}

const MARGINALIA: MarginaliaEntry[] = [
  {
    date: 'FAQ 01 · PETS',
    title: "What's your favorite pet?",
    body: 'Dogs and Cats (Really hard to choose one).',
    dateClassName: 'text-secondary',
    iconClassName: 'text-primary',
    hoverClassName: 'hover:bg-antique-gold/20',
  },
  {
    date: 'FAQ 02 · PHILOSOPHY',
    title: 'Favorite philosopher?',
    body: 'Slavoj Žižek, Frank Herbert, and Voltaire.',
    dateClassName: 'text-secondary',
    iconClassName: 'text-secondary',
    hoverClassName: 'hover:bg-sky-cerulean/20',
  },
  {
    date: 'FAQ 03 · EDUCATION',
    title: "What did I study in bachelor's?",
    body:
      "Glad you asked — if I haven't told you 100 times, I did Electronics Engineering.",
    dateClassName: 'text-tertiary',
    iconClassName: 'text-tertiary',
    hoverClassName: 'hover:bg-terracotta/15',
  },
  {
    date: 'FAQ 04 · COLLEGE',
    title: 'From?',
    body: 'Kantipur Engineering College, Dhapakhel.',
    dateClassName: 'text-on-surface-variant',
    iconClassName: 'text-primary',
    hoverClassName: 'hover:bg-antique-gold/20',
  },
  {
    date: 'FAQ 05 · AI STACK',
    title: 'My AI stack?',
    body:
      'Opencode (Deepseek free model), Stitch (for design), ChatGPT for general.',
    dateClassName: 'text-tertiary',
    iconClassName: 'text-tertiary',
    hoverClassName: 'hover:bg-terracotta/15',
  },
  {
    date: 'FAQ 06 · TECHNOLOGIES',
    title: 'Technologies I use?',
    body:
      'FastAPI, SwiftUI, React, Jetpack Compose (Kotlin), Linux, Neovim (btw).',
    dateClassName: 'text-on-surface-variant',
    iconClassName: 'text-primary',
    hoverClassName: 'hover:bg-antique-gold/20',
  },
  {
    date: 'FAQ 07 · ARTISTS',
    title: 'Favorite artists?',
    body:
      'Kendrick Lamar, Uniyal, Uniq Poet, Bob Marley, Playboi Carti, Young Thug.',
    dateClassName: 'text-secondary',
    iconClassName: 'text-secondary',
    hoverClassName: 'hover:bg-sky-cerulean/20',
  },
]

export default function MarginaliaSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <ScenePanel
      id="marginalia"
      zIndex={40}
      className="relative overflow-hidden bg-surface text-on-surface border-b border-on-surface flex flex-col"
    >
      {/* Bold Sindoor Crimson Editorial Header Band */}
      <div className="relative shrink-0 overflow-hidden bg-primary text-on-primary border-b-4 border-sky-cerulean">
        <div
          aria-hidden="true"
          className="scene-parallax pointer-events-none select-none absolute inset-x-0 -inset-y-16 opacity-[0.12] invert mix-blend-screen bg-repeat bg-top"
          style={
            {
              backgroundImage: "url('/images/thangka_ornament_pattern.png')",
              backgroundSize: '720px auto',
              '--parallax-range': '-28px',
            } as CSSProperties
          }
        />
        <div className="relative w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col items-start">
            <TextReveal
              as="span"
              variant="fade"
              y={8}
              duration={0.5}
              className="inline-block font-label text-label-lg bg-antique-gold text-on-antique-gold px-gutter-sm py-gutter-xs uppercase mb-gutter-sm"
            >
              04 / MARGINALIA
            </TextReveal>
            <TextReveal
              as="h2"
              variant="mask"
              duration={0.85}
              stagger={0.055}
              delay={0.04}
              className="font-display text-display-md-mobile md:text-display-md text-on-primary text-balance"
            >
              FAQs about myself
            </TextReveal>
          </div>
        </div>
      </div>

      {/* Expandable Journal Entries */}
      <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-gutter-sm md:pt-gutter-md pb-gutter-md md:pb-gutter-lg flex flex-col">
        <div
          aria-hidden="true"
          className="scene-parallax pointer-events-none select-none absolute inset-x-0 -inset-y-16 opacity-[0.05] mix-blend-multiply bg-repeat bg-top"
          style={
            {
              backgroundImage: "url('/images/thangka_ornament_pattern.png')",
              backgroundSize: '720px auto',
              '--parallax-range': '-44px',
            } as CSSProperties
          }
        />

        <div className="relative flex-1 min-h-0 flex flex-col divide-y divide-outline-variant">
          {MARGINALIA.map((entry, index) => {
            const open = openIndex === index
            const triggerId = `marginalia-trigger-${index}`
            const panelId = `marginalia-panel-${index}`
            const revealDelay = index * 0.045

            return (
              <article
                key={entry.date}
                className={`transition-colors duration-state-change ${
                  open ? 'bg-surface-container-low' : ''
                }`}
              >
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className={`group w-full text-left grid grid-cols-[1fr_auto] md:grid-cols-12 items-center gap-x-gutter-sm gap-y-gutter-xs md:gap-y-0 py-gutter-sm md:py-[clamp(0.4rem,1.35svh,0.75rem)] px-gutter-sm cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${entry.hoverClassName}`}
                >
                  <TextReveal
                    as="span"
                    variant="fade"
                    y={6}
                    duration={0.5}
                    delay={revealDelay}
                    className={`col-start-1 row-start-1 md:col-auto md:row-auto md:col-span-2 font-label text-label-sm uppercase tabular-nums ${entry.dateClassName}`}
                  >
                    {entry.date}
                  </TextReveal>

                  <TextReveal
                    as="span"
                    variant="fade"
                    y={10}
                    duration={0.55}
                    delay={revealDelay + 0.04}
                    className="col-start-1 col-span-2 row-start-2 md:col-auto md:row-auto md:col-span-9 font-headline text-headline-sm md:text-headline-md leading-[1.2] md:leading-[36px] text-on-surface text-balance"
                  >
                    {entry.title}
                  </TextReveal>

                  <span className="col-start-2 row-start-1 md:col-auto md:row-auto md:col-span-1 flex items-center justify-end">
                    <span
                      className={`material-symbols-outlined text-title-md md:text-title-lg transition-transform duration-surface-enter ease-surface-enter motion-reduce:transition-none ${
                        open ? 'rotate-45' : ''
                      } ${entry.iconClassName}`}
                      aria-hidden="true"
                    >
                      add
                    </span>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!open}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-surface-enter ease-surface-enter motion-reduce:transition-none ${
                    open
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden min-h-0">
                    <div className="grid grid-cols-1 md:grid-cols-12 pb-gutter-md md:pb-gutter-lg px-gutter-sm">
                      <p className="md:col-start-3 md:col-span-8 font-body text-body-sm md:text-body-md leading-[1.55] text-on-surface-variant max-w-prose text-pretty">
                        {entry.body}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </ScenePanel>
  )
}
