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
      className="relative overflow-hidden bg-[#0B2036] text-white"
    >
      {/* Unified cover background photo sitting behind the text on mobile and desktop */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[74%]">
          <SafeImage
            src={IMAGES.heroSmile}
            alt="Doğal ve sağlıklı gülüş estetiği"
            loading="eager"
            objectPosition="52% 20%"
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
            fallbackTitle="Gazikent Diş Kliniği"
          />
        </div>
        {/* Mobile vertical scrim for clear contrast over the full-bleed cover photo */}
        <div className="absolute inset-0 lg:hidden bg-gradient-to-b from-[#081A2C]/76 via-[#0C2640]/66 to-[#081A2C]/90" />
        {/* Desktop directional scrim blending navy text side seamlessly into the right portrait */}
        <div className="hidden lg:block absolute inset-0 bg-[linear-gradient(90deg,#0B2036_0%,#0B2036_32%,rgba(11,32,54,0.88)_46%,rgba(15,48,72,0.42)_68%,rgba(20,85,98,0.22)_100%)]" />
        {/* Gentle top/bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#081A2C]/72 via-transparent to-[#081A2C]/28" />
      </div>

      {/* Subtle ambient turquoise glow */}
      <div
        className="pointer-events-none absolute -top-36 right-1/4 w-[520px] h-[520px] rounded-full bg-[#48B9B0]/18 blur-[110px] z-[1]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[360px] rounded-full bg-[#2B8A9E]/18 blur-[100px] z-[1]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="max-w-[620px] flex flex-col items-start">
          <p className="text-[13px] md:text-[14px] font-semibold tracking-wide text-[#8CE8DF] mb-4 drop-shadow-[0_1px_6px_rgba(8,26,44,0.5)]">
            Gazikent Diş Kliniği · Gaziantep
          </p>

          <h1 className="text-[clamp(2.55rem,5.4vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white mb-6 drop-shadow-[0_2px_18px_rgba(8,26,44,0.45)]">
            Gülüşünüz,
            <span className="block bg-gradient-to-r from-[#FFFFFF] via-[#B4F3EC] to-[#48B9B0] bg-clip-text text-transparent mt-1">
              En Güzel İmzanız.
            </span>
          </h1>

          <p className="text-[16px] md:text-[18px] leading-[1.68] text-white/90 max-w-[520px] mb-9 drop-shadow-[0_1px_10px_rgba(8,26,44,0.45)]">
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
              className="inline-flex items-center justify-center rounded-full bg-[#0B2036]/45 hover:bg-white/20 backdrop-blur-md text-white border border-[#8CE8DF]/45 font-semibold text-[15px] px-7 py-4 transition-all duration-200 whitespace-nowrap"
            >
              Tedavilerimizi Keşfet
            </a>
          </div>

          <div className="w-full pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px]">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-white hover:text-[#8CE8DF] transition-colors font-semibold tabular-nums"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm text-[#8CE8DF]">
                <Phone className="w-3.5 h-3.5" strokeWidth={2.2} />
              </span>
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-[#8CE8DF] transition-colors font-semibold"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#48B9B0]/28 backdrop-blur-sm text-[#8CE8DF]">
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
              </span>
              <span>WhatsApp Hattı</span>
            </a>
          </div>
        </div>

        {/* Clean 4-column translucent highlight strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5">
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
