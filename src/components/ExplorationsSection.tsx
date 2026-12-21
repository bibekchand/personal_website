import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import CaseStudyModal from './CaseStudyModal'
import ScenePanel from './ScenePanel'
import TextReveal from './TextReveal'
import {
  DISCIPLINE_TABS,
  EXPLORATIONS,
  type Exploration,
  type ExplorationDiscipline,
} from '../constants/explorations'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const DEFAULT_ACTION_LABEL = 'Case Study →'

type ExplorationSpreadProps = {
  exploration: Exploration
  /** Even indexes put the placeholder panel on the left, odd on the right. */
  imageOnRight: boolean
  isLast: boolean
  onOpenCase: (id: string) => void
}

function ExplorationSpread({
  exploration,
  imageOnRight,
  isLast,
  onOpenCase,
}: ExplorationSpreadProps) {
  const articleRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const mediaInnerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      const article = articleRef.current
      const media = mediaRef.current
      const mediaInner = mediaInnerRef.current
      const title = titleRef.current
      const description = descriptionRef.current
      const action = article?.querySelector<HTMLElement>('[data-project-action]')
      if (!article || !media || !mediaInner || !title || !description) {
        return
      }

      const metaTags = article.querySelectorAll<HTMLElement>('[data-project-meta]')
      const techTags = article.querySelectorAll<HTMLElement>('[data-project-tech]')

      const mm = gsap.matchMedia()

      // Entrance: coordinated text + editorial clipping-mask image reveal.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const clipStart = imageOnRight
          ? 'inset(8% 0% 8% 16%)'
          : 'inset(8% 16% 8% 0%)'

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: article,
            start: 'top 78%',
            once: true,
          },
        })

        tl.fromTo(
          media,
          {
            clipPath: clipStart,
            scale: 1.06,
            opacity: 0.75,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
          },
          0,
        )

        if (metaTags.length > 0) {
          tl.from(
            metaTags,
            {
              opacity: 0,
              y: 12,
              duration: 0.45,
              stagger: 0.06,
              ease: 'power2.out',
            },
            0.1,
          )
        }

        tl.from(
          title,
          {
            opacity: 0,
            y: 35,
            duration: 0.8,
            ease: 'power3.out',
          },
          0.18,
        ).from(
          description,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power2.out',
          },
          0.4,
        )

        if (techTags.length > 0) {
          tl.from(
            techTags,
            {
              opacity: 0,
              y: 12,
              duration: 0.4,
              stagger: 0.07,
              ease: 'power2.out',
            },
            0.6,
          )
        }

        if (action) {
          tl.from(
            action,
            {
              opacity: 0,
              y: 10,
              duration: 0.4,
              ease: 'power2.out',
            },
            0.78,
          )
        }
      })

      // Subtle image parallax inside its clipped frame (desktop only).
      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const isContained = exploration.imageFit !== 'cover'
          gsap.fromTo(
            mediaInner,
            {
              yPercent: isContained ? -2 : -4,
              scale: isContained ? 1 : 1.08,
            },
            {
              yPercent: isContained ? 2 : 4,
              scale: isContained ? 1 : 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: article,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            },
          )
        },
      )

      return () => mm.revert()
    },
    { scope: articleRef },
  )

  return (
    <article
      ref={articleRef}
      data-project
      data-category={exploration.discipline}
      data-case-id={exploration.id}
      className={`exploration-card project ${
        imageOnRight ? 'image-right' : 'image-left'
      } grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center ${
        isLast ? '' : 'pb-gutter-xl md:pb-[96px] border-b border-on-surface'
      }`}
    >
      {/* Placeholder panel (swap for the final artwork when provided) */}
      <div
        className={`overflow-hidden border-2 ${exploration.frameClassName} bg-surface-container p-gutter-md md:p-gutter-lg ${
          imageOnRight ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7'
        }`}
      >
        <div
          ref={mediaRef}
          className="project-media overflow-hidden aspect-[16/10] border border-dashed border-outline-variant bg-surface-container-low/60"
        >
          <div
            ref={mediaInnerRef}
            className={`project-media-inner h-full w-full ${
              exploration.image
                ? ''
                : 'flex flex-col items-center justify-center gap-gutter-md px-gutter-lg text-center'
            }`}
          >
            {exploration.image ? (
              <img
                src={exploration.image}
                alt={exploration.imageAlt}
                className={`h-full w-full ${
                  exploration.imageFit === 'cover'
                    ? 'object-cover'
                    : 'object-contain'
                }`}
                loading="lazy"
              />
            ) : (
              <>
                <span className="font-display text-display-md text-on-surface/25 tabular-nums">
                  {exploration.index}
                </span>
                <span className="font-label text-label-lg text-on-surface-variant uppercase">
                  Image placeholder
                </span>
                <span className="font-body text-body-sm text-on-surface-variant max-w-xs text-pretty">
                  {exploration.imageNote}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Editorial copy */}
      <div
        className={`flex flex-col gap-gutter-md lg:col-span-5 ${
          imageOnRight ? 'lg:order-1 lg:pr-gutter-lg' : 'lg:pl-gutter-lg'
        }`}
      >
        <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
          <span
            data-project-meta
            className={`font-label text-label-sm uppercase px-gutter-sm py-gutter-xs ${exploration.tagClassName}`}
          >
            {exploration.index} · {exploration.category}
          </span>
          {exploration.year ? (
            <span
              data-project-meta
              className="font-label text-label-sm text-on-surface-variant tabular-nums"
            >
              {exploration.year}
            </span>
          ) : null}
        </div>

        <h3
          ref={titleRef}
          className="font-headline text-headline-lg-mobile md:text-headline-lg leading-[1.08] text-on-surface text-balance"
        >
          {exploration.title}
        </h3>

        <p
          ref={descriptionRef}
          className="font-body text-body-lg text-on-surface-variant text-pretty"
        >
          {exploration.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-variant">
          <span className="flex flex-wrap items-center gap-x-gutter-sm font-label text-label-sm text-on-surface-variant tabular-nums">
            {exploration.tech.split(' · ').map((token, index, tokens) => (
              <span
                key={token}
                data-project-tech
                className={`inline-flex items-center gap-gutter-sm ${
                  index < tokens.length - 1
                    ? "after:content-['·'] after:text-on-surface-variant"
                    : ''
                }`}
              >
                {token}
              </span>
            ))}
          </span>
          {exploration.reportUrl ? (
            <a
              href={exploration.reportUrl}
              data-project-action
              target="_blank"
              rel="noopener noreferrer"
              className={`shrink-0 whitespace-nowrap font-label text-label-lg uppercase px-gutter-lg py-gutter-sm transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${exploration.actionClassName}`}
            >
              {exploration.actionLabel ?? DEFAULT_ACTION_LABEL}
            </a>
          ) : (
            <button
              data-project-action
              type="button"
              onClick={() => onOpenCase(exploration.id)}
              aria-haspopup="dialog"
              className={`shrink-0 whitespace-nowrap font-label text-label-lg uppercase px-gutter-lg py-gutter-sm transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${exploration.actionClassName}`}
            >
              {exploration.actionLabel ?? DEFAULT_ACTION_LABEL}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function ExplorationsSection() {
  const [filter, setFilter] = useState<ExplorationDiscipline>('all')
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const visibleExplorations = useMemo(
    () =>
      EXPLORATIONS.filter(
        (exploration) =>
          filter === 'all' || exploration.discipline === filter,
      ),
    [filter],
  )
  const activeCase =
    EXPLORATIONS.find((exploration) => exploration.id === activeCaseId) ?? null

  // Recalculate scroll trigger positions after filtering changes layout height.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [filter])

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
      autoHeight
      className="bg-surface text-on-surface border-b border-on-surface"
    >
      <div className="relative w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-[112px]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-lg mb-gutter-xl md:mb-[72px]">
          <div className="max-w-2xl flex flex-col items-start gap-gutter-md">
            <TextReveal
              as="span"
              variant="fade"
              y={8}
              duration={0.5}
              className="font-label text-label-lg bg-sky-cerulean text-on-sky-cerulean px-gutter-sm py-gutter-xs uppercase"
            >
              03 / SELECTED EXPLORATIONS
            </TextReveal>
            <TextReveal
              as="h2"
              variant="mask"
              duration={0.85}
              stagger={0.055}
              delay={0.04}
              className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance"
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
            className="font-body text-body-lg text-on-surface-variant max-w-sm text-pretty"
          >
            Hardware, software, and open-ended research. Each project is an
            extended study in craft, systems, and place.
          </TextReveal>
        </div>

        {/* COMPONENT: tabs-horizontal */}
        <div
          data-component-id="tabs-horizontal"
          data-component-type="tabs"
          data-component-variant="horizontal"
          className="w-full"
        >
          <div
            role="tablist"
            aria-label="Exploration disciplines"
            className="flex flex-wrap items-center gap-x-gutter-xl gap-y-gutter-sm border-b border-on-surface mb-gutter-xl md:mb-[80px]"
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
                  className={`font-label text-label-lg uppercase whitespace-nowrap py-gutter-md border-b-2 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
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

          {/* Editorial Project Spreads */}
          <div
            id="exploration-grid"
            role="tabpanel"
            aria-labelledby={`exploration-tab-${filter}`}
            className="flex flex-col gap-gutter-xl md:gap-[96px]"
          >
            {visibleExplorations.map((exploration, index) => (
              <ExplorationSpread
                key={exploration.id}
                exploration={exploration}
                imageOnRight={index % 2 === 1}
                isLast={index === visibleExplorations.length - 1}
                onOpenCase={handleOpenCase}
              />
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal exploration={activeCase} onClose={handleCloseCase} />
    </ScenePanel>
  )
}
