import Image from 'next/image'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { contact, whatsappUrl } from '@/lib/contact'

const steps = [
  {
    title: 'Say hello on WhatsApp',
    text: 'Share the service you have in mind, your preferred date and your area in Yamunanagar.',
  },
  {
    title: 'Confirm your look and price',
    text: 'We discuss the look, confirm the final price and check availability for your date.',
  },
  {
    title: 'Meet at your home',
    text: 'Once we both confirm the appointment, everything comes to your doorstep.',
  },
]

export function BookingSections() {
  return (
    <>
      <section id="experience" className="page-width py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="order-last overflow-hidden border border-primary/35 p-2 lg:order-first">
            <Image
              src="/images/skin-glow.png"
              alt="Illustrative skincare look: dewy, glowing skin with soft natural makeup and a silk hair wrap"
              width={1024}
              height={1024}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="aspect-[4/3] w-full rounded-sm object-cover sm:aspect-[4/3] lg:aspect-[4/5]"
            />
          </div>
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="section-heading mt-4">
              Your home. Your comfort. <em className="text-primary">Your glow.</em>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
              Booking your beauty or makeup appointment is simple. Everything is arranged directly with you on
              WhatsApp.
            </p>
            <ol className="mt-8 max-w-xl">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-5 border-t border-border py-6">
                  <span className="font-serif text-3xl leading-none text-primary" aria-hidden>
                    0{index + 1}
                  </span>
                  <span>
                    <span className="block font-serif text-2xl">{step.title}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              A WhatsApp enquiry is not a confirmed appointment — your booking is confirmed only after we agree on
              the details directly.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="border-y border-border bg-card/80">
        <div className="page-width py-16 md:py-24">
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="eyebrow">Booking &amp; contact</p>
            <h2 className="section-heading">
              Your next beautiful day
              <br />
              <em className="text-primary">starts with a hello.</em>
            </h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              Have a function coming up, or just need a little self-care? Send a message with your preferred
              service and date — we will take it from there.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-link mt-1"
            >
              <MessageCircle className="size-4" aria-hidden />
              Chat on WhatsApp
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>

          <ul className="mx-auto mt-12 grid max-w-4xl gap-px border border-border bg-border sm:grid-cols-3">
            <li className="flex flex-col gap-2 bg-card p-6">
              <span className="eyebrow">WhatsApp &amp; calls</span>
              <a
                href={contact.primaryPhone.href}
                className="font-serif text-2xl text-foreground transition-colors hover:text-primary"
              >
                {contact.primaryPhone.display}
              </a>
              <span className="text-sm leading-relaxed text-muted-foreground">
                Enquiries and bookings on WhatsApp
              </span>
            </li>
            <li className="flex flex-col gap-2 bg-card p-6">
              <span className="eyebrow">Alternate number</span>
              <a
                href={contact.alternatePhone.href}
                className="font-serif text-2xl text-foreground transition-colors hover:text-primary"
              >
                {contact.alternatePhone.display}
              </a>
              <span className="text-sm leading-relaxed text-muted-foreground">Additional phone contact</span>
            </li>
            <li className="flex flex-col gap-2 bg-card p-6">
              <span className="eyebrow">Service area</span>
              <p className="font-serif text-2xl text-foreground">Yamunanagar</p>
              <span className="text-sm leading-relaxed text-muted-foreground">
                At-home appointments in Yamunanagar
              </span>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
