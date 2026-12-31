import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { CLINIC_VIDEOS, ClinicVideoSlot } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

export function VideoShowcaseSection() {
  const { ref, visible } = useReveal();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [playingSlot, setPlayingSlot] = useState<ClinicVideoSlot | null>(null);

  useEffect(() => {
    if (!playingSlot) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlayingSlot(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [playingSlot]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.72, 300);
    el.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="videolar"
      ref={ref}
      className={`py-16 md:py-22 bg-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div className="max-w-[580px]">
            <p className="text-[13px] font-semibold tracking-wide text-[#227C75] mb-2">
              Uygulama Videoları
            </p>
            <h2 className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#142B45]">
              Klinikten Kısa Görüntüler
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Önceki video"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F8F9FA] hover:bg-[#142B45] hover:text-white border border-[#142B45]/10 text-[#142B45] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Sonraki video"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F8F9FA] hover:bg-[#142B45] hover:text-white border border-[#142B45]/10 text-[#142B45] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        {/* Horizontal snap-scrolling track for the 3 uploaded vertical videos */}
        <div
          ref={trackRef}
          className="flex gap-5 md:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 -mx-5 px-5 md:mx-0 md:px-0"
        >
          {CLINIC_VIDEOS.map((slot) => (
            <article
              key={slot.id}
              className="snap-start shrink-0 w-[82%] sm:w-[56%] md:w-[44%] lg:w-[calc((100%-56px)/3)] group bg-white rounded-[28px] overflow-hidden border border-[#142B45]/8 shadow-[0_8px_30px_rgba(20,43,69,0.06)] hover:shadow-[0_18px_46px_rgba(20,43,69,0.12)] transition-all duration-300 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setPlayingSlot(slot)}
                aria-label={`${slot.title} videosunu oynat`}
                className="relative aspect-[9/14] w-full overflow-hidden bg-[#0F243A] cursor-pointer text-left"
              >
                <video
                  src={`${slot.videoUrl}#t=0.2`}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1E31]/80 via-[#0D1E31]/18 to-transparent"
                  aria-hidden="true"
                />

                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/90 group-hover:bg-[#48B9B0] text-[#142B45] shadow-[0_12px_30px_rgba(13,30,49,0.35)] transition-all duration-200 group-hover:scale-110">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </span>
                </span>

                <span className="absolute top-4 left-4 text-[11px] font-semibold tracking-wide text-white/90 bg-[#0D1E31]/55 backdrop-blur-md px-3 py-1 rounded-full">
                  {slot.label}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-[19px] font-bold tracking-[-0.015em] text-white mb-1.5 leading-snug">
                    {slot.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.5] text-white/80">
                    {slot.subtitle}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Video Player Lightbox */}
      {playingSlot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0B1B2C]/92 backdrop-blur-md animate-fade-in"
          onClick={() => setPlayingSlot(null)}
          role="dialog"
          aria-modal="true"
          aria-label={playingSlot.title}
        >
          <button
            type="button"
            onClick={() => setPlayingSlot(null)}
            aria-label="Videoyu kapat"
            className="absolute top-5 right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/14 hover:bg-white/24 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="w-full max-w-[420px] animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[9/16] max-h-[82vh] mx-auto rounded-[26px] overflow-hidden bg-black shadow-2xl">
              <video
                src={playingSlot.videoUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            </div>
            <div className="mt-4 px-1 text-center text-white">
              <p className="text-[12px] text-[#84E2DA]">{playingSlot.label}</p>
              <p className="text-[16px] font-semibold">{playingSlot.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
