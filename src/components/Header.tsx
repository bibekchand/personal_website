const PIGMENT_STRIP = [
  'bg-primary',
  'bg-sky-cerulean',
  'bg-antique-gold',
  'bg-secondary',
  'bg-terracotta',
]

const NAV_ITEMS = [
  { numeral: '०२.', label: 'about', href: '#about' },
  { numeral: '०३.', label: 'explorations', href: '#explorations' },
  { numeral: '०४.', label: 'marginalia', href: '#marginalia' },
  { numeral: '०५.', label: 'contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-[70] h-[var(--header-height)] bg-surface border-b border-on-surface flex flex-col">
      {/* Vibrant Pigment Strip */}
      <div className="h-1 w-full shrink-0 grid grid-cols-5" aria-hidden="true">
        {PIGMENT_STRIP.map((colorClass) => (
          <div key={colorClass} className={colorClass} />
        ))}
      </div>

      <div className="flex-1 min-h-0 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin flex items-center justify-between gap-gutter-md">
        <a href="#hero" aria-label="Bibek Chand — Home" className="flex items-center group">
          <img
            src="/images/bibek_chand_wordmark.png"
            alt="Bibek Chand"
            className="h-9 md:h-10 w-auto object-contain mix-blend-multiply"
          />
        </a>

        <nav aria-label="Primary sections" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-nav-indic text-headline-sm tracking-normal text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change inline-flex items-baseline gap-1.5"
            >
              <span className="font-laila text-secondary">{item.numeral}</span>
              <span className="shirorekha lowercase">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <span className="hidden sm:inline-flex items-center gap-gutter-xs font-label text-label-sm bg-sky-cerulean text-on-sky-cerulean px-gutter-sm py-gutter-xs">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              location_on
            </span>
            <span>Bardiya, Nepal</span>
          </span>
          <a
            href="#contact"
            className="md:hidden font-label text-label-md bg-primary text-on-primary uppercase px-gutter-sm py-gutter-xs rounded-sm"
          >
            Connect
          </a>
        </div>
      </div>
    </header>
  )
}
