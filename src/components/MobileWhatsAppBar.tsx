import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

export function MobileWhatsAppBar() {
  const waUrl = buildWhatsAppUrl(
    `Merhaba ${CLINIC_INFO.name}, randevu ve bilgi almak istiyorum.`
  );

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-[#0B1B2C]/85 via-[#0B1B2C]/40 to-transparent pointer-events-none">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto w-full h-12 rounded-full bg-[#142B45] hover:bg-[#1E3D60] text-white font-semibold text-[14px] flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(20,43,69,0.28)] active:scale-[0.99] transition-all"
      >
        <MessageCircle className="w-4 h-4 text-[#48B9B0]" strokeWidth={2.2} />
        <span>WhatsApp ile İletişime Geç</span>
      </a>
    </div>
  );
}
