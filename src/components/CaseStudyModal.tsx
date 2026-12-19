import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Exploration } from '../constants/explorations'
import { setPageScrollLocked } from '../hooks/useSmoothScroll'

type CaseStudyModalProps = {
  exploration: Exploration | null
  onClose: () => void
}

const CLOSE_ICON = 'close'

export default function CaseStudyModal({
  exploration,
  onClose,
}: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!exploration) return

    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.documentElement.style.overflow
    const lenisHandled = setPageScrollLocked(true)
    if (!lenisHandled) {
      document.documentElement.style.overflow = 'hidden'
    }

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
      setPageScrollLocked(false)
      document.documentElement.style.overflow = previousOverflow
      restoreFocusRef.current?.focus()
    }
  }, [exploration, onClose])

  if (!exploration) return null

  const sections = [
    { label: '01. Problem', body: exploration.caseStudy.problem },
    {
      label: '02. Approach & Implementation',
      body: exploration.caseStudy.approach,
    },
    {
      label: '03. Technical Decisions',
      body: exploration.caseStudy.decisions,
    },
  ]

  return createPortal(
    <div
      className="fixed inset-0 z-[90] bg-on-surface/70 flex items-center justify-center p-gutter-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="bg-surface text-on-surface border border-on-surface max-w-2xl w-full max-h-[calc(100svh-2rem)] overflow-y-auto p-gutter-lg md:p-gutter-xl rounded-sm flex flex-col gap-gutter-lg"
        data-lenis-prevent
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div className="min-w-0">
            <span className="block font-label text-label-sm text-primary uppercase mb-gutter-xs">
              {exploration.caseStudy.meta}
            </span>
            <h3
              id="case-study-title"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              {exploration.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 shrink-0 bg-surface-container-low text-on-surface border border-outline rounded-sm hover:bg-primary hover:text-on-primary hover:border-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              {CLOSE_ICON}
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {sections.map((section) => (
            <div key={section.label}>
              <h4 className="font-label text-label-md text-secondary uppercase mb-gutter-xs">
                {section.label}
              </h4>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {section.body}
              </p>
            </div>
          ))}

          <div className="bg-surface-container-low border border-outline-variant p-gutter-md rounded-sm">
            <h4 className="font-label text-label-md text-primary uppercase mb-gutter-xs">
              04. Outcome
            </h4>
            <p className="font-body text-body-md text-on-surface text-pretty">
              {exploration.caseStudy.outcome}
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
