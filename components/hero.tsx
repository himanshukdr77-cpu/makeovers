import Image from 'next/image'
import { ArrowDown, ArrowUpRight, Heart, House, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { whatsappUrl } from '@/lib/contact'

const highlights = [
  { label: 'Beauty from', value: '₹300' },
  { label: 'Makeup from', value: '₹1,500' },
  { label: 'Party package', value: '₹2,000' },
]

const touches = [
  { icon: House, label: 'Beauty services at your home' },
  { icon: Sparkles, label: 'Makeup for every occasion' },
  { icon: Heart, label: 'Personal, one-to-one attention' },
]

export function Hero() {
  return (
    <>
      <section className="page-width pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <p className="eyebrow hero-rise flex items-center gap-3">
              <span className="h-px w-7 bg-primary" aria-hidden />
              Freelance beauty &amp; makeup artist
            </p>
            <h1
              className="hero-rise font-serif text-[3.4rem] leading-[1.02] tracking-tight text-balance sm:text-7xl xl:text-[5.4rem]"
              style={{ animationDelay: '80ms' }}
            >
              A little glamour.
              <br />
              A lot of <em className="font-normal text-primary">you.</em>
            </h1>
            <p
              className="hero-rise max-w-md text-base leading-relaxed text-muted-foreground"
              style={{ animationDelay: '160ms' }}
            >
              From an everyday glow to your wedding-day moment — personalised beauty and makeup, brought to your
              home in Yamunanagar.
            </p>
            <div className="hero-rise flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="gold-link">
                <MessageCircle className="size-4" aria-hidden />
                Enquire on WhatsApp
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a href="#book" className="outline-link">
                Request a date
              </a>
              <a href="#services" className="outline-link">
                See the price list
                <ArrowDown className="size-4" aria-hidden />
              </a>
            </div>
            <dl
              className="hero-rise grid w-full max-w-md grid-cols-3 border-y border-border"
              style={{ animationDelay: '320ms' }}
            >
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 border-l border-border py-4 pr-2 pl-4 first:border-l-0 first:pl-0"
                >
                  <dt className="text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">{item.label}</dt>
                  <dd className="font-serif text-2xl leading-none text-primary sm:text-3xl">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p
              className="hero-rise flex items-center gap-2.5 text-sm text-muted-foreground"
              style={{ animationDelay: '380ms' }}
            >
              <MapPin className="size-4 text-primary" aria-hidden />
              At-home appointments in Yamunanagar
            </p>
          </div>
          <figure className="hero-rise relative" style={{ animationDelay: '160ms' }}>
            <div className="overflow-hidden rounded-t-[46%] rounded-b-sm border border-primary/35 p-2">
              <Image
                src="/images/bridal-editorial.png"
                alt="Illustrative bridal look: traditional Indian bridal makeup with soft bronze eyes, gold jewellery and an embroidered dupatta"
                width={1024}
                height={1024}
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="aspect-[4/4.75] w-full rounded-t-[46%] rounded-b-sm object-cover"
              />
            </div>
            <figcaption className="absolute bottom-6 left-3 border border-primary/35 bg-background/95 px-5 py-3.5 md:-left-6 md:px-6 md:py-4">
              <p className="font-serif text-2xl text-foreground italic">Made for your moment.</p>
              <p className="mt-1 text-[0.68rem] tracking-[0.22em] text-primary uppercase">Bridal &amp; occasion looks</p>
            </figcaption>
          </figure>
        </div>
      </section>
      <div className="border-y border-border">
        <div className="page-width grid gap-5 py-6 sm:grid-cols-3">
          {touches.map(({ icon: Icon, label }) => (
            <p key={label} className="flex items-center gap-3 text-sm text-muted-foreground">
              <Icon className="size-5 shrink-0 text-primary" strokeWidth={1.25} aria-hidden />
              {label}
            </p>
          ))}
        </div>
      </div>
    </>
  )
}
