import { FormEvent, useEffect, useState } from 'react';
import { CalendarCheck, Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS, buildWhatsAppUrl } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

interface AppointmentSectionProps {
  preselectedTreatment?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  treatment?: string;
  preferredDate?: string;
}

export function AppointmentSection({ preselectedTreatment }: AppointmentSectionProps) {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    treatment: preselectedTreatment || TREATMENTS[0].title,
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedTreatment) {
      setForm((prev) => ({ ...prev, treatment: preselectedTreatment }));
      setSubmittedUrl(null);
    }
  }, [preselectedTreatment]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Lütfen adınızı ve soyadınızı girin.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Lütfen geçerli bir telefon numarası girin.';
    }
    if (!form.treatment) {
      next.treatment = 'Lütfen ilgilendiğiniz tedaviyi seçin.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Lütfen tercih ettiğiniz tarihi seçin.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const formatDateTr = (isoDate: string): string => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-');
    if (!year || !month || !day) return isoDate;
    return `${day}.${month}.${year}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Merhaba ${CLINIC_INFO.name}, randevu talebi oluşturmak istiyorum.`,
      `Ad Soyad: ${form.fullName.trim()}`,
      `Telefon: ${form.phone.trim()}`,
      `İlgilendiği Tedavi: ${form.treatment}`,
      `Tercih Edilen Tarih: ${formatDateTr(form.preferredDate)}`,
    ];

    if (form.message.trim()) {
      lines.push(`Mesaj: ${form.message.trim()}`);
    }

    const messageText = lines.join('\n');
    const url = buildWhatsAppUrl(messageText);

    setSubmittedMessage(messageText);
    setSubmittedUrl(url);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section
      id="randevu"
      ref={ref}
      className={`relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-[#112840] via-[#153A56] to-[#1A626D] text-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#48B9B0]/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/3 w-[380px] h-[380px] rounded-full bg-[#3DA9B8]/14 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#84E2DA] mb-3">
              Online Randevu Talebi
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.02em] leading-[1.15] text-white mb-5">
              Gülüşünüz İçin İlk Adımı Atın
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/82 mb-8">
              Formu doldurarak WhatsApp üzerinden doğrudan randevu talebinizi
              oluşturabilirsiniz. Mesajınız otomatik olarak hazırlanır ve tek
              dokunuşla kliniğimize iletilmeye hazır hale gelir.
            </p>

            <div className="space-y-4 pt-6 border-t border-white/15">
              <div className="flex items-start gap-3">
                <span className="text-[13px] font-semibold text-[#84E2DA] tabular-nums mt-0.5">
                  01
                </span>
                <p className="text-[14px] leading-[1.6] text-white/82">
                  İlgilendiğiniz tedaviyi ve uygun tarihi seçerek formu
                  tamamlayın.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[13px] font-semibold text-[#84E2DA] tabular-nums mt-0.5">
                  02
                </span>
                <p className="text-[14px] leading-[1.6] text-white/82">
                  Oluşturulan WhatsApp bağlantısıyla talebinizi{' '}
                  <span className="font-semibold text-white">
                    {CLINIC_INFO.phoneDisplay}
                  </span>{' '}
                  hattımıza gönderin.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[13px] font-semibold text-[#84E2DA] tabular-nums mt-0.5">
                  03
                </span>
                <p className="text-[14px] leading-[1.6] text-white/82">
                  Uygun randevu saati için sizinle doğrudan iletişime geçelim.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-[32px] p-6 sm:p-9 md:p-10 text-[#142B45] shadow-[0_28px_70px_rgba(6,19,32,0.32)]">
              {submittedUrl ? (
                <div className="py-4 animate-fade-in">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#48B9B0]/18 text-[#227C75] mb-5">
                    <CalendarCheck className="w-6 h-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-[24px] font-bold tracking-[-0.015em] text-[#142B45] mb-2">
                    WhatsApp Randevu Talebiniz Hazır
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#142B45]/75 mb-6">
                    Aşağıdaki butona dokunarak bilgilerinizi doğrudan{' '}
                    {CLINIC_INFO.name} WhatsApp hattına gönderebilirsiniz.
                  </p>

                  <pre className="whitespace-pre-wrap font-sans text-[14px] leading-[1.65] text-[#142B45] bg-[#F1F9F9] rounded-2xl p-5 mb-6 border border-[#48B9B0]/25">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#142B45] to-[#1B5366] hover:from-[#1B3A5E] hover:to-[#22687D] text-white font-semibold text-[15px] px-6 py-3.5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#84E2DA]" />
                      <span>WhatsApp'ta Gönder</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAF6F6] hover:bg-[#D8EFEF] text-[#142B45] font-medium text-[14px] px-5 py-3.5 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#227C75]" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Metni Kopyala</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="mt-5 text-[14px] font-medium text-[#227C75] hover:text-[#142B45] transition-colors cursor-pointer"
                  >
                    Bilgileri düzenle veya yeni talep oluştur
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="appointment-name"
                        className="block text-[13px] font-semibold text-[#142B45] mb-2"
                      >
                        Ad Soyad
                      </label>
                      <input
                        id="appointment-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Adınız Soyadınız"
                        autoComplete="name"
                        className={`w-full rounded-2xl bg-[#F5FAFA] px-4 py-3.5 text-[15px] text-[#142B45] placeholder:text-[#142B45]/40 border transition-colors ${
                          errors.fullName
                            ? 'border-red-500'
                            : 'border-[#48B9B0]/25 focus:border-[#48B9B0]'
                        } outline-none`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] font-medium text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="appointment-phone"
                        className="block text-[13px] font-semibold text-[#142B45] mb-2"
                      >
                        Telefon
                      </label>
                      <input
                        id="appointment-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="05XX XXX XX XX"
                        autoComplete="tel"
                        className={`w-full rounded-2xl bg-[#F5FAFA] px-4 py-3.5 text-[15px] text-[#142B45] placeholder:text-[#142B45]/40 border transition-colors tabular-nums ${
                          errors.phone
                            ? 'border-red-500'
                            : 'border-[#48B9B0]/25 focus:border-[#48B9B0]'
                        } outline-none`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="appointment-treatment"
                        className="block text-[13px] font-semibold text-[#142B45] mb-2"
                      >
                        İlgilendiği Tedavi
                      </label>
                      <select
                        id="appointment-treatment"
                        value={form.treatment}
                        onChange={(e) => {
                          setForm({ ...form, treatment: e.target.value });
                          if (errors.treatment) setErrors({ ...errors, treatment: undefined });
                        }}
                        className={`w-full rounded-2xl bg-[#F5FAFA] px-4 py-3.5 text-[15px] text-[#142B45] border transition-colors ${
                          errors.treatment
                            ? 'border-red-500'
                            : 'border-[#48B9B0]/25 focus:border-[#48B9B0]'
                        } outline-none`}
                      >
                        {TREATMENTS.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                        <option value="Genel Muayene">Genel Muayene</option>
                      </select>
                      {errors.treatment && (
                        <p className="mt-1.5 text-[12px] font-medium text-red-600">
                          {errors.treatment}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="appointment-date"
                        className="block text-[13px] font-semibold text-[#142B45] mb-2"
                      >
                        Tercih Edilen Tarih
                      </label>
                      <input
                        id="appointment-date"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => {
                          setForm({ ...form, preferredDate: e.target.value });
                          if (errors.preferredDate) {
                            setErrors({ ...errors, preferredDate: undefined });
                          }
                        }}
                        className={`w-full rounded-2xl bg-[#F5FAFA] px-4 py-3.5 text-[15px] text-[#142B45] border transition-colors tabular-nums ${
                          errors.preferredDate
                            ? 'border-red-500'
                            : 'border-[#48B9B0]/25 focus:border-[#48B9B0]'
                        } outline-none`}
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-[12px] font-medium text-red-600">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="appointment-message"
                      className="block text-[13px] font-semibold text-[#142B45] mb-2"
                    >
                      Mesaj{' '}
                      <span className="font-normal text-[#142B45]/45">
                        (isteğe bağlı)
                      </span>
                    </label>
                    <textarea
                      id="appointment-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Paylaşmak istediğiniz şikâyet, soru veya uygun saat aralığını yazabilirsiniz."
                      className="w-full rounded-2xl bg-[#F5FAFA] px-4 py-3.5 text-[15px] text-[#142B45] placeholder:text-[#142B45]/40 border border-[#48B9B0]/25 focus:border-[#48B9B0] outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#142B45] to-[#1B5366] hover:from-[#1B3A5E] hover:to-[#22687D] text-white font-semibold text-[15px] px-7 py-4 shadow-[0_10px_24px_rgba(20,43,69,0.20)] transition-all duration-200 active:scale-[0.99] cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#84E2DA]" />
                    <span>WhatsApp ile Randevu Talebi Oluştur</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
