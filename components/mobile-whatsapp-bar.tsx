import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '@/lib/contact'

export function MobileWhatsAppBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="gold-link w-full">
        <MessageCircle className="size-4" aria-hidden />
        Enquire on WhatsApp
      </a>
    </div>
  )
}
