import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ClinicLogo } from './ClinicLogo';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#ana-sayfa', label: 'Ana Sayfa' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#tedavilerimiz', label: 'Tedavilerimiz' },
  { href: '#dis-hekimimiz', label: 'Diş Hekimimiz' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#iletisim', label: 'İletişim' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleAppointmentClick = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#142B45]/10 shadow-[0_4px_24px_rgba(20,43,69,0.06)]'
          : 'bg-white border-b border-[#142B45]/6'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-[72px] md:h-[80px] flex items-center justify-between gap-6">
        <a
          href="#ana-sayfa"
          className="flex items-center shrink-0 focus-visible:rounded-lg"
          aria-label="Gazikent Diş Kliniği Ana Sayfa"
        >
          <ClinicLogo size="md" />
        </a>

        <nav
          aria-label="Ana navigasyon"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#142B45]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#142B45] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#48B9B0] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAppointmentClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#142B45] to-[#1B5366] hover:from-[#1B3A5E] hover:to-[#22687D] text-white text-[14px] font-semibold px-6 py-2.5 shadow-[0_6px_18px_rgba(20,43,69,0.18)] transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Randevu Al
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#48B9B0]/35 bg-white/80 text-[#142B45] hover:bg-white transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" strokeWidth={1.8} /> : <Menu className="w-5 h-5" strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[#48B9B0]/20 bg-[#F4FAFA] animate-fade-in">
          <nav
            aria-label="Mobil navigasyon"
            className="max-w-[1280px] mx-auto px-5 py-5 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-3 rounded-xl text-[15px] font-medium text-[#142B45] hover:bg-[#48B9B0]/12 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#48B9B0]/20">
              <button
                type="button"
                onClick={handleAppointmentClick}
                className="w-full inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#142B45] to-[#1B5366] text-white text-[15px] font-semibold px-6 py-3.5 transition-colors cursor-pointer"
              >
                Randevu Al
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
