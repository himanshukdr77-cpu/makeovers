import Image from 'next/image'
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { whatsappUrl } from '@/lib/contact'

const includes = ['Party makeup', 'Hairstyle', 'Eyelashes', 'Saree draping']

export function PartyPackage() {
  return (
    <section id="party-package" className="border-y border-border bg-card">
      <div className="page-width grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="overflow-hidden border border-primary/35 p-2">
          <Image
            src="/images/party-glam.png"
            alt="Illustrative party look: bronze eye makeup, sleek bun with a gold hair accessory and a wine saree with a gold border"
            width={1024}
            height={1024}
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="aspect-square w-full rounded-sm object-cover lg:aspect-[4/5]"
          />
        </div>
        <div className="flex flex-col items-start">
          <p className="eyebrow">The party package</p>
          <h2 className="section-heading mt-4">
            One appointment. <em className="text-primary">Your complete look.</em>
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
            Ready for a celebration? Party makeup brings your makeup, hair and drape together in one at-home
            visit.
          </p>

          <p className="mt-8 font-serif text-6xl leading-none text-primary md:text-7xl">₹2,000</p>
          <p className="mt-2 text-sm text-muted-foreground">Package price · at your home in Yamunanagar</p>

          <ul className="mt-8 grid w-full max-w-lg grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-6 sm:grid-cols-2">
            {includes.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm">
                <Check className="size-4 shrink-0 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Saree draping is included — please keep your own saree ready.
          </p>

          <a
            href={whatsappUrl('the ₹2,000 party makeup package')}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-link mt-8"
          >
            <MessageCircle className="size-4" aria-hidden />
            Enquire about party makeup
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
