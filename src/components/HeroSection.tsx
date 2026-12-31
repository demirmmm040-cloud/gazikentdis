import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, IMAGES, buildWhatsAppUrl } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const waUrl = buildWhatsAppUrl(
    `Merhaba ${CLINIC_INFO.name}, randevu ve bilgi almak istiyorum.`
  );

  return (
    <section
      id="ana-sayfa"
      className="relative overflow-hidden bg-gradient-to-br from-[#0B2036] via-[#123654] to-[#1A6B74] text-white"
    >
      {/* Ambient luminous turquoise & ocean light orbs */}
      <div
        className="pointer-events-none absolute -top-40 -right-24 w-[620px] h-[620px] rounded-full bg-[#48B9B0]/28 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -left-32 w-[480px] h-[480px] rounded-full bg-[#2B8A9E]/24 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/3 w-[520px] h-[360px] rounded-full bg-[#5AD1C7]/18 blur-[95px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(132,226,218,0.16),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 pt-12 pb-20 md:pt-16 md:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Brand Statement & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <p className="text-[13px] md:text-[14px] font-semibold tracking-wide text-[#8CE8DF] mb-5">
              Gazikent Diş Kliniği · Gaziantep
            </p>

            <h1 className="text-[clamp(2.55rem,5.2vw,4.35rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white mb-6">
              Gülüşünüz,
              <span className="block bg-gradient-to-r from-[#FFFFFF] via-[#B4F3EC] to-[#48B9B0] bg-clip-text text-transparent mt-1">
                En Güzel İmzanız.
              </span>
            </h1>

            <p className="text-[16px] md:text-[18px] leading-[1.68] text-white/85 max-w-[520px] mb-9">
              Gazikent Diş Kliniği'nde sağlıklı, estetik ve özgüvenli gülüşler
              için modern diş hekimliği uygulamalarıyla yanınızdayız.
            </p>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#48B9B0] to-[#68D3CA] hover:from-[#5AC7BE] hover:to-[#7AE0D7] text-[#0A1E30] font-bold text-[15px] px-8 py-4 shadow-[0_14px_34px_rgba(72,185,176,0.38)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>Randevu Oluştur</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
              </button>

              <a
                href="#tedavilerimiz"
                className="inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-[#8CE8DF]/35 font-semibold text-[15px] px-7 py-4 transition-all duration-200 whitespace-nowrap"
              >
                Tedavilerimizi Keşfet
              </a>
            </div>

            <div className="w-full pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px]">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-white/90 hover:text-[#8CE8DF] transition-colors font-semibold tabular-nums"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/12 text-[#8CE8DF]">
                  <Phone className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/90 hover:text-[#8CE8DF] transition-colors font-semibold"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#48B9B0]/22 text-[#8CE8DF]">
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
                <span>WhatsApp Hattı</span>
              </a>
            </div>
          </div>

          {/* Right Column: Layered Unique 3-Photo Collage (single DOM node per photo) */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[560px] lg:max-w-none sm:pt-6 sm:pb-8 sm:px-6 lg:px-2">
              <div
                className="hidden sm:block pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] aspect-square rounded-full border border-[#8CE8DF]/20"
                aria-hidden="true"
              />
              <div
                className="hidden sm:block pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96%] aspect-square rounded-full border border-[#8CE8DF]/10"
                aria-hidden="true"
              />

              {/* Photo 1: Main Focal Smile Portrait */}
              <div className="relative ml-auto w-full sm:w-[86%] lg:w-[88%] aspect-[4/4.2] sm:aspect-[4/4.4] rounded-[30px] sm:rounded-[34px] overflow-hidden shadow-[0_32px_80px_rgba(5,16,28,0.48)] ring-2 ring-[#8CE8DF]/30 bg-[#142B45]">
                <SafeImage
                  src={IMAGES.heroSmile}
                  alt="Doğal ve sağlıklı gülüş estetiği"
                  loading="eager"
                  objectPosition="center 22%"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  fallbackTitle="Gazikent Diş Kliniği"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2036]/72 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div className="rounded-2xl bg-[#0B2036]/72 backdrop-blur-md border border-white/15 px-4 py-3">
                    <p className="text-[11px] font-medium text-[#8CE8DF] mb-0.5">
                      Estetik & Sağlıklı
                    </p>
                    <p className="text-[14px] font-semibold text-white">
                      Kişiye Özel Gülüş Planlaması
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile grid wrapper for Photo 2 & Photo 3 (desktop converts them to floating layers) */}
              <div className="grid grid-cols-2 gap-3 mt-4 sm:contents">
                {/* Photo 2: Modern Clinic Suite */}
                <div className="sm:animate-hero-float sm:absolute sm:-bottom-2 sm:left-0 w-full sm:w-[44%] sm:max-w-[240px] aspect-[16/10] sm:aspect-[4/3] rounded-2xl sm:rounded-[24px] overflow-hidden shadow-[0_24px_56px_rgba(5,16,28,0.5)] ring-2 sm:ring-4 ring-[#133A59]/90 bg-[#142B45]">
                  <SafeImage
                    src={IMAGES.heroSuite}
                    alt="Gazikent Diş Kliniği aydınlık modern tedavi odası"
                    loading="eager"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    fallbackTitle="Klinik Odası"
                  />
                </div>

                {/* Photo 3: Unique Clinic Detail Macro */}
                <div className="sm:animate-hero-float-delayed sm:absolute sm:top-0 sm:right-0 lg:-right-2 w-full sm:w-[36%] sm:max-w-[195px] aspect-[16/10] sm:aspect-[4/3] rounded-2xl sm:rounded-[22px] overflow-hidden shadow-[0_20px_48px_rgba(5,16,28,0.45)] ring-2 sm:ring-4 ring-[#1B5C6B]/90 bg-[#142B45]">
                  <SafeImage
                    src={IMAGES.heroDetail}
                    alt="Turkuaz cam tepside dental ayna ve seramik diş detayı"
                    loading="eager"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    fallbackTitle="Modern Detay"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column translucent highlight strip */}
        <div className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5">
          <div className="rounded-2xl bg-white/[0.08] backdrop-blur-md border border-[#8CE8DF]/22 px-5 py-4">
            <p className="text-[12px] font-medium text-[#8CE8DF] mb-1">
              Diş Hekimi
            </p>
            <p className="text-[15px] font-semibold text-white">
              {CLINIC_INFO.dentist}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.08] backdrop-blur-md border border-[#8CE8DF]/22 px-5 py-4">
            <p className="text-[12px] font-medium text-[#8CE8DF] mb-1">
              Konum
            </p>
            <p className="text-[15px] font-semibold text-white">
              {CLINIC_INFO.location}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.08] backdrop-blur-md border border-[#8CE8DF]/22 px-5 py-4">
            <p className="text-[12px] font-medium text-[#8CE8DF] mb-1">
              Kapsamlı Bakım
            </p>
            <p className="text-[15px] font-semibold text-white">
              Modern Tedavi Alanları
            </p>
          </div>
          <div className="rounded-2xl bg-[#48B9B0]/20 backdrop-blur-md border border-[#8CE8DF]/38 px-5 py-4">
            <p className="text-[12px] font-medium text-[#B4F3EC] mb-1">
              Steril & Konforlu
            </p>
            <p className="text-[15px] font-semibold text-white">
              Kişiye Özel Yaklaşım
            </p>
          </div>
        </div>
      </div>

      {/* Smooth gentle wave transition into the Treatments turquoise section */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-11 md:h-14 block"
        >
          <path
            d="M0 24C240 62 480 6 720 28C960 50 1200 10 1440 30V56H0V24Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
