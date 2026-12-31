import { MapPin } from 'lucide-react'
import { contact, site } from '@/lib/contact'

const links = [
  { label: 'Services & prices', href: '#services' },
  { label: 'Party package', href: '#party-package' },
  { label: 'How it works', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="page-width grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex flex-col">
            <span className="font-serif text-2xl font-medium">{site.shortName}</span>
            <span className="mt-1.5 text-[0.68rem] tracking-[0.28em] text-primary uppercase">{site.tagline}</span>
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Freelance beauty and makeup services at home in Yamunanagar — from everyday care to bridal looks.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-xs font-medium tracking-[0.2em] text-primary uppercase">Explore</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xs font-medium tracking-[0.2em] text-primary uppercase">Contact</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <li>
              <a href={contact.primaryPhone.href} className="transition-colors hover:text-primary">
                {contact.primaryPhone.display}
              </a>
              <span className="mt-0.5 block text-xs">WhatsApp &amp; calls</span>
            </li>
            <li>
              <a href={contact.alternatePhone.href} className="transition-colors hover:text-primary">
                {contact.alternatePhone.display}
              </a>
              <span className="mt-0.5 block text-xs">Alternate number</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
              {site.area}, Haryana
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="page-width flex flex-col gap-2 pt-6 pb-28 text-xs leading-relaxed text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:pb-6">
          <p>© 2026 {site.name} · Yamunanagar</p>
          <p>Photographs are illustrative of the styles offered.</p>
        </div>
      </div>
    </footer>
  )
}
