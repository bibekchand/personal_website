import { useState } from 'react'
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
      className="bg-surface text-on-surface border-b border-on-surface flex flex-col"
    >
      <div className="relative shrink-0 bg-primary text-on-primary border-b-4 border-sky-cerulean">
        <div className="w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-[clamp(0.5rem,2.2svh,1.75rem)] flex flex-col md:flex-row md:items-end md:justify-between gap-[clamp(0.3rem,1.2svh,1rem)]">
          <div className="flex flex-col items-start gap-[clamp(0.2rem,0.8svh,0.5rem)]">
            <TextReveal
              as="span"
              variant="fade"
              y={8}
              duration={0.5}
              className="font-label text-[10px] md:text-label-lg bg-antique-gold text-on-antique-gold px-1.5 py-0.5 md:px-gutter-sm md:py-gutter-xs uppercase"
            >
              04 / MARGINALIA
            </TextReveal>
            <TextReveal
              as="h2"
              variant="mask"
              duration={0.85}
              stagger={0.055}
              delay={0.04}
              className="font-display text-[clamp(1.15rem,3.8svh,1.25rem)] md:text-display-md leading-[1.06] text-on-primary text-balance"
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
            className="font-body text-[11px] leading-[1.35] md:text-body-md text-on-primary max-w-md text-pretty"
          >
            Notes on engineering craft, visual culture, and quiet observations.
          </TextReveal>
        </div>
      </div>

      <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-[clamp(0.3rem,1.4svh,1.25rem)] flex flex-col">
        <div className="flex-1 min-h-0 flex flex-col border-t border-on-surface">
          {MARGINALIA.map((entry, index) => {
            const open = openIndex === index
            const triggerId = `marginalia-trigger-${index}`
            const panelId = `marginalia-panel-${index}`

            return (
              <article
                key={entry.date}
                className={`border-b border-outline-variant last:border-b-0 transition-colors duration-state-change ${
                  open ? 'bg-surface-container-low' : ''
                }`}
              >
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className={`group w-full text-left grid grid-cols-[1fr_auto] md:grid-cols-12 items-center gap-x-gutter-sm gap-y-0.5 md:gap-y-0 py-[clamp(0.4rem,1.4svh,1rem)] md:py-[clamp(0.6rem,1.8svh,1.35rem)] px-[clamp(0.25rem,1vw,0.75rem)] cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${entry.hoverClassName}`}
                >
                  <TextReveal
                    as="span"
                    variant="fade"
                    y={6}
                    duration={0.5}
                    className={`col-start-1 row-start-1 md:col-auto md:row-auto md:col-span-2 font-label text-[10px] md:text-label-sm uppercase tabular-nums ${entry.dateClassName}`}
                  >
                    {entry.date}
                  </TextReveal>

                  <TextReveal
                    as="span"
                    variant="fade"
                    y={10}
                    duration={0.55}
                    delay={0.04}
                    className="col-start-1 col-span-2 row-start-2 md:col-auto md:row-auto md:col-span-9 font-headline text-[clamp(0.95rem,2.2svh,1.15rem)] md:text-headline-md leading-[1.18] text-on-surface text-balance"
                  >
                    {entry.title}
                  </TextReveal>

                  <span className="col-start-2 row-start-1 md:col-auto md:row-auto md:col-span-1 flex items-center justify-end">
                    <span
                      className={`material-symbols-outlined text-[18px] md:text-title-lg transition-transform duration-surface-enter ease-surface-enter motion-reduce:transition-none ${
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
                    <div className="grid grid-cols-1 md:grid-cols-12 pb-[clamp(0.5rem,1.8svh,1rem)] px-[clamp(0.25rem,1vw,0.75rem)]">
                      <p className="md:col-start-3 md:col-span-8 font-body text-[11.5px] leading-[1.4] md:text-body-md md:leading-[1.55] text-on-surface-variant max-w-prose text-pretty">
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
