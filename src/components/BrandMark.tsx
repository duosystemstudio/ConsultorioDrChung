import { HeartPulse } from 'lucide-react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
}

export function BrandMark({ variant = 'light' }: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`text-[17px] sm:text-[18px] font-extrabold tracking-tight leading-none ${
          isDark ? 'text-white' : 'text-[#1F3344]'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        CONSULTORIO<span className={isDark ? 'text-[#F82454]' : 'text-[#F82454]'}>DRCHUNG</span>
      </span>
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-full shrink-0 ${
          isDark ? 'bg-white text-[#1F3344]' : 'bg-[#F82454] text-white'
        }`}
        aria-hidden="true"
      >
        <HeartPulse className="h-[18px] w-[18px]" strokeWidth={2.2} />
      </span>
    </span>
  );
}

interface SectionDividerProps {
  align?: 'center' | 'left';
  onDark?: boolean;
}

export function SectionDivider({ align = 'center', onDark = false }: SectionDividerProps) {
  return (
    <div
      className={`flex items-center gap-1.5 mt-3.5 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      }`}
      aria-hidden="true"
    >
      <span className={`h-[1.5px] w-7 ${onDark ? 'bg-[#F82454]' : 'bg-[#F82454]'}`} />
      <span
        className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
          onDark ? 'border-[#F82454] text-[#F82454]' : 'border-[#F82454] text-[#F82454]'
        }`}
      >
        <HeartPulse className="h-2.5 w-2.5" strokeWidth={2.4} />
      </span>
      <span className={`h-[1.5px] w-7 ${onDark ? 'bg-[#F82454]' : 'bg-[#F82454]'}`} />
    </div>
  );
}
