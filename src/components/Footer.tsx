import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS, buildWhatsAppUrl } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface FooterProps {
  onSelectTreatmentLink: (treatmentId: string) => void;
}

const QUICK_LINKS = [
  { href: '#ana-sayfa', label: 'Ana Sayfa' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#tedavilerimiz', label: 'Tedavilerimiz' },
  { href: '#dis-hekimimiz', label: 'Diş Hekimimiz' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#randevu', label: 'Randevu Al' },
  { href: '#iletisim', label: 'İletişim' },
];

export function Footer({ onSelectTreatmentLink }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    `Merhaba ${CLINIC_INFO.name}, bilgi almak istiyorum.`
  );

  return (
    <footer className="bg-gradient-to-b from-[#0F243A] to-[#0B1B2C] border-t border-[#48B9B0]/25 text-white pt-16 pb-24 md:pb-12">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <a href="#ana-sayfa" aria-label="Gazikent Diş Kliniği Ana Sayfa">
              <ClinicLogo onDark size="sm" />
            </a>
            <p className="text-[14px] leading-[1.7] text-white/70 max-w-[320px]">
              Gaziantep'te sağlıklı, estetik ve özgüvenli gülüşler için modern
              diş hekimliği uygulamaları.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-[#48B9B0] text-white hover:text-[#0D1E31] transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                aria-label="Telefon"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-[#48B9B0] text-white hover:text-[#0D1E31] transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={1.8} />
              </a>
              <a
                href="#iletisim"
                aria-label="Instagram (yakında)"
                title="Instagram bağlantısı eklenecektir"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.8} />
              </a>
              <a
                href="#randevu"
                aria-label="İletişim formu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-white mb-4">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/70">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#7AD9D1] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-semibold text-white mb-4">
              Tedavilerimiz
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 text-[14px] text-white/70">
              {TREATMENTS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTreatmentLink(item.id)}
                    className="text-left hover:text-[#7AD9D1] transition-colors cursor-pointer"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-semibold text-white mb-4">
              İletişim
            </h3>
            <div className="space-y-4 text-[14px] text-white/75">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#7AD9D1] shrink-0 mt-0.5" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7AD9D1] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.location}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#7AD9D1] shrink-0 mt-0.5" />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Destek Hattı
                </a>
              </div>
              <p className="text-[12px] text-white/45 pt-2">
                Sosyal medya profil bağlantıları paylaşıldığında bu alandan
                erişilebilir olacaktır.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-white/55">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name}. Tüm hakları
            saklıdır.
          </p>
          <p>
            Diş Hekimi {CLINIC_INFO.dentist} · {CLINIC_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
