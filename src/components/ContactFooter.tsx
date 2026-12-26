import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { buildWhatsAppChatUrl } from '../utils/salonLogic';

export function ContactFooter() {
  const whatsAppUrl = buildWhatsAppChatUrl(SALON_INFO.whatsappDigits);

  return (
    <footer id="contact" className="bg-[#1A1A1A] text-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Salon Details Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C5A059]">
                Visit Our Salon
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-tight tracking-tight text-white [text-wrap:balance]">
                Find Us in New Amritsar Colony
              </h2>

              <div className="mt-8 space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p className="mt-1 leading-relaxed text-[#FAF9F6]/80">
                      {SALON_INFO.address}
                    </p>
                    <a
                      href={SALON_INFO.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#E2C27D] hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Phone &amp; WhatsApp</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={SALON_INFO.phoneHref}
                        className="text-[#FAF9F6]/85 hover:text-[#E2C27D] tabular-nums transition-colors"
                      >
                        {SALON_INFO.phoneLocal}
                      </a>
                      <span aria-hidden="true" className="text-[#FAF9F6]/30">
                        ·
                      </span>
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#E2C27D] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Working Hours</p>
                    <p className="mt-1 text-[#FAF9F6]/80 tabular-nums">
                      {SALON_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-6 py-2.5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#d4b26f]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#FAF9F6]/30 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#C5A059] hover:text-[#E2C27D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Booking
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-sm border border-[#FAF9F6]/15 bg-[#2C2A27]">
              <iframe
                title="Heaven Unisex Salon location near Bank of Baroda, New Amritsar Colony"
                src={SALON_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#FAF9F6]/12 pt-8 text-xs text-[#FAF9F6]/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-base text-white">{SALON_INFO.name}</p>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#home" className="hover:text-[#E2C27D] transition-colors">
              Home
            </a>
            <a href="#services" className="hover:text-[#E2C27D] transition-colors">
              Services
            </a>
            <a href="#gallery" className="hover:text-[#E2C27D] transition-colors">
              Gallery
            </a>
            <a href="#booking" className="hover:text-[#E2C27D] transition-colors">
              Booking
            </a>
            <a href="#reviews" className="hover:text-[#E2C27D] transition-colors">
              Reviews
            </a>
          </nav>

          <p className="tabular-nums">
            © {new Date().getFullYear()} {SALON_INFO.name}, Amritsar
          </p>
        </div>
      </div>
    </footer>
  );
}
