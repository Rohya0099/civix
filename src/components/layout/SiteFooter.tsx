import { COMPANY } from '@/data/company'

const LINKS = [
  { label: 'Email', href: `mailto:${COMPANY.contact.email}` },
  { label: 'Call', href: `tel:${COMPANY.contact.mobile.replace(/\s/g, '')}` },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${COMPANY.contact.whatsapp}?text=Hello%20CIVIX%2C%20I%20would%20like%20to%20discuss%20a%20construction%20project.`,
  },
  {
    label: 'Contact',
    href: `mailto:${COMPANY.contact.email}?subject=CIVIX%20Contact%20Inquiry`,
  },
]

export function SiteFooter() {
  return (
    <footer className="relative z-30 border-t border-white/[0.06] px-[8vw] py-10">
      <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div className="font-display text-2xl tracking-[0.3em] text-white">
          CIV<span className="text-gold">I</span>X
        </div>

        <p className="text-[11px] tracking-[2px] text-white/40">
          Designed &amp; Developed by Rohan Vijaykumar Karande
        </p>

        <nav className="flex flex-wrap justify-center gap-6 md:justify-end" aria-label="Footer navigation">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('https://wa.me') ? '_blank' : undefined}
              rel={link.href.startsWith('https://wa.me') ? 'noopener noreferrer' : undefined}
              className="font-display text-[10px] tracking-[3px] text-white/35 uppercase transition-colors hover:text-gold focus-visible:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.04] pt-6 text-center md:flex-row">
        <p className="hud-text">© 2024 CIVIX Engineering &amp; Construction Pvt. Ltd. All rights reserved.</p>
        <p className="hud-text">ISO 9001:2015 · LEED AP · IS:456 · IS:800</p>
      </div>
    </footer>
  )
}
