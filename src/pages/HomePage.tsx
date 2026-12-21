import { useState } from 'react'
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'
import ExplorationsSection from '../components/ExplorationsSection'
import GallerySection from '../components/GallerySection'
import HeroHeadline from '../components/HeroHeadline'
import MarginaliaSection from '../components/MarginaliaSection'
import ScenePanel from '../components/ScenePanel'
import TextReveal from '../components/TextReveal'
import { useLetterMusic } from '../hooks/useLetterMusic'

export default function HomePage() {
    const { soundEnabled, toggleSound, play } = useLetterMusic()
    const [hintSuppressed, setHintSuppressed] = useState(false)

    const handleToggleSound = () => {
        // After tapping to stop, hide the hint until the user hovers the text again.
        setHintSuppressed(soundEnabled)
        toggleSound()
    }

    return (
        <>
            <ScenePanel
                id="hero"
                zIndex={10}
                className="bg-surface border-b border-on-surface flex flex-col"
            >
                {/* Faint Thangka / Paubha Ornamental Pattern Watermark */}
                <div
                    aria-hidden="true"
                    className="scene-parallax pointer-events-none select-none absolute inset-x-0 -inset-y-16 opacity-10 mix-blend-multiply bg-repeat bg-top"
                    style={{
                        backgroundImage: "url('/images/thangka_ornament_pattern.png')",
                        backgroundSize: '720px auto',
                    }}
                />

                <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-[clamp(1rem,5svh,4rem)] flex flex-col">
                    {/* Top Editorial Masthead Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md mb-[clamp(1rem,3svh,2rem)] border-b border-on-surface">
                        <TextReveal
                            as="span"
                            variant="fade"
                            y={10}
                            duration={0.55}
                            delay={0.05}
                            className="font-label text-label-md bg-antique-gold text-on-antique-gold px-gutter-sm py-gutter-xs uppercase"
                        >
                            NEPAL / DIGITAL ARCHIVE
                        </TextReveal>
                        <TextReveal
                            as="span"
                            variant="fade"
                            y={10}
                            duration={0.55}
                            delay={0.1}
                            className="font-devanagari text-body-md text-secondary font-medium"
                            lang="ne"
                        >
                            अन्तर्द्वन्द्व र अन्वेषण
                        </TextReveal>
                    </div>

                    {/* Asymmetrical Poster Grid */}
                    <div className="flex-1 min-h-0 flex items-start lg:items-center">
                        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
                            {/* Left Vertical Spine + Oversized Typography */}
                            <div className="hero-field lg:col-span-8 xl:col-span-7 flex gap-gutter-md md:gap-gutter-xl items-stretch">
                                {/* Vertical Spine Annotation (Desktop) */}
                                <div className="hidden sm:flex flex-col items-center justify-between py-gutter-xs border-r-2 border-primary pr-gutter-md shrink-0">
                                    <span
                                        className="font-label text-label-sm text-secondary uppercase tracking-widest"
                                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                                    >
                                        KATHMANDU
                                    </span>
                                    <span className="w-1 flex-1 bg-antique-gold my-gutter-md" aria-hidden="true" />
                                    <span
                                        className="font-label text-label-sm text-secondary uppercase tabular-nums"
                                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                                    >
                                        VOL. IV
                                    </span>
                                </div>

                                <div className="flex flex-col gap-gutter-lg flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                                        <TextReveal
                                            as="p"
                                            variant="fade"
                                            y={10}
                                            duration={0.6}
                                            delay={0.15}
                                            className="font-label text-label-lg text-secondary uppercase tracking-widest"
                                        >
                                            BIBEK CHAND.
                                        </TextReveal>
                                        <button
                                            type="button"
                                            onClick={handleToggleSound}
                                            aria-pressed={soundEnabled}
                                            data-enabled={soundEnabled ? 'true' : 'false'}
                                            data-suppressed={hintSuppressed ? 'true' : 'false'}
                                            className={`hero-sound-toggle inline-flex items-center gap-gutter-xs border px-gutter-sm py-gutter-xs font-label text-label-sm uppercase transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${soundEnabled
                                                ? 'border-primary bg-primary text-on-primary'
                                                : 'border-on-surface/25 bg-surface text-on-surface-variant hover:border-primary hover:text-primary'
                                                }`}
                                        >
                                            <span
                                                className="material-symbols-outlined text-[16px] leading-none"
                                                aria-hidden="true"
                                            >
                                                {soundEnabled ? 'volume_up' : 'volume_off'}
                                            </span>
                                            <span>
                                                {soundEnabled ? 'Tap again to stop' : 'Tap to play the sound'}
                                            </span>
                                        </button>
                                    </div>

                                    <HeroHeadline
                                        onLetterPlay={play}
                                        onFieldClick={handleToggleSound}
                                        onFieldHover={() => setHintSuppressed(false)}
                                    />

                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-end pt-gutter-md border-t border-on-surface">
                                        <TextReveal
                                            as="p"
                                            variant="words"
                                            y={16}
                                            duration={0.6}
                                            stagger={0.045}
                                            wordsPerGroup={4}
                                            delay={0.15}
                                            className="sm:col-span-8 font-body text-body-lg text-on-surface-variant text-pretty"
                                        >
                                            Hi, I am Bibek Chand. I am from Chainpur, Bardiya. I am a software developer from Nepal. Did you like the website? You want to say hello or just want to check out the page. You're welcome. Feel free to reach out via <a className="underline underline-offset-4" href="mailto:bibekchand843@gmail.com">email</a>.
                                        </TextReveal>
                                        <div className="sm:col-span-4 flex sm:justify-end">
                                            <a
                                                href="#explorations"
                                                className="inline-flex items-center gap-gutter-xs font-label text-label-lg bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary px-gutter-md py-gutter-sm uppercase transition-colors duration-state-change"
                                            >
                                                <span>Enter Archive</span>
                                                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                                                    south_east
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Contemporary Nepali Paubha + Architectural Graphic Plate */}
                            <div className="lg:col-span-4 xl:col-span-5 flex flex-col items-center lg:items-end gap-gutter-sm">
                                <div className="w-full max-w-[min(18rem,32svh)] sm:max-w-[min(22rem,40svh)] lg:max-w-[min(24rem,42svh)] xl:max-w-[min(30rem,56svh)] aspect-square overflow-hidden border-2 border-on-surface bg-surface-container">
                                    <img
                                        src="/images/hero_paubha_plate.jpg"
                                        alt="Contemporary Nepali graphic print blending Paubha mandala geometry, Dhaka weave, pagoda silhouettes, and botanical motifs"
                                        className="scene-parallax-image w-full h-full object-cover"
                                    />
                                </div>
                                <div className="w-full max-w-[min(18rem,32svh)] sm:max-w-[min(22rem,40svh)] lg:max-w-[min(24rem,42svh)] xl:max-w-[min(30rem,56svh)] flex items-center justify-between border-t border-on-surface pt-gutter-xs">
                                    <TextReveal
                                        as="span"
                                        variant="fade"
                                        y={10}
                                        duration={0.55}
                                        delay={0.25}
                                        className="font-label text-label-sm text-on-surface-variant uppercase"
                                    >
                                        FIG 01 · PAUBHA / DHAKA
                                    </TextReveal>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ScenePanel>
            <AboutSection />
            <ExplorationsSection />
            <GallerySection />
            <MarginaliaSection />
            <ContactSection />
        </>
    )
}
