import { useCallback, useMemo, useRef, useState } from 'react'
import CaseStudyModal from './CaseStudyModal'
import ScenePanel from './ScenePanel'
import TextReveal from './TextReveal'
import {
  DISCIPLINE_TABS,
  EXPLORATIONS,
  type Exploration,
  type ExplorationDiscipline,
} from '../constants/explorations'

const ACTION_LABEL = 'Case Study →'

type ExplorationCardProps = {
  exploration: Exploration
  filtered: boolean
  onOpenCase: (id: string) => void
}

function ExplorationAction({
  exploration,
  onOpenCase,
}: Pick<ExplorationCardProps, 'exploration' | 'onOpenCase'>) {
  return (
    <button
      type="button"
      onClick={() => onOpenCase(exploration.id)}
      aria-haspopup="dialog"
      className={`shrink-0 whitespace-nowrap font-label text-[10px] md:text-label-lg uppercase transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${exploration.actionClassName}`}
    >
      {ACTION_LABEL}
    </button>
  )
}

function FeaturedExplorationCard({
  exploration,
  filtered,
  onOpenCase,
}: ExplorationCardProps) {
  return (
    <article
      data-category={exploration.discipline}
      data-case-id={exploration.id}
      className={`exploration-card group min-h-0 border-b border-outline-variant pb-[clamp(0.35rem,1svh,0.6rem)] last:border-b-0 md:border-0 md:pb-0 grid grid-cols-[3rem_1fr] gap-x-2.5 gap-y-0.5 md:flex md:flex-col md:gap-[clamp(0.35rem,1svh,0.6rem)] ${
        filtered ? 'md:col-span-2' : ''
      }`}
    >
      <div
        className={`row-start-1 col-start-1 row-span-4 self-start w-12 h-12 md:col-auto md:row-auto md:order-2 md:w-full md:h-auto md:flex-1 md:min-h-0 overflow-hidden border-2 ${exploration.frameClassName} bg-surface-container`}
      >
        <img
          src={exploration.image}
          alt={exploration.imageAlt}
          className="scene-parallax-image w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="col-start-2 row-start-1 md:col-auto md:row-auto md:order-1 flex items-center justify-between gap-gutter-sm border-b border-outline-variant/70 pb-0.5 md:pb-gutter-xs shrink-0">
        <TextReveal
          as="span"
          variant="fade"
          y={8}
          duration={0.5}
          className={`font-label text-[10px] md:text-label-sm uppercase px-1 py-0.5 md:px-gutter-sm md:py-gutter-xs ${exploration.tagClassName}`}
        >
          {exploration.index} · {exploration.category}
        </TextReveal>
        {exploration.year ? (
          <TextReveal
            as="span"
            variant="fade"
            y={8}
            duration={0.5}
            delay={0.04}
            className="font-label text-[10px] md:text-label-sm text-on-surface-variant tabular-nums"
          >
            {exploration.year}
          </TextReveal>
        ) : null}
      </div>

      <TextReveal
        as="h3"
        variant="words"
        y={14}
        duration={0.6}
        stagger={0.05}
        wordsPerGroup={2}
        delay={0.05}
        className="col-start-2 row-start-2 md:col-auto md:row-auto md:order-3 shrink-0 font-headline text-[clamp(0.95rem,2.6svh,1.65rem)] leading-[1.14] text-on-surface text-balance"
      >
        {exploration.title}
      </TextReveal>

      <TextReveal
        as="p"
        variant="words"
        y={12}
        duration={0.5}
        stagger={0.04}
        wordsPerGroup={5}
        delay={0.1}
        className="col-start-2 row-start-3 md:col-auto md:row-auto md:order-4 font-body text-[10.5px] leading-[1.25] md:text-body-sm md:leading-[1.45] text-on-surface-variant text-pretty"
      >
        {exploration.description}
      </TextReveal>

      <div className="col-start-2 row-start-4 md:col-auto md:row-auto md:order-5 flex items-center justify-end md:justify-between gap-gutter-sm pt-0.5 border-t border-outline-variant/70 shrink-0">
        <span className="hidden md:inline font-label text-label-sm text-on-surface-variant tabular-nums truncate">
          {exploration.tech}
        </span>
        <ExplorationAction
          exploration={exploration}
          onOpenCase={onOpenCase}
        />
      </div>
    </article>
  )
}

function IndexExplorationRow({
  exploration,
  filtered,
  onOpenCase,
}: ExplorationCardProps) {
  return (
    <article
      data-category={exploration.discipline}
      data-case-id={exploration.id}
      className={`exploration-card group grid grid-cols-[1fr_auto] md:grid-cols-12 items-center gap-x-gutter-sm gap-y-0.5 md:gap-x-gutter-md md:gap-y-0 py-[clamp(0.35rem,1.2svh,0.65rem)] px-1 border-b border-outline-variant last:border-b-0 transition-colors duration-state-change hover:bg-sky-cerulean/15 ${
        filtered ? 'md:col-span-2' : 'md:col-span-3'
      }`}
    >
      <TextReveal
        as="span"
        variant="fade"
        y={8}
        duration={0.5}
        className={`col-start-1 row-start-1 md:col-auto md:row-auto md:col-span-2 font-label text-[10px] md:text-label-sm uppercase tabular-nums ${exploration.tagClassName}`}
      >
        {exploration.index} · {exploration.category}
      </TextReveal>

      <TextReveal
        as="h3"
        variant="fade"
        y={12}
        duration={0.55}
        delay={0.04}
        className="col-start-1 col-span-2 row-start-2 md:col-auto md:row-auto md:col-span-4 font-headline text-[clamp(0.95rem,2.3svh,1.35rem)] leading-[1.16] text-on-surface text-balance"
      >
        {exploration.title}
      </TextReveal>

      <TextReveal
        as="p"
        variant="words"
        y={10}
        duration={0.5}
        stagger={0.035}
        wordsPerGroup={5}
        delay={0.06}
        className="col-start-1 col-span-2 row-start-3 md:col-auto md:row-auto md:col-span-4 font-body text-[10.5px] leading-[1.25] md:text-body-sm md:leading-[1.45] text-on-surface-variant text-pretty"
      >
        {exploration.description}
      </TextReveal>

      <div className="col-start-2 row-start-1 md:col-auto md:row-auto md:col-span-2 flex items-center justify-end">
        <ExplorationAction
          exploration={exploration}
          onOpenCase={onOpenCase}
        />
      </div>
    </article>
  )
}

export default function ExplorationsSection() {
  const [filter, setFilter] = useState<ExplorationDiscipline>('all')
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const filtered = filter !== 'all'
  const visibleExplorations = useMemo(
    () =>
      EXPLORATIONS.filter(
        (exploration) =>
          filter === 'all' || exploration.discipline === filter,
      ),
    [filter],
  )
  const featured = visibleExplorations.filter(
    (exploration) => exploration.featured,
  )
  const indexRows = visibleExplorations.filter(
    (exploration) => !exploration.featured,
  )
  const activeCase =
    EXPLORATIONS.find((exploration) => exploration.id === activeCaseId) ?? null

  const handleOpenCase = useCallback((id: string) => {
    setActiveCaseId(id)
  }, [])

  const handleCloseCase = useCallback(() => {
    setActiveCaseId(null)
  }, [])

  const selectTab = (nextFilter: ExplorationDiscipline) => {
    setFilter(nextFilter)
    const nextIndex = DISCIPLINE_TABS.findIndex(
      (tab) => tab.id === nextFilter,
    )
    tabRefs.current[nextIndex]?.focus()
  }

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % DISCIPLINE_TABS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (index - 1 + DISCIPLINE_TABS.length) % DISCIPLINE_TABS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = DISCIPLINE_TABS.length - 1
    }

    if (nextIndex === null) return

    event.preventDefault()
    selectTab(DISCIPLINE_TABS[nextIndex].id)
  }

  return (
    <ScenePanel
      id="explorations"
      zIndex={30}
      className="bg-surface text-on-surface border-b border-on-surface flex flex-col"
    >
      <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-[clamp(0.35rem,1.6svh,1.5rem)] flex flex-col">
        <div className="shrink-0 flex flex-col gap-[clamp(0.25rem,1svh,0.75rem)] md:flex-row md:items-end md:justify-between md:gap-gutter-lg">
          <div className="flex flex-col items-start gap-[clamp(0.2rem,0.9svh,0.6rem)]">
            <TextReveal
              as="span"
              variant="fade"
              y={8}
              duration={0.5}
              className="font-label text-[10px] md:text-label-lg bg-sky-cerulean text-on-sky-cerulean px-1.5 py-0.5 md:px-gutter-sm md:py-gutter-xs uppercase"
            >
              03 / SELECTED EXPLORATIONS
            </TextReveal>
            <TextReveal
              as="h2"
              variant="mask"
              duration={0.85}
              stagger={0.055}
              delay={0.04}
              className="font-display text-[clamp(1.15rem,4.2svh,1.5rem)] md:text-[clamp(2rem,5svh,3.25rem)] leading-[1.06] text-on-surface text-balance"
            >
              Curated artifacts &amp; case studies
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
            className="font-body text-[11px] leading-[1.35] md:text-body-md text-on-surface-variant max-w-md text-pretty"
          >
            Hardware, software, and open-ended research.
          </TextReveal>
        </div>

        <div
          role="tablist"
          aria-label="Exploration disciplines"
          className="shrink-0 mt-[clamp(0.2rem,0.8svh,0.6rem)] flex flex-wrap items-center gap-x-[clamp(0.5rem,1.5vw,1.5rem)] border-b border-on-surface"
        >
          {DISCIPLINE_TABS.map((tab, index) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                type="button"
                role="tab"
                id={`exploration-tab-${tab.id}`}
                aria-selected={active}
                aria-controls="exploration-grid"
                tabIndex={active ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`font-label text-[10px] md:text-label-lg uppercase whitespace-nowrap py-[clamp(0.2rem,0.7svh,0.5rem)] border-b-2 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? 'border-secondary text-secondary'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div
          id="exploration-grid"
          role="tabpanel"
          aria-labelledby={`exploration-tab-${filter}`}
          className={`flex-1 min-h-0 mt-[clamp(0.25rem,1svh,0.75rem)] grid grid-cols-1 content-start gap-x-gutter-sm md:gap-x-gutter-lg gap-y-[clamp(0.25rem,0.9svh,0.75rem)] md:gap-y-[clamp(0.5rem,1.4svh,1rem)] ${
            filtered
              ? 'md:grid-cols-2 md:grid-rows-[minmax(0,1fr)_auto]'
              : 'md:grid-cols-3 md:grid-rows-[minmax(0,1fr)_auto_auto_auto]'
          }`}
        >
          {featured.map((exploration) => (
            <FeaturedExplorationCard
              key={exploration.id}
              exploration={exploration}
              filtered={filtered}
              onOpenCase={handleOpenCase}
            />
          ))}
          {indexRows.map((exploration) => (
            <IndexExplorationRow
              key={exploration.id}
              exploration={exploration}
              filtered={filtered}
              onOpenCase={handleOpenCase}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal exploration={activeCase} onClose={handleCloseCase} />
    </ScenePanel>
  )
}
