import { WHY_US_PILLARS } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

export function WhyUsSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="neden-biz"
      ref={ref}
      className={`relative py-20 md:py-28 overflow-hidden bg-gradient-to-r from-[#0F243A] via-[#142B45] to-[#1A5663] text-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div
        className="pointer-events-none absolute top-0 right-1/4 w-[520px] h-[320px] rounded-full bg-[#48B9B0]/14 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-[600px]">
            <p className="text-[13px] font-semibold tracking-wide text-[#84E2DA] mb-3">
              Neden Biz?
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.02em] leading-[1.15] text-white">
              Her Aşamada Özen, Hijyen ve Açıklık
            </h2>
          </div>
          <p className="text-[15px] md:text-[16px] leading-[1.65] text-white/78 max-w-[420px]">
            Klinik deneyiminizi sade, güven veren ve modern standartlarda
            sürdürmek için dört temel ilke üzerine çalışıyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_PILLARS.map((item) => (
            <div
              key={item.number}
              className="rounded-[26px] bg-white/[0.06] hover:bg-white/[0.11] border border-[#84E2DA]/20 hover:border-[#48B9B0]/55 p-7 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <p className="text-[13px] font-semibold text-[#84E2DA] tabular-nums mb-6">
                  {item.number}
                </p>
                <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-[14px] md:text-[15px] leading-[1.65] text-white/78">
                  {item.description}
                </p>
              </div>
              <div className="mt-8 h-[2px] w-12 rounded-full bg-[#48B9B0]/80" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
