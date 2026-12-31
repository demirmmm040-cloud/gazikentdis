import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clinicData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref, visible } = useReveal();

  const total = GALLERY_ITEMS.length;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, total]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="galeri"
      ref={ref}
      className={`py-20 md:py-28 bg-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="max-w-[600px] mb-12 md:mb-14">
          <p className="text-[13px] font-semibold tracking-wide text-[#227C75] mb-3">
            Klinik Galerisi
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#142B45] mb-4">
            Sakin, Aydınlık ve Modern Klinik Atmosferi
          </h2>
          <p className="text-[16px] leading-[1.65] text-[#142B45]/75">
            Tedavi ünitelerimiz, karşılama alanımız ve modern ekipmanlarımızla
            ferah bir sağlık ortamı sunuyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7 aspect-[16/10]'
                : idx === 1
                  ? 'md:col-span-5 aspect-[4/3] md:aspect-auto'
                  : idx === 2
                    ? 'md:col-span-5 aspect-[4/3] md:aspect-auto'
                    : 'md:col-span-7 aspect-[16/10]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative rounded-[26px] overflow-hidden text-left bg-[#142B45] ring-1 ring-[#48B9B0]/25 shadow-[0_12px_32px_rgba(20,43,69,0.10)] cursor-pointer min-h-[240px] ${spanClass}`}
                aria-label={`${item.title} fotoğrafını büyüt`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  fallbackTitle={item.title}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0C2136]/82 via-[#142B45]/18 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-medium text-[#84E2DA] mb-1">
                      {item.category}
                    </p>
                    <p className="text-[15px] sm:text-[16px] font-semibold text-white leading-snug">
                      {item.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/18 backdrop-blur-md text-white shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0C2136]/92 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Galeriyi kapat"
            className="absolute top-5 right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/14 hover:bg-white/24 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + total) % total);
            }}
            aria-label="Önceki fotoğraf"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/14 hover:bg-white/24 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % total);
            }}
            aria-label="Sonraki fotoğraf"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/14 hover:bg-white/24 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            className="max-w-[1000px] w-full animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-[24px] overflow-hidden bg-[#142B45] max-h-[76vh]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[76vh] object-contain mx-auto"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-white px-1">
              <div>
                <p className="text-[12px] text-[#84E2DA]">{activeItem.category}</p>
                <p className="text-[16px] font-semibold">{activeItem.title}</p>
              </div>
              <p className="text-[13px] text-white/60 tabular-nums">
                {activeIndex + 1} / {total}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
