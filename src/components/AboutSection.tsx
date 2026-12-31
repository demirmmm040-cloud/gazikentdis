import { IMAGES } from '../data/clinicData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

const ABOUT_STORY_POINTS = [
  {
    title: 'Gazikent’te Köklü Tecrübe',
    text: 'Bölgenin en tecrübeli diş kliniklerinden biri olmanın sorumluluğuyla her yaş grubuna güvenle hizmet veriyoruz.',
  },
  {
    title: 'Aile Sıcaklığında Yaklaşım',
    text: 'Kliniğimize adım attığınız ilk andan itibaren kendinizi rahat ve değerli hissedeceğiniz samimi bir ortam sunuyoruz.',
  },
  {
    title: 'Gelişime Açık Hekimlik',
    text: 'Biriktirdiğimiz klinik tecrübeyi, diş hekimliğindeki güncel yöntem ve materyallerle birleştirerek uyguluyoruz.',
  },
  {
    title: 'Uzun Ömürlü Çözümler',
    text: 'Geçici müdahaleler yerine diş sağlığınızı uzun yıllar koruyan sağlam ve estetik sonuçlara odaklanıyoruz.',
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
              Gazikent’in En Tecrübeli ve Güvenilir Kliniklerinden Biri
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/82 mb-4">
              Gazikent Diş Kliniği, köklü klinik deneyimi ve bölge halkının
              duyduğu güvenle Gaziantep'te ağız ve diş sağlığının önde gelen
              adreslerinden biri olarak hizmet vermektedir. Deneyimli kadromuzla
              hem koruyucu hem de estetik diş hekimliğinde titiz ve kalıcı
              sonuçlar hedefliyoruz.
            </p>
            <p className="text-[16px] leading-[1.7] text-white/82 mb-10">
              Bizim için iyi bir tedavi yalnızca teknik başarı değil; hastanın
              kliniğimizden huzurla, güvenle ve sağlığına kavuşmuş bir gülüşle
              ayrılmasıdır.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_STORY_POINTS.map((item) => (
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
