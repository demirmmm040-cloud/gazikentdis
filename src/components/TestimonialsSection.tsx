import { SAMPLE_TESTIMONIALS } from '../data/clinicData';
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
              Hasta Yorumları · Örnek Tasarım İçeriği
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#142B45]">
              Deneyim Alanı Tasarımı
            </h2>
          </div>
          <p className="text-[13px] leading-[1.6] text-[#142B45]/65 max-w-[380px]">
            Aşağıdaki kartlar gerçek hasta yorumu değildir; yayın öncesinde
            doğrulanmış hasta geri bildirimleriyle doldurulmak üzere hazırlanmış
            örnek yerleşim içerikleridir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white/95 rounded-[26px] p-7 md:p-8 border border-[#48B9B0]/25 shadow-[0_10px_30px_rgba(20,43,69,0.06)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-[12px] text-[#142B45]/55 mb-5">
                  <span className="font-semibold text-[#227C75]">
                    {item.slotLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Örnek Tasarım</span>
                </div>
                <h3 className="text-[17px] font-semibold text-[#142B45] mb-3">
                  {item.sampleTitle}
                </h3>
                <p className="text-[15px] leading-[1.68] text-[#142B45]/72 italic">
                  {item.sampleQuote}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#48B9B0]/20 text-[12px] font-medium text-[#227C75]">
                {item.treatmentTag}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
