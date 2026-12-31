import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from '@/lib/contact'

const looks = [
  {
    name: 'Bridal makeup',
    price: '₹10,000–₹25,000',
    image: '/images/bridal-editorial.png',
    alt: 'Illustrative bridal look: traditional Indian bridal makeup with bronze eyes, gold jewellery and an embroidered dupatta',
    note: 'A refined wedding-day look, planned around your outfit, jewellery and the time of your ceremony.',
  },
  {
    name: 'Ring ceremony makeup',
    price: '₹8,000–₹15,000',
    image: '/images/ring-ceremony.png',
    alt: 'Illustrative engagement look: soft-glam makeup, loose waves and a pastel embroidered lehenga with pearl earrings',
    note: 'Soft, celebratory glamour for your engagement ceremony, done in the comfort of your home.',
  },
]

export function OccasionLooks() {
  return (
    <section aria-labelledby="occasions-heading" className="page-width py-20 md:py-28">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="eyebrow">Wedding &amp; engagement</p>
        <h2 id="occasions-heading" className="section-heading">
          Looks for the days <em className="text-primary">you will remember.</em>
        </h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {looks.map((look) => (
          <article key={look.name} className="group flex flex-col border border-border bg-card/60">
            <div className="overflow-hidden">
              <Image
                src={look.image}
                alt={look.alt}
                width={1024}
                height={1024}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col items-start gap-3 p-6 sm:p-8">
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-3xl">{look.name}</h3>
                <span className="price-tag">{look.price}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{look.note}</p>
              <a
                href={whatsappUrl(look.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground"
              >
                Enquire on WhatsApp
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
