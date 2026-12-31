import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

export function ContactSection() {
  const { ref, visible } = useReveal();
  const directWaUrl = buildWhatsAppUrl(
    `Merhaba ${CLINIC_INFO.name}, bilgi ve randevu almak istiyorum.`
  );

  return (
    <section
      id="iletisim"
      ref={ref}
      className={`py-20 md:py-28 bg-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="max-w-[600px] mb-12">
          <p className="text-[13px] font-semibold tracking-wide text-[#227C75] mb-3">
            İletişim
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#142B45]">
            Bize Kolayca Ulaşın
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-5 bg-white/95 rounded-[30px] p-7 sm:p-9 border border-[#48B9B0]/25 shadow-[0_14px_38px_rgba(20,43,69,0.07)] flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <p className="text-[12px] font-medium text-[#227C75] mb-1.5">
                  Klinik Adı
                </p>
                <p className="text-[20px] font-bold text-[#142B45]">
                  {CLINIC_INFO.name}
                </p>
              </div>

              <div className="pt-5 border-t border-[#48B9B0]/20 flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#227C75] shrink-0 mt-0.5"
                  strokeWidth={1.9}
                />
                <div>
                  <p className="text-[12px] font-medium text-[#142B45]/55 mb-1">
                    Telefon
                  </p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-[18px] font-semibold text-[#142B45] hover:text-[#227C75] transition-colors tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#48B9B0]/20 flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#227C75] shrink-0 mt-0.5"
                  strokeWidth={1.9}
                />
                <div>
                  <p className="text-[12px] font-medium text-[#142B45]/55 mb-1">
                    Konum
                  </p>
                  <p className="text-[16px] font-semibold text-[#142B45]">
                    {CLINIC_INFO.location}
                  </p>
                  <p className="text-[13px] leading-[1.55] text-[#142B45]/58 mt-1">
                    Açık sokak adresi ve kat bilgisi paylaşım sonrası bu alanda
                    güncellenecektir.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#142B45] to-[#1B5366] hover:from-[#1B3A5E] hover:to-[#22687D] text-white text-[14px] font-semibold px-5 py-3.5 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Hemen Ara</span>
              </a>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#48B9B0] hover:bg-[#38A89F] text-[#0A1E30] text-[14px] font-semibold px-5 py-3.5 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[30px] overflow-hidden border border-[#48B9B0]/25 shadow-[0_14px_38px_rgba(20,43,69,0.07)] flex flex-col min-h-[360px]">
            <div className="flex-1 min-h-[320px] relative bg-[#DCEEEF]">
              <iframe
                title="Gazikent Diş Kliniği Harita Konumu"
                src="https://maps.google.com/maps?q=37.095623,37.422736&t=&z=17&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] border-0"
              />
            </div>
            <div className="px-6 py-4 bg-[#F5FAFA] border-t border-[#48B9B0]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#142B45]/70">
              <span className="tabular-nums">Gazikent Diş Kliniği · 37.095623, 37.422736</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=37.095623,37.422736"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#227C75] hover:text-[#142B45] transition-colors whitespace-nowrap"
              >
                Google Maps'te Aç
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
