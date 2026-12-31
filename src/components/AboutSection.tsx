import { IMAGES } from '../data/clinicData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

const ABOUT_VALUES = [
  {
    title: 'Hasta Memnuniyeti',
    text: 'Her danışanımızın beklentisini dikkatle dinler, süreci açık ve anlaşılır bir dille paylaşırız.',
  },
  {
    title: 'Hijyen ve Sterilizasyon',
    text: 'Tüm tedavi alanlarında güncel klinik sterilizasyon ve enfeksiyon kontrol standartlarını uygularız.',
  },
  {
    title: 'Modern Teknoloji',
    text: 'Güncel tanı ve tedavi ekipmanlarıyla daha konforlu, öngörülebilir ve hassas çözümler sunarız.',
  },
  {
    title: 'Kişiye Özel Tedavi',
    text: 'Tek tip uygulamalar yerine her bireyin ağız yapısı ve estetik uyumuna göre planlama yaparız.',
  },
];

export function AboutSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="hakkimizda"
      ref={ref}
      className={`relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-[#112840] via-[#153652] to-[#1A5866] text-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div
        className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-[#48B9B0]/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full bg-[#2B7B91]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-[30px] overflow-hidden shadow-[0_24px_60px_rgba(6,19,32,0.35)] ring-1 ring-[#7CE0D7]/25 min-h-[340px] lg:min-h-full">
              <SafeImage
                src={IMAGES.aboutReception}
                alt="Gazikent Diş Kliniği modern karşılama ve bekleme alanı"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover object-center"
                fallbackTitle="Gazikent Diş Kliniği İç Mekân"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-semibold tracking-wide text-[#84E2DA] mb-3">
              Hakkımızda
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.02em] leading-[1.15] text-white mb-5">
              Sağlık, Estetik ve Güvenin Sade Bir Buluşma Noktası
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/82 mb-4">
              Gazikent Diş Kliniği, Gaziantep'te ağız ve diş sağlığını modern
              hekimlik ilkeleriyle ele alan sakin, hijyenik ve danışan odaklı
              bir klinik deneyimi sunar. Tedavi odalarımızdan bekleme alanımıza
              kadar her detay, kendinizi rahat ve güvende hissetmeniz için
              tasarlanmıştır.
            </p>
            <p className="text-[16px] leading-[1.7] text-white/82 mb-10">
              İlk muayeneden tedavi sonrasındaki kontrol sürecine kadar şeffaf
              bilgilendirme, güncel teknoloji ve doğal estetik anlayışıyla
              yanınızdayız.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_VALUES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/[0.07] border border-[#84E2DA]/20 p-5 backdrop-blur-sm"
                >
                  <h3 className="text-[15px] font-semibold text-[#A6ECE6] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-white/78">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
