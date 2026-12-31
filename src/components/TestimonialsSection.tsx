import { Star } from 'lucide-react';
import { PATIENT_TESTIMONIALS } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

export function TestimonialsSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="yorumlar"
      ref={ref}
      className={`py-20 md:py-24 bg-[#F8F9FA] reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[600px]">
            <p className="text-[13px] font-semibold tracking-wide text-[#227C75] mb-3">
              Hasta Yorumları
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#142B45]">
              Hastalarımızın Deneyimleri
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#142B45]/68 max-w-[380px]">
            Kliniğimizde tedavi gören hastalarımızın bizimle paylaştığı samimi
            görüşler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PATIENT_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-[26px] p-7 md:p-8 border border-[#142B45]/8 shadow-[0_8px_28px_rgba(20,43,69,0.05)] hover:shadow-[0_14px_38px_rgba(20,43,69,0.09)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#48B9B0] mb-5"
                  aria-label="5 üzerinden 5 yıldız"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 fill-[#48B9B0] text-[#48B9B0]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="text-[15px] leading-[1.7] text-[#142B45]/82">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#142B45]/8 flex items-center gap-3.5">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#142B45] text-[#84E2DA] text-[13px] font-bold shrink-0"
                  aria-hidden="true"
                >
                  {item.initials}
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-[#142B45]">
                    {item.author}
                  </p>
                  <p className="text-[12px] text-[#142B45]/55">
                    Gazikent Diş Kliniği Hastası
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
