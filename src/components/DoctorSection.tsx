import { ArrowRight, Phone, ShieldCheck, Smile, Sparkles, MessageCircle } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

interface DoctorSectionProps {
  onBookClick: () => void;
}

const APPROACH_ITEMS = [
  {
    icon: MessageCircle,
    title: 'Açık ve Sakin İletişim',
    description:
      'Her muayenede tedavi seçeneklerini sade bir dille paylaşır, sorularınızı acele etmeden yanıtlarız.',
  },
  {
    icon: Smile,
    title: 'Doğal Estetik Anlayışı',
    description:
      'Abartıdan uzak, yüz hatlarınızla uyum sağlayan sağlıklı ve özgüvenli bir gülüş hedefleriz.',
  },
  {
    icon: ShieldCheck,
    title: 'Koruyucu ve Özenli Bakım',
    description:
      'Doğal diş dokusunu korumayı önceliklendirir, uzun vadeli ağız sağlığına odaklanırız.',
  },
  {
    icon: Sparkles,
    title: 'Kişiye Özel Planlama',
    description:
      'Her danışanın ihtiyacına ve konforuna göre şekillenen sakin bir tedavi süreci yönetiriz.',
  },
];

export function DoctorSection({ onBookClick }: DoctorSectionProps) {
  const { ref, visible } = useReveal();
  const waUrl = buildWhatsAppUrl(
    `Merhaba ${CLINIC_INFO.name}, Diş Hekimi ${CLINIC_INFO.dentist} ile muayene randevusu almak istiyorum.`
  );

  return (
    <section
      id="dis-hekimimiz"
      ref={ref}
      className={`py-20 md:py-28 bg-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[34px] bg-white/90 backdrop-blur-md border border-[#48B9B0]/25 p-7 sm:p-10 md:p-14 shadow-[0_20px_56px_rgba(20,43,69,0.08)]">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#48B9B0]/14 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold tracking-wide text-[#227C75] mb-3">
                Diş Hekimimiz
              </p>
              <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#142B45] mb-2">
                {CLINIC_INFO.dentist}
              </h2>
              <p className="text-[16px] font-medium text-[#227C75] mb-7">
                {CLINIC_INFO.dentistTitle} · {CLINIC_INFO.name}
              </p>

              <div className="space-y-4 text-[16px] leading-[1.75] text-[#142B45]/78 max-w-[640px] mb-9">
                <p>
                  Diş hekimliği pratiğini yalnızca bir tedavi süreci olarak
                  değil; güven, dikkat ve insan odaklı bir iletişim deneyimi
                  olarak ele alan Mehmet Kaya, Gazikent Diş Kliniği'nde her
                  danışanına özel zaman ayırmayı öncelik haline getirir.
                </p>
                <p>
                  Muayene koltuğunda yaşanan kaygıyı en aza indiren sakin
                  yaklaşımı, her adımı şeffaf biçimde anlatan bilgilendirme
                  tarzı ve doğal gülüş estetiğine verdiği önemle sağlıklı,
                  uzun ömürlü sonuçlar amaçlamaktadır.
                </p>
                <p>
                  Koruyucu bakımdan estetik uygulamalara kadar tüm süreçlerde,
                  hastanın rahatlığını ve ağız sağlığının sürekliliğini merkeze
                  alan bir hekimlik anlayışıyla Gaziantep'te hizmet vermektedir.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#142B45] to-[#1B5366] hover:from-[#1B3A5E] hover:to-[#22687D] text-white text-[15px] font-semibold px-7 py-3.5 shadow-[0_8px_22px_rgba(20,43,69,0.18)] transition-all cursor-pointer"
                >
                  <span>Muayene Randevusu Al</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#48B9B0]/18 hover:bg-[#48B9B0]/28 text-[#142B45] text-[15px] font-semibold px-6 py-3.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#227C75]" strokeWidth={2} />
                  <span>WhatsApp ile Ulaş</span>
                </a>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#142B45]/12 hover:border-[#48B9B0]/50 bg-white text-[#142B45] text-[15px] font-medium px-6 py-3.5 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#227C75]" strokeWidth={1.9} />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {APPROACH_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#F8F9FA] border border-[#142B45]/8 p-5 flex items-start gap-4"
                    >
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#142B45] text-[#7CE0D7] shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold text-[#142B45] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] leading-[1.55] text-[#142B45]/72">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
