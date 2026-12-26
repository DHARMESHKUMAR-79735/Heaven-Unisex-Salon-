import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from '../data/salonData';
import { getServicesByCategory } from '../utils/salonLogic';

interface ServicesSectionProps {
  onSelectServiceForBooking: (category: ServiceCategoryId, serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('hair');

  const currentMeta =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategory) ?? SERVICE_CATEGORIES[0];
  const visibleServices = getServicesByCategory(SALON_SERVICES, activeCategory);

  return (
    <section id="services" className="bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4A5D4E]">
              Signature Menu
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight tracking-tight text-[#1A1A1A] [text-wrap:balance]">
              Crafted Care for Hair, Nails &amp; Skin
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#2C2A27]/75">
            Estimated menu prices are shared transparently below. Final quotes are
            confirmed during your in-salon consultation based on hair length or design
            complexity.
          </p>
        </div>

        {/* Interactive category tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#1A1A1A]/12 pb-3"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[42px] rounded-sm px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                  isActive
                    ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                    : 'bg-transparent text-[#2C2A27]/75 hover:bg-[#1A1A1A]/6 hover:text-[#1A1A1A]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active category panel */}
        <div
          key={activeCategory}
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-8 animate-soft-fade"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-[#4A5D4E] font-medium">
            {currentMeta.summary}
          </p>

          <div className="mt-6 rounded-sm bg-white border border-[#1A1A1A]/8 divide-y divide-[#1A1A1A]/8">
            {visibleServices.map((service, index) => (
              <div
                key={service.id}
                className="group flex flex-col gap-4 px-5 py-5 transition-colors duration-150 hover:bg-[#FAF9F6] sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#A6823D] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">
                      {service.name}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-[#2C2A27]/75 max-w-xl">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-6 pl-7 sm:pl-0 sm:justify-end shrink-0">
                  <div className="text-left sm:text-right">
                    <p className="text-base font-semibold text-[#1A1A1A] tabular-nums whitespace-nowrap">
                      {service.priceLabel}
                    </p>
                    <p className="text-xs text-[#2C2A27]/60 tabular-nums whitespace-nowrap">
                      Est. {service.duration}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service.category, service.name)}
                    aria-label={`Book ${service.name}`}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-sm border border-[#1A1A1A]/20 px-4 py-2 text-xs font-semibold text-[#1A1A1A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#1A1A1A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                  >
                    Book
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
