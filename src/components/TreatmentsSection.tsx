import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import {
  TREATMENTS,
  TREATMENT_CATEGORIES,
  Treatment,
  TreatmentCategory,
} from '../data/clinicData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

interface TreatmentsSectionProps {
  onSelectTreatmentForAppointment: (treatmentTitle: string) => void;
  externalSelectedTreatmentId?: string | null;
  onClearExternalSelection?: () => void;
}

export function TreatmentsSection({
  onSelectTreatmentForAppointment,
  externalSelectedTreatmentId,
  onClearExternalSelection,
}: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const { ref, visible } = useReveal();

  useEffect(() => {
    if (!externalSelectedTreatmentId) return;
    const match = TREATMENTS.find((t) => t.id === externalSelectedTreatmentId);
    if (match) {
      setSelectedTreatment(match);
    }
    onClearExternalSelection?.();
  }, [externalSelectedTreatmentId, onClearExternalSelection]);

  useEffect(() => {
    if (!selectedTreatment) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTreatment(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedTreatment]);

  const filtered =
    activeCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  const handleBookFromModal = (title: string) => {
    setSelectedTreatment(null);
    onSelectTreatmentForAppointment(title);
  };

  return (
    <section
      id="tedavilerimiz"
      ref={ref}
      className={`py-20 md:py-28 bg-[#F8F9FA] reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
          <div className="max-w-[620px]">
            <p className="text-[13px] font-semibold tracking-wide text-[#227C75] mb-3">
              Hizmetlerimiz
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#142B45] mb-4">
              Her Gülüşe Özel Modern Tedaviler
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#142B45]/75">
              Estetik uygulamalardan koruyucu bakıma kadar tüm diş hekimliği
              süreçlerini konfor, hijyen ve güncel tekniklerle planlıyoruz.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Tedavi kategorileri"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-[#48B9B0]/25 shadow-[0_4px_18px_rgba(20,43,69,0.06)]"
          >
            {TREATMENT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#142B45] to-[#1B5366] text-white shadow-sm'
                      : 'text-[#142B45]/75 hover:text-[#142B45] hover:bg-[#48B9B0]/12'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {filtered.map((treatment) => (
            <article
              key={treatment.id}
              className="group bg-white rounded-[28px] overflow-hidden flex flex-col border border-[#48B9B0]/20 hover:border-[#48B9B0]/60 shadow-[0_10px_32px_rgba(20,43,69,0.08)] hover:shadow-[0_22px_48px_rgba(20,43,69,0.14)] transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  objectPosition={treatment.imagePosition || 'center'}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  fallbackTitle={treatment.title}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#142B45]/28 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 md:p-7 flex flex-col flex-1">
                <p className="text-[12px] font-semibold text-[#227C75] mb-2">
                  {treatment.categoryLabel}
                </p>
                <h3 className="text-[20px] font-bold tracking-[-0.015em] text-[#142B45] mb-2.5">
                  {treatment.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#142B45]/72 mb-6 flex-1">
                  {treatment.shortDesc}
                </p>
                <div className="pt-4 border-t border-[#48B9B0]/20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedTreatment(treatment)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#142B45] hover:text-[#227C75] transition-colors cursor-pointer"
                  >
                    <span>Detayları İncele</span>
                    <ArrowUpRight className="w-4 h-4 text-[#48B9B0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Treatment Detail Modal */}
      {selectedTreatment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0C2136]/65 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedTreatment(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          <div
            className="relative w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-white rounded-[32px] shadow-[0_32px_80px_rgba(12,33,54,0.34)] animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTreatment(null)}
              aria-label="Detay penceresini kapat"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/92 hover:bg-white text-[#142B45] shadow-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.8} />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden">
              <SafeImage
                src={selectedTreatment.image}
                alt={selectedTreatment.imageAlt}
                objectPosition={selectedTreatment.imagePosition || 'center'}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
                fallbackTitle={selectedTreatment.title}
              />
            </div>

            <div className="p-7 sm:p-9 bg-gradient-to-b from-white to-[#F2FAFA]">
              <p className="text-[13px] font-semibold text-[#227C75] mb-2">
                {selectedTreatment.categoryLabel}
              </p>
              <h3
                id="treatment-modal-title"
                className="text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#142B45] mb-4"
              >
                {selectedTreatment.title}
              </h3>
              <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#142B45]/78 mb-7">
                {selectedTreatment.fullDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="text-[14px] font-semibold text-[#142B45] mb-3">
                    Öne Çıkan Özellikler
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedTreatment.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#142B45]/78"
                      >
                        <Check
                          className="w-4 h-4 text-[#227C75] shrink-0 mt-0.5"
                          strokeWidth={2.3}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[14px] font-semibold text-[#142B45] mb-3">
                    Süreç Adımları
                  </h4>
                  <ol className="space-y-2.5">
                    {selectedTreatment.processSteps.map((step, i) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#142B45]/78"
                      >
                        <span className="text-[12px] font-semibold text-[#227C75] tabular-nums shrink-0 mt-0.5">
                          0{i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="pt-5 border-t border-[#48B9B0]/25 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleBookFromModal(selectedTreatment.title)}
                  className="flex-1 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#142B45] to-[#1B5366] hover:from-[#1B3A5E] hover:to-[#22687D] text-white text-[15px] font-semibold px-6 py-3.5 transition-colors cursor-pointer"
                >
                  Bu Tedavi İçin Randevu Al
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTreatment(null)}
                  className="inline-flex items-center justify-center rounded-full bg-[#48B9B0]/16 hover:bg-[#48B9B0]/26 text-[#142B45] text-[15px] font-medium px-6 py-3.5 transition-colors cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
