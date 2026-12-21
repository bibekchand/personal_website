import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ScenePanel from './ScenePanel'
import TextReveal from './TextReveal'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type GalleryItem = {
  id: string
  number: string
  caption: string
  sideLabel?: string
  alt: string
  note: string
  /** Add a path here when the final photo is ready. */
  image?: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'kathmandu-studio',
    number: '01',
    caption: '01 · MAKING A PCB',
    sideLabel: 'PROCESS',
    alt: 'Hand holding a freshly etched copper PCB while wearing protective gloves',
    note: 'Freshly etched PCB held in gloved hands',
    image: '/images/gallery_05.jpg',
  },
  {
    id: 'bardiya-field-test',
    number: '02',
    caption: '02 · CHAINPUR VILLAGE',
    alt: 'Bibek Chand sitting by a river in his village of Chainpur',
    note: 'By the river in Chainpur village',
    image: '/images/gallery_02.jpg',
  },
  {
    id: 'brass-sindoor',
    number: '03',
    caption: '03 · FOREST WITH THE BROS',
    alt: 'Bibek Chand and his friends standing in a river surrounded by forest foliage',
    note: 'In the forest with friends',
    image: '/images/gallery_03.jpg',
  },
  {
    id: 'night-shaders',
    number: '04',
    caption: '04 · MAKING THE EVM',
    alt: 'Breadboard prototype of the ESP32 biometric electronic voting machine with LCD, keypad, buzzer, and fingerprint sensor wiring',
    note: 'Breadboard prototype of the ESP32 voting machine',
    image: '/images/gallery_04.jpg',
  },
  {
    id: 'workbench-lokta',
    number: '05',
    caption: '05 · USING AN OSCILLOSCOPE',
    alt: 'Tektronix oscilloscope displaying a periodic waveform while testing a circuit',
    note: 'Testing a signal on the oscilloscope',
    image: '/images/gallery_05_oscilloscope.jpg',
  },
]

type GalleryFigureProps = {
  item: GalleryItem
  figureClassName: string
  frameClassName: string
}

function GalleryFigure({
  item,
  figureClassName,
  frameClassName,
}: GalleryFigureProps) {
  const figureRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const mediaInnerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const figure = figureRef.current
      const media = mediaRef.current
      const mediaInner = mediaInnerRef.current
      if (!figure || !media || !mediaInner) return

      const caption = figure.querySelector<HTMLElement>(
        '[data-gallery-caption]',
      )
      const mm = gsap.matchMedia()

      // Editorial frame reveal as the mosaic enters view.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: figure,
            start: 'top 86%',
            once: true,
          },
        })

        tl.fromTo(
          media,
          {
            clipPath: 'inset(6% 0% 6% 0%)',
            scale: 1.04,
            opacity: 0.8,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
          },
          0,
        )

        if (caption) {
          tl.from(
            caption,
            {
              opacity: 0,
              y: 10,
              duration: 0.45,
              ease: 'power2.out',
            },
            0.35,
          )
        }
      })

      // Subtle image drift inside each clipped frame (desktop only).
      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const hasImage = Boolean(item.image)
          gsap.fromTo(
            mediaInner,
            {
              yPercent: hasImage ? -3 : -1.5,
              scale: hasImage ? 1.06 : 1,
            },
            {
              yPercent: hasImage ? 3 : 1.5,
              scale: hasImage ? 1.06 : 1,
              ease: 'none',
              scrollTrigger: {
                trigger: figure,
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
    { scope: figureRef },
  )

  return (
    <figure ref={figureRef} className={figureClassName}>
      <div className={`relative ${frameClassName}`}>
        <div
          ref={mediaRef}
          className="gallery-media absolute inset-0 overflow-hidden bg-surface-container-low"
        >
          <div
            ref={mediaInnerRef}
            className="gallery-media-inner h-full w-full"
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-gutter-sm bg-surface-container-low px-gutter-md text-center">
                <span className="font-display text-display-md text-on-surface/20 tabular-nums">
                  {item.number}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Image placeholder
                </span>
                <span className="font-body text-body-sm text-on-surface-variant max-w-[22ch] text-pretty">
                  {item.note}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <figcaption
        data-gallery-caption
        className={`shrink-0 font-label text-label-sm text-on-surface-variant uppercase pt-gutter-xs border-t border-outline-variant ${
          item.sideLabel ? 'flex items-center justify-between' : ''
        }`}
      >
        <span>{item.caption}</span>
        {item.sideLabel ? (
          <span className="text-tertiary">{item.sideLabel}</span>
        ) : null}
      </figcaption>
    </figure>
  )
}

export default function GallerySection() {
  return (
    <ScenePanel
      id="gallery"
      zIndex={35}
      stackFromDesktop
      className="bg-surface-container text-on-surface border-b border-on-surface flex flex-col"
    >
      <div
        aria-hidden="true"
        className="scene-parallax pointer-events-none select-none absolute inset-x-0 -inset-y-16 opacity-[0.06] mix-blend-multiply bg-repeat bg-top"
        style={{
          backgroundImage: "url('/images/thangka_ornament_pattern.png')",
          backgroundSize: '720px auto',
        }}
      />

      <div className="relative flex w-full max-w-7xl mx-auto flex-1 min-h-0 flex-col px-gutter-md md:px-page-margin py-gutter-xl md:py-section lg:py-gutter-xl">
        <div className="relative shrink-0 flex flex-wrap items-end justify-between gap-gutter-md pb-gutter-md md:pb-gutter-lg mb-gutter-lg md:mb-gutter-xl border-b border-on-surface">
          <div>
            <TextReveal
              as="span"
              variant="fade"
              y={8}
              duration={0.5}
              className="inline-block font-label text-label-lg bg-tertiary text-on-tertiary px-gutter-sm py-gutter-xs uppercase mb-gutter-sm"
            >
              GALLERY
            </TextReveal>
            <TextReveal
              as="h2"
              variant="mask"
              duration={0.85}
              stagger={0.055}
              delay={0.04}
              className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance"
            >
              Glimpses of us
            </TextReveal>
          </div>
          <TextReveal
            as="span"
            variant="fade"
            y={10}
            delay={0.1}
            className="font-label text-label-sm text-tertiary uppercase tabular-nums"
          >
            05 ARCHIVAL FRAMES
          </TextReveal>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch lg:flex-1 lg:min-h-0">
          {/* Tall Portrait Anchor (Left 5 cols) */}
          <GalleryFigure
            item={GALLERY_ITEMS[0]}
            figureClassName="lg:col-span-5 flex flex-col justify-between gap-gutter-xs lg:min-h-0"
            frameClassName="aspect-[3/4] overflow-hidden border-2 border-primary bg-surface lg:aspect-auto lg:flex-1 lg:min-h-0"
          />

          {/* Varied Asymmetric Mosaic (Right 7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg lg:min-h-0">
            {/* Top staggered pair: Wide Field + Tall Detail */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-stretch lg:flex-1 lg:min-h-0">
              <GalleryFigure
                item={GALLERY_ITEMS[1]}
                figureClassName="sm:col-span-7 flex flex-col gap-gutter-xs lg:min-h-0"
                frameClassName="aspect-[4/3] overflow-hidden border-2 border-tertiary bg-surface lg:aspect-auto lg:flex-1 lg:min-h-0"
              />
              <GalleryFigure
                item={GALLERY_ITEMS[2]}
                figureClassName="sm:col-span-5 flex flex-col gap-gutter-xs lg:min-h-0"
                frameClassName="aspect-[3/4] sm:aspect-auto sm:flex-1 overflow-hidden border border-on-surface bg-surface lg:min-h-0"
              />
            </div>

            {/* Bottom staggered pair: Square Night Desk + Wide Workbench */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-stretch lg:flex-1 lg:min-h-0">
              <GalleryFigure
                item={GALLERY_ITEMS[3]}
                figureClassName="sm:col-span-5 flex flex-col gap-gutter-xs lg:min-h-0"
                frameClassName="aspect-square overflow-hidden border border-on-surface bg-surface lg:aspect-auto lg:flex-1 lg:min-h-0"
              />
              <GalleryFigure
                item={GALLERY_ITEMS[4]}
                figureClassName="sm:col-span-7 flex flex-col gap-gutter-xs lg:min-h-0"
                frameClassName="aspect-[16/10] sm:aspect-auto sm:flex-1 overflow-hidden border-2 border-antique-gold bg-surface lg:min-h-0"
              />
            </div>
          </div>
        </div>
      </div>
    </ScenePanel>
  )
}
