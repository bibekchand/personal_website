export default function FooterColophon() {
  return (
    <footer className="bg-secondary text-on-secondary">
      <div className="w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin py-[clamp(0.75rem,2svh,1.5rem)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <img
            src="/images/placeholder_bibek_chand_signature.svg"
            alt="Bibek Chand"
            className="h-8 w-auto object-contain invert mix-blend-screen"
          />
          <span className="font-label text-label-sm text-lokta-cream uppercase">
            — Between Worlds
          </span>
        </div>
        <span className="font-label text-label-sm text-sky-cerulean uppercase tabular-nums">
          KATHMANDU · 2026 · DIGITAL ARCHIVE
        </span>
      </div>
    </footer>
  )
}
