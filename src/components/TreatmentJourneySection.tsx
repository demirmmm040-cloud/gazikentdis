import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  CLINIC_INFO,
  JourneyStep,
  TREATMENT_JOURNEY_STEPS,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

interface TreatmentJourneySectionProps {
  onBookClick: () => void;
}

interface TimelineRowProps {
  step: JourneyStep;
  index: number;
}

function TimelineRow({ step, index }: TimelineRowProps) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.15);
  const isReversed = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      {/* Mobile left-rail node */}
      <div
        className="lg:hidden absolute left-[19px] top-0 -translate-x-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#142B45] text-[#84E2DA] text-[13px] font-bold tabular-nums ring-4 ring-white shadow-md"
        aria-hidden="true"
      >
        {step.number}
      </div>

      {/* Desktop centered timeline node */}
      <div
        className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[#142B45] to-[#1A5866] text-[#8CE8DF] text-[15px] font-bold tabular-nums ring-[6px] ring-white shadow-[0_10px_28px_rgba(20,43,69,0.22)] transition-transform duration-300 hover:scale-110"
        aria-hidden="true"
      >
        {step.number}
      </div>

      {/* Media column */}
      <div
        className={`pl-14 sm:pl-16 lg:pl-0 lg:col-span-6 ${
          isReversed ? 'lg:order-2 lg:pl-10' : 'lg:order-1 lg:pr-10'
        }`}
      >
        <div className="group relative aspect-[16/10] w-full rounded-[28px] overflow-hidden border border-[#48B9B0]/25 bg-white shadow-[0_16px_42px_rgba(20,43,69,0.10)] hover:shadow-[0_24px_56px_rgba(20,43,69,0.16)] transition-all duration-300 hover:-translate-y-1">
          <SafeImage
            src={step.image}
            alt={step.imageAlt}
            objectPosition={step.imagePosition || 'center'}
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            fallbackTitle={step.title}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142B45]/28 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Content column */}
      <div
        className={`pl-14 sm:pl-16 lg:pl-0 lg:col-span-6 ${
          isReversed ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'
        }`}
      >
        <div className="group rounded-[28px] bg-white/95 border border-[#48B9B0]/22 hover:border-[#48B9B0]/60 p-7 sm:p-9 shadow-[0_10px_32px_rgba(20,43,69,0.06)] hover:shadow-[0_18px_46px_rgba(20,43,69,0.11)] transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-end justify-between gap-4 mb-4">
            <span className="text-[12px] font-bold tracking-[0.08em] text-[#227C75]">
              {step.number} · {step.stageLabel}
            </span>
            <span
              className="text-[42px] sm:text-[52px] font-extrabold leading-none tracking-[-0.04em] bg-gradient-to-br from-[#142B45] to-[#48B9B0] bg-clip-text text-transparent tabular-nums select-none"
              aria-hidden="true"
            >
              {step.number}
            </span>
          </div>

          <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] leading-[1.2] text-[#142B45] mb-3">
            {step.title}
          </h3>

          <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#142B45]/75">
            {step.description}
          </p>

          <div
            className="mt-6 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#48B9B0] to-[#142B45]/40 transition-all duration-300 group-hover:w-20"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

export function TreatmentJourneySection({ onBookClick }: TreatmentJourneySectionProps) {
  const { ref: headerRef, visible: headerVisible } = useReveal<HTMLDivElement>();
  const { ref: ctaRef, visible: ctaVisible } = useReveal<HTMLDivElement>();
  const waUrl = buildWhatsAppUrl(
    `Merhaba ${CLINIC_INFO.name}, tedavi süreci ve randevu hakkında bilgi almak istiyorum.`
  );

  return (
    <section
      id="tedavi-surecimiz"
      className="relative py-20 md:py-28 overflow-hidden bg-white"
    >
      <div
        className="pointer-events-none absolute top-40 -left-32 w-[420px] h-[420px] rounded-full bg-[#48B9B0]/14 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-48 -right-32 w-[460px] h-[460px] rounded-full bg-[#142B45]/8 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-[680px] mx-auto mb-16 md:mb-20 reveal-section ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <p className="text-[13px] font-bold tracking-[0.12em] text-[#227C75] mb-3">
            TEDAVİ SÜRECİMİZ
          </p>
          <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#142B45] mb-4">
            Sağlıklı Gülüşlere Giden Yol
          </h2>
          <p className="text-[16px] md:text-[17px] leading-[1.68] text-[#142B45]/75">
            İlk görüşmeden tedavi sonrasına kadar her aşamada yanınızdayız.
          </p>
        </div>

        {/* 5-Step Alternating Timeline (Desktop) / Vertical Timeline (Mobile) */}
        <div className="relative">
          {/* Mobile Left Vertical Connector */}
          <div
            className="lg:hidden absolute left-[19px] top-5 bottom-5 w-[2px] bg-gradient-to-b from-[#48B9B0] via-[#48B9B0]/55 to-[#142B45]/30"
            aria-hidden="true"
          />

          {/* Desktop Center Vertical Connector */}
          <div
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-12 bottom-12 w-[2px] bg-gradient-to-b from-[#48B9B0]/25 via-[#48B9B0] to-[#142B45]/50"
            aria-hidden="true"
          />

          <div className="space-y-12 md:space-y-16 lg:space-y-20">
            {TREATMENT_JOURNEY_STEPS.map((step, idx) => (
              <TimelineRow key={step.number} step={step} index={idx} />
            ))}
          </div>
        </div>

        {/* Closing CTA Banner */}
        <div
          ref={ctaRef}
          className={`mt-20 md:mt-24 reveal-section ${
            ctaVisible ? 'is-visible' : ''
          }`}
        >
          <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-[#0F243A] via-[#142B45] to-[#1A626D] text-white p-8 sm:p-12 md:p-14 shadow-[0_26px_64px_rgba(15,36,58,0.26)] ring-1 ring-[#84E2DA]/25">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#48B9B0]/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#2B8A9E]/22 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-[580px]">
                <h3 className="text-[clamp(1.65rem,3vw,2.45rem)] font-bold tracking-[-0.02em] leading-[1.16] text-white mb-3.5">
                  Sağlıklı Gülüşünüz İçin İlk Adımı Atın
                </h3>
                <p className="text-[16px] leading-[1.68] text-white/82 mb-5">
                  Gazikent Diş Kliniği ile tanışın ve ağız sağlığınız için ilk
                  adımı bugün atın.
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#8CE8DF] hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" strokeWidth={2.1} />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#48B9B0] hover:bg-[#3AA89F] text-[#0A1E30] font-bold text-[15px] px-8 py-4 shadow-[0_12px_30px_rgba(72,185,176,0.34)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <span>Randevu Al</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
                </button>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md text-white border border-[#8CE8DF]/38 font-semibold text-[15px] px-7 py-4 transition-all duration-200 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#8CE8DF]" strokeWidth={2.1} />
                  <span>WhatsApp ile İletişime Geç</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
