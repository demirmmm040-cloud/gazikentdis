import { IMAGES, WHY_US_PILLARS } from '../data/clinicData';
import { SafeImage } from './SafeImage';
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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-[28px] overflow-hidden ring-1 ring-[#84E2DA]/25 shadow-[0_22px_54px_rgba(6,19,32,0.34)] min-h-[300px] lg:min-h-full">
              <SafeImage
                src={IMAGES.whyUs}
                alt="Steril ekipman hazırlığı yapılan gerçek diş kliniği ortamı"
                objectPosition="center 22%"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
                fallbackTitle="Gazikent Diş Kliniği Sterilizasyon ve Hazırlık"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_US_PILLARS.map((item) => (
              <div
                key={item.number}
                className="rounded-[24px] bg-white/[0.06] hover:bg-white/[0.11] border border-[#84E2DA]/20 hover:border-[#48B9B0]/55 p-6 md:p-7 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#84E2DA] tabular-nums mb-4">
                    {item.number}
                  </p>
                  <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-white/78">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 h-[2px] w-10 rounded-full bg-[#48B9B0]/80" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
