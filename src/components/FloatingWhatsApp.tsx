import { MessageCircle } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { buildWhatsAppChatUrl } from '../utils/salonLogic';

export function FloatingWhatsApp() {
  const whatsAppUrl = buildWhatsAppChatUrl(
    SALON_INFO.whatsappDigits,
    'Hello Heaven Unisex Salon, I would like to book an appointment or ask about your services.'
  );

  return (
    <a
      href={whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Heaven Unisex Salon on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#4A5D4E] text-white shadow-lg ring-1 ring-[#FAF9F6]/25 transition-transform duration-150 hover:scale-105 hover:bg-[#3a4a3e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
