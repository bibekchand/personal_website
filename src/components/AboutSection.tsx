import ScenePanel from './ScenePanel'
import TextReveal from './TextReveal'

export default function AboutSection() {
    return (
        <ScenePanel
            id="about"
            zIndex={20}
            className="flex flex-col bg-secondary text-on-secondary border-b border-on-surface"
        >
            {/* Faint Inverted Thangka Ornamental Pattern Background */}
            <div
                aria-hidden="true"
                className="scene-parallax pointer-events-none select-none absolute inset-x-0 -inset-y-16 opacity-[0.12] invert mix-blend-screen bg-repeat bg-top"
                style={{
                    backgroundImage: "url('/images/thangka_ornament_pattern.png')",
                    backgroundSize: '720px auto',
                }}
            />

            <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-[clamp(0.75rem,3svh,2rem)] md:py-[clamp(2rem,7svh,4rem)] flex flex-col">
                {/* Section Marker Strip */}
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md pb-gutter-sm md:pb-gutter-lg mb-[clamp(0.5rem,2svh,2rem)] border-b border-sky-cerulean/40">
                    <TextReveal
                        as="span"
                        variant="fade"
                        y={10}
                        className="font-label text-label-sm sm:text-label-lg bg-antique-gold text-on-antique-gold px-gutter-xs sm:px-gutter-sm py-gutter-xs uppercase tabular-nums"
                    >
                        02 / THE PERSON BEHIND THE WORK
                    </TextReveal>
                    <TextReveal
                        as="span"
                        variant="fade"
                        y={10}
                        delay={0.08}
                        className="hidden sm:inline font-devanagari text-body-md text-lokta-cream font-medium"
                        lang="ne"
                    >
                        जिज्ञासा र सिर्जना
                    </TextReveal>
                </div>

                {/* Editorial Essay + Visual Plate */}
                <div className="flex-1 min-h-0 flex items-center">
                    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-[clamp(0.75rem,2.5svh,1.5rem)] items-center">
                        {/* Visual Plate (Contemporary Paubha Artwork) */}
                        <div className="lg:col-span-5">
                            <figure className="flex flex-col gap-gutter-sm w-full max-w-[min(100%,33svh)] sm:max-w-[min(100%,40svh)] lg:max-w-none">
                                <div className="aspect-[3/2] overflow-hidden border-2 border-sky-cerulean bg-surface-container">
                                    <img
                                        src="/images/about_paubha_plate.jpg"
                                        alt="Contemporary Nepali Paubha painting with cobalt blue, sindoor red, and emerald figures amidst swirling ribbons and butterflies"
                                        className="scene-parallax-image w-full h-full object-cover"
                                    />
                                </div>
                                <TextReveal
                                    as="figcaption"
                                    variant="fade"
                                    y={12}
                                    delay={0.08}
                                    className="pt-gutter-xs flex items-center justify-between gap-gutter-sm border-t border-sky-cerulean/40"
                                >
                                    <span className="font-label text-label-sm text-lokta-cream uppercase">
                                        FIG 02 · CONTEMPORARY PAUBHA
                                    </span>
                                    <span className="font-label text-label-sm text-lokta-cream uppercase tabular-nums">
                                        ECE / SWE
                                    </span>
                                </TextReveal>
                            </figure>
                        </div>

                        {/* Editorial Essay */}
                        <div className="lg:col-span-7 flex flex-col gap-[clamp(0.75rem,2.5svh,1.5rem)]">
                            <TextReveal
                                as="h2"
                                variant="mask"
                                duration={0.9}
                                stagger={0.06}
                                delay={0.05}
                                className="font-display text-display-md-mobile md:text-display-md text-lokta-cream text-balance"
                            >
                                Somewhere between{' '}
                                <span className="italic text-antique-gold">curiosity</span> and
                                creation.
                            </TextReveal>

                            <TextReveal
                                as="p"
                                variant="words"
                                y={18}
                                duration={0.65}
                                stagger={0.06}
                                wordsPerGroup={3}
                                delay={0.12}
                                className="font-body text-body-md md:text-body-lg text-lokta-cream max-w-prose text-pretty"
                            >

                                I have done my Bachelor's Degree in Electronics, Communication and Information engineering and completed in 2083 B.S. (2026 AD). I have done work in web development, mobile app development, agentic AI development and IoT. Check out my <a className="underline underline-offset-4" href="https://github.com/bibekchand" target="_blank" rel="noreferrer noopener">github</a> to view my work. For 1+ year I've been working in the software development industry. I like reading philosophy (which just means I think too much) also I am into sports, anime, <a className="underline underline-offset-4" href="https://open.spotify.com/user/f94vynm5fpkqkbqgbqyneyhyi?si=00c876b6e1124bc4" target="_blank" rel="noreferrer noopener">hiphop/rap.</a> 

                            </TextReveal>

                            {/* 3-Column Quiet Pillars (Vibrant color-coded top rules) */}
                            <div className="grid grid-cols-3 gap-gutter-sm sm:gap-gutter-lg pt-gutter-md sm:pt-gutter-lg">
                                <TextReveal
                                    as="div"
                                    variant="fade"
                                    y={14}
                                    className="border-t-2 border-primary pt-gutter-sm"
                                >
                                    <span className="block font-label text-label-sm text-on-secondary uppercase mb-gutter-xs">
                                        Software
                                    </span>
                                    <p className="font-body text-body-sm text-lokta-cream">
                                        App Development, Web Development, Deployment and Server Management.
                                    </p>
                                </TextReveal>
                                <TextReveal
                                    as="div"
                                    variant="fade"
                                    y={14}
                                    delay={0.08}
                                    className="border-t-2 border-sky-cerulean pt-gutter-sm"
                                >
                                    <span className="block font-label text-label-sm text-on-secondary uppercase mb-gutter-xs">
                                        Hardware
                                    </span>
                                    <p className="font-body text-body-sm text-lokta-cream">
                                        Write Microcontrollers, IoT &amp; Semiconductors.
                                    </p>
                                </TextReveal>
                                <TextReveal
                                    as="div"
                                    variant="fade"
                                    y={14}
                                    delay={0.16}
                                    className="border-t-2 border-antique-gold pt-gutter-sm"
                                >
                                    <span className="block font-label text-label-sm text-on-secondary uppercase mb-gutter-xs">
                                        Also
                                    </span>
                                    <p className="font-body text-body-sm text-lokta-cream">
                                        Philosophy, Non-Conformism, Skepticism, Religious Dogmatism.
                                    </p>
                                </TextReveal>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ScenePanel>
    )
}
