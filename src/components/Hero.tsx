import { useState } from 'react';
import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface HeroProps {
  overallRating: number;
  totalReviews: number;
  onBookClick: () => void;
}

export function Hero({ overallRating, totalReviews, onBookClick }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="relative bg-[#1A1A1A] text-[#FAF9F6]">
      {/* Hero visual canvas */}
      <div className="relative overflow-hidden">
        {!imageFailed ? (
          <img
            src={SALON_INFO.heroImage}
            alt="Inside Heaven Unisex Salon main styling floor in New Amritsar Colony"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#2C2A27] via-[#1A1A1A] to-[#4A5D4E]/60" />
        )}

        {/* Measured obsidian gradient scrim for crisp >= 4.5:1 contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/92 via-[#1A1A1A]/75 to-[#1A1A1A]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/75 via-transparent to-[#1A1A1A]/35"
        />

        <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8 lg:min-h-[640px] lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C5A059]">
              New Amritsar Colony · Amritsar
            </p>

            <h1 className="mt-5 font-serif text-[clamp(2.35rem,5vw,4rem)] font-medium leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Elevate Your Style &amp; Glow in Amritsar
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/90 sm:text-lg [text-wrap:balance]">
              Rated{' '}
              <span className="font-semibold text-[#E2C27D] tabular-nums">
                {overallRating.toFixed(1)}★
              </span>{' '}
              by{' '}
              <span className="font-semibold text-white tabular-nums">
                {totalReviews}+
              </span>{' '}
              Happy Clients | Luxury Hair, Nails, Makeup &amp; Spa Services
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-7 py-3 text-sm font-semibold text-[#1A1A1A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#d4b26f] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
              >
                Book Online Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#FAF9F6]/50 bg-[#1A1A1A]/40 backdrop-blur-sm px-7 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C5A059] hover:text-[#E2C27D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Quick Info Strip */}
      <div className="border-t border-[#FAF9F6]/12 bg-[#1A1A1A]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#FAF9F6]/12 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <a
            href={SALON_INFO.phoneHref}
            className="flex items-center gap-3.5 py-5 transition-colors hover:text-[#E2C27D] sm:pr-6"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#C5A059]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs text-[#FAF9F6]/65">Call or WhatsApp</p>
              <p className="text-sm font-medium text-white tabular-nums">
                {SALON_INFO.phoneLocal}
              </p>
            </div>
          </a>

          <a
            href="#contact"
            className="flex items-center gap-3.5 py-5 transition-colors hover:text-[#E2C27D] sm:px-6"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#C5A059]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs text-[#FAF9F6]/65">Location</p>
              <p className="text-sm font-medium text-white">
                {SALON_INFO.shortCity}, Amritsar
              </p>
            </div>
          </a>

          <a
            href="#reviews"
            className="flex items-center gap-3.5 py-5 transition-colors hover:text-[#E2C27D] sm:pl-6"
          >
            <Star
              className="h-4 w-4 shrink-0 fill-[#C5A059] text-[#C5A059]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs text-[#FAF9F6]/65">Google Rating</p>
              <p className="text-sm font-medium text-white tabular-nums">
                {overallRating.toFixed(1)} ★ <span className="text-[#FAF9F6]/50">·</span>{' '}
                {totalReviews} Reviews
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
