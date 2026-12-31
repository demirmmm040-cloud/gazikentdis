import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const { ref, visible } = useReveal();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="sss"
      ref={ref}
      className={`py-20 md:py-24 bg-white reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[920px] mx-auto px-5 md:px-8">
        <div className="text-center mb-12">
          <p className="text-[13px] font-semibold tracking-wide text-[#227C75] mb-3">
            Soru & Cevap
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#142B45] mb-3">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.65] text-[#142B45]/72 max-w-[540px] mx-auto">
            Randevu, muayene ve tedavi süreçleri hakkında en merak edilen kısa
            yanıtlar.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-[24px] bg-white/95 border transition-all duration-200 ${
                  isOpen
                    ? 'border-[#48B9B0]/60 shadow-[0_12px_32px_rgba(20,43,69,0.08)]'
                    : 'border-[#48B9B0]/22 shadow-[0_4px_16px_rgba(20,43,69,0.04)] hover:border-[#48B9B0]/45'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16px] font-semibold text-[#142B45] leading-snug">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#142B45] text-[#84E2DA] rotate-180'
                          : 'bg-[#48B9B0]/15 text-[#227C75]'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-[1.68] text-[#142B45]/75 border-t border-[#48B9B0]/15 pt-4">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
