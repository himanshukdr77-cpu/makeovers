import { BookingForm } from '@/components/booking-form'
import { MakeupScene } from '@/components/makeup-scene'
import { Hero } from '@/components/hero'
import { ServiceMenu } from '@/components/service-menu'
import { PartyPackage } from '@/components/party-package'
import { OccasionLooks } from '@/components/occasion-looks'
import { BookingSections } from '@/components/booking-sections'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MobileWhatsAppBar } from '@/components/mobile-whatsapp-bar'

export default function Page() {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <MakeupScene />
      <SiteHeader />
      <main id="main">
        <Hero />
        <ServiceMenu />
        <PartyPackage />
        <OccasionLooks />
        <BookingForm />
        <BookingSections />
      </main>
      <SiteFooter />
      <MobileWhatsAppBar />
    </div>
  )
}
