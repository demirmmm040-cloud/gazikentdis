import { CLINIC_INFO } from '../data/clinicData';

interface ClinicLogoProps {
  className?: string;
  onDark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ClinicLogo({ className = '', onDark = false, size = 'md' }: ClinicLogoProps) {
  const imgHeight =
    size === 'sm' ? 'h-9 md:h-10' : size === 'lg' ? 'h-14 md:h-16' : 'h-11 md:h-12';

  if (onDark) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2.5 shadow-sm ${className}`}
      >
        <img
          src={CLINIC_INFO.logoPath}
          alt="Gazikent Diş Kliniği Logo"
          className={`${imgHeight} w-auto object-contain select-none`}
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <img
      src={CLINIC_INFO.logoPath}
      alt="Gazikent Diş Kliniği Logo"
      className={`${imgHeight} w-auto object-contain mix-blend-multiply select-none ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
