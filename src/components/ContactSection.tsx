import ScenePanel from './ScenePanel'
import TextReveal from './TextReveal'

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'bibekchand843@gmail.com ↗',
    href: 'mailto:bibekchand843@gmail.com',
    external: false,
  },
  {
    label: 'GitHub',
    value: '@bibekchand ↗',
    href: 'https://github.com/bibekchand',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/bibekchand843 ↗',
    href: 'https://linkedin.com/in/bibekchand843',
    external: true,
  },
]

export default function ContactSection() {
  return (
    <ScenePanel
      id="contact"
      zIndex={50}
      className="relative overflow-hidden bg-sky-cerulean text-on-sky-cerulean border-b border-on-surface flex flex-col"
    >
      <div
        aria-hidden="true"
        className="scene-parallax pointer-events-none select-none absolute inset-x-0 -inset-y-16 opacity-[0.11] mix-blend-multiply bg-repeat bg-top"
        style={{
          backgroundImage: "url('/images/thangka_ornament_pattern.png')",
          backgroundSize: '720px auto',
        }}
      />

      <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-[clamp(0.75rem,3svh,2.5rem)] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(0.75rem,3svh,2rem)] lg:gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col items-start gap-[clamp(0.5rem,1.8svh,1rem)]">
            <TextReveal
              as="span"
              variant="fade"
              y={8}
              duration={0.5}
              className="font-label text-[10px] md:text-label-lg bg-secondary text-on-secondary px-1.5 py-0.5 md:px-gutter-sm md:py-gutter-xs uppercase"
            >
              05 / CONVERSATION
            </TextReveal>

            <TextReveal
              as="h2"
              variant="mask"
              duration={0.9}
              stagger={0.055}
              delay={0.04}
              className="font-display text-[clamp(1.6rem,5.6svh,2.25rem)] md:text-display-md leading-[1.06] text-on-sky-cerulean text-balance"
            >
              There is always something more to understand.
            </TextReveal>

            <TextReveal
              as="p"
              variant="words"
              y={14}
              duration={0.55}
              stagger={0.04}
              wordsPerGroup={4}
              delay={0.1}
              className="font-body text-[13px] leading-[1.45] md:text-body-lg text-on-sky-cerulean max-w-prose text-pretty"
            >
              If something here resonates with you, I&rsquo;d be happy to have
              a conversation.
            </TextReveal>
          </div>

          <div className="lg:col-span-4 flex flex-col border-t lg:border-t-0 lg:border-l-2 border-on-sky-cerulean pt-[clamp(0.4rem,1.6svh,1rem)] lg:pt-0 lg:pl-gutter-xl">
            {CONTACT_LINKS.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : null)}
                className="flex items-center justify-between gap-gutter-md py-[clamp(0.35rem,1.3svh,0.75rem)] px-gutter-sm border-b border-on-sky-cerulean/30 text-on-sky-cerulean hover:bg-antique-gold hover:text-on-antique-gold transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                <TextReveal
                  as="span"
                  variant="fade"
                  y={8}
                  duration={0.5}
                  delay={index * 0.06}
                  className="font-label text-[11px] md:text-label-lg uppercase"
                >
                  {link.label}
                </TextReveal>
                <TextReveal
                  as="span"
                  variant="fade"
                  y={8}
                  duration={0.5}
                  delay={0.05 + index * 0.06}
                  className="font-body text-[12px] md:text-body-md text-right"
                >
                  {link.value}
                </TextReveal>
              </a>
            ))}
          </div>
        </div>
      </div>
    </ScenePanel>
  )
}
