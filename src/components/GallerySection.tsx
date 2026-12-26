import { useEffect, useState } from 'react';
import { Expand, ImageIcon, X } from 'lucide-react';
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategoryId,
  type GalleryItem,
} from '../data/salonData';
import { filterGallery } from '../utils/salonLogic';

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryId>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = filterGallery(GALLERY_ITEMS, activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24 border-y border-[#1A1A1A]/8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4A5D4E]">
              Inside Heaven Salon
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight tracking-tight text-[#1A1A1A] [text-wrap:balance]">
              Real Spaces, Authentic Products &amp; Signature Finishes
            </h2>
          </div>

          <div
            role="group"
            aria-label="Gallery filter"
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[#FAF9F6] p-1 border border-[#1A1A1A]/10"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                    isActive
                      ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                      : 'text-[#2C2A27]/75 hover:text-[#1A1A1A]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced responsive gallery grid */}
        <div
          className={`mt-10 grid gap-6 ${
            visibleItems.length === 1
              ? 'grid-cols-1 max-w-xl'
              : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {visibleItems.map((item) => {
            const isFailed = Boolean(failedImages[item.id]);
            return (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-sm bg-[#FAF9F6] border border-[#1A1A1A]/8 transition-shadow duration-200 hover:shadow-md animate-soft-fade"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View full photo: ${item.title}`}
                  className="relative block w-full overflow-hidden bg-[#ECE8DF] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C5A059]"
                >
                  <div className="relative aspect-[5/4] w-full overflow-hidden">
                    {!isFailed ? (
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          item.id === 'product-bar'
                            ? 'object-[50%_28%]'
                            : item.id === 'nail-art'
                              ? 'object-[50%_45%]'
                              : 'object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E9EEE9] text-[#4A5D4E]">
                        <ImageIcon className="h-8 w-8" aria-hidden="true" />
                        <span className="text-xs font-medium">{item.title}</span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#1A1A1A]/0 transition-colors duration-200 group-hover:bg-[#1A1A1A]/20"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#1A1A1A]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                <figcaption className="px-5 py-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-[#A6823D] whitespace-nowrap shrink-0">
                      {item.category === 'interior'
                        ? 'Interior'
                        : item.category === 'products'
                          ? 'Products'
                          : 'Nail Art'}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C2A27]/75">
                    {item.subtitle}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/85 p-4 backdrop-blur-sm animate-soft-fade"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-sm bg-[#FAF9F6] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#1A1A1A]/85 text-white transition-colors hover:bg-[#C5A059] hover:text-[#1A1A1A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex max-h-[75vh] items-center justify-center bg-[#1A1A1A]">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="px-6 py-5">
              <h3 className="font-serif text-2xl font-medium text-[#1A1A1A]">
                {selectedItem.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2C2A27]/80">
                {selectedItem.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
