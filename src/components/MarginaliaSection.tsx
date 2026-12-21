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
    date: '2026.11 · ESSAY',
    title: 'On incomplete systems and handmade Lokta paper',
    body:
      'Modern software prides itself on appearing finished. Yet enduring artifacts—a sheet of Lokta paper, a carved lintel in Patan—carry their tool marks openly. Tools with room for grain and margin notes become places you can think in.',
    dateClassName: 'text-secondary',
    iconClassName: 'text-primary',
    hoverClassName: 'hover:bg-antique-gold/20',
  },
  {
    date: '2026.08 · TECH NOTE',
    title:
      'Why small microcontrollers still teach us about backend architecture',
    body:
      'With 64 KB of RAM and a flaky radio, every allocation has a physical battery cost. Bringing that parsimony to distributed APIs—bounded queues, deterministic state, honest backpressure—eliminates whole classes of cloud complexity.',
    dateClassName: 'text-secondary',
    iconClassName: 'text-secondary',
    hoverClassName: 'hover:bg-sky-cerulean/20',
  },
  {
    date: '2026.04 · OBSERVATION',
    title: 'Ankhi Jhya lattice geometry as a modular layout grid',
    body:
      'Newari carved windows filter courtyard light through nested wooden proportions without nails. Beside Swiss typographic grids, both solve the same problem: holding high visual density inside calm, breathable boundaries.',
    dateClassName: 'text-tertiary',
    iconClassName: 'text-tertiary',
    hoverClassName: 'hover:bg-terracotta/15',
  },
  {
    date: '2025.12 · REFLECTION',
    title: 'Translation as an engineering problem',
    body:
      'Every tool is an act of translation: voltage into bits, intent into queries, memory into form. Most bugs happen at the boundary where we pretend nothing was lost.',
    dateClassName: 'text-on-surface-variant',
    iconClassName: 'text-primary',
    hoverClassName: 'hover:bg-antique-gold/20',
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
        <div className="relative w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg md:py-gutter-xl flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md md:gap-gutter-lg">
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
              Thoughts, notes &amp; incomplete essays
            </TextReveal>
          </div>
          <TextReveal
            as="p"
            variant="words"
            y={12}
            duration={0.55}
            stagger={0.04}
            wordsPerGroup={4}
            delay={0.1}
            className="font-body text-body-md text-on-primary max-w-md text-pretty"
          >
            Notes on engineering craft, visual culture, and quiet observations.
          </TextReveal>
        </div>
      </div>

      {/* Expandable Journal Entries */}
      <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md md:py-gutter-xl lg:py-section flex flex-col">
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

        <div className="relative flex-1 min-h-0 flex flex-col border-t border-on-surface divide-y divide-outline-variant">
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
                  className={`group w-full text-left grid grid-cols-[1fr_auto] md:grid-cols-12 items-center gap-x-gutter-sm gap-y-gutter-xs md:gap-y-0 py-gutter-sm md:py-gutter-lg px-gutter-sm cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${entry.hoverClassName}`}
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
