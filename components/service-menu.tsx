import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from '@/lib/contact'

type PriceItem = {
  name: string
  price: string
  note: string
}

const beautyServices: PriceItem[] = [
  { name: 'Full arms wax', price: '₹300', note: 'Regular wax for full arms.' },
  { name: 'Full legs wax', price: '₹500', note: 'Regular wax for full legs.' },
  { name: 'Rica wax · full arms', price: '₹1,000', note: 'Premium Rica wax for full arms only.' },
  { name: 'Facial', price: '₹1,000–₹2,500', note: 'Depends on the facial you choose.' },
  { name: 'Cleansing', price: '₹1,000', note: 'A gentle cleanse for fresh skin.' },
  { name: 'Bleach', price: '₹400', note: 'Ask us about suitability for your skin.' },
]

const makeupServices: PriceItem[] = [
  { name: 'Basic makeup', price: 'From ₹1,500', note: 'A simple, polished look.' },
  { name: 'Party makeup', price: '₹2,000', note: 'Includes hairstyle, eyelashes & saree draping.' },
  { name: 'Premium makeup', price: '₹2,500–₹3,500', note: 'Depends on products and the function.' },
  { name: 'Bridal makeup', price: '₹10,000–₹25,000', note: 'For your wedding-day look.' },
  { name: 'Ring ceremony makeup', price: '₹8,000–₹15,000', note: 'For the engagement celebration.' },
]

const additionalServices = [
  'Threading',
  'Manicure',
  'Pedicure',
  'Hair styling',
  'Haldi makeup',
  'Mehendi-event makeup',
]

function PriceList({
  title,
  subtitle,
  items,
}: {
  title: string
  subtitle: string
  items: PriceItem[]
}) {
  return (
    <div className="flex h-full flex-col border border-border bg-card/60 p-6 sm:p-8">
      <h3 className="font-serif text-3xl">{title}</h3>
      <p className="mt-2 text-sm text-primary">{subtitle}</p>
      <ul className="mt-7">
        {items.map((item) => (
          <li key={item.name}>
            <a
              href={whatsappUrl(item.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${item.name}, ${item.price}, on WhatsApp`}
              className="group flex flex-col gap-3 border-t border-border py-5 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-x-5 sm:gap-y-2.5"
            >
              <span className="min-w-0 sm:flex-1 sm:basis-36">
                <span className="block text-[0.95rem] font-medium transition-colors group-hover:text-primary">
                  {item.name}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.note}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2 sm:pt-0.5">
                <span className="price-tag">{item.price}</span>
                <ArrowUpRight
                  className="size-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ServiceMenu() {
  return (
    <section id="services" className="page-width py-20 md:py-28">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="eyebrow">Price list</p>
        <h2 className="section-heading">
          Clear prices. <em className="text-primary">Beautiful results.</em>
        </h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Beauty services start at ₹300 and makeup at ₹1,500. Ranged prices depend on the treatment, products and
          event. Tap any service to ask about it on WhatsApp — availability and your final quote are confirmed
          there.
        </p>
      </div>

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
        <PriceList title="Beauty services" subtitle="Everyday self-care, at home" items={beautyServices} />
        <PriceList title="Makeup & events" subtitle="Makeup starts at ₹1,500" items={makeupServices} />
      </div>
      <p className="mt-5 text-center text-sm leading-relaxed text-muted-foreground">
        All prices are in Indian rupees. Ranged prices vary by treatment, products and function.
        <br className="hidden sm:block" /> Your exact price is shared on WhatsApp before you book.
      </p>

      <div className="mt-10 border border-border p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h3 className="font-serif text-3xl">Additional services</h3>
          <p className="text-sm text-muted-foreground">Price on enquiry</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {additionalServices.map((service) => (
            <a
              key={service}
              href={whatsappUrl(service)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${service}, price on enquiry, on WhatsApp`}
              className="group flex items-center justify-between gap-4 border border-border px-4 py-4 transition-colors hover:border-primary/50 hover:bg-card"
            >
              <span className="text-sm font-medium">{service}</span>
              <span className="price-tag text-[0.8rem]">Price on enquiry</span>
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Prices for these services are shared on WhatsApp. Mehendi-event makeup covers makeup only; henna
          application is not included.
        </p>
      </div>
    </section>
  )
}
