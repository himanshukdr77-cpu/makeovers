'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site, whatsappUrl } from '@/lib/contact'

const links = [
  { label: 'Services & prices', href: '#services' },
  { label: 'Party package', href: '#party-package' },
  { label: 'How it works', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <p className="hidden border-b border-border bg-card px-6 py-2 text-center text-xs tracking-[0.16em] text-muted-foreground uppercase sm:block">
        At-home beauty &amp; makeup in {site.area} · Beauty from ₹300 · Makeup from ₹1,500
      </p>
      <div className="page-width flex h-20 items-center justify-between gap-4">
        <a href="#top" className="flex flex-col" aria-label={`${site.name}, back to top`}>
          <span className="font-serif text-2xl leading-none font-medium">{site.shortName}</span>
          <span className="mt-1.5 text-[0.68rem] tracking-[0.28em] text-primary uppercase">{site.tagline}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-link hidden sm:inline-flex"
        >
          Enquire on WhatsApp
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
        <Button
          variant="ghost"
          size="icon-lg"
          className="size-11 text-primary lg:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border px-5 pt-1 pb-5 sm:px-8 lg:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href} className="border-b border-border last:border-0">
                <a href={link.href} onClick={() => setOpen(false)} className="block py-3.5 text-sm">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-link mt-4 w-full sm:hidden"
          >
            Enquire on WhatsApp
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </nav>
      )}
    </header>
  )
}
