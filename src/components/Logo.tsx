import { ShieldCheck } from 'lucide-react';

export function Logo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const isLight = variant === 'light';
  return (
    <a href="#accueil" className="flex items-center gap-3" aria-label="BOKENGI — retour à l'accueil">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm">
        <ShieldCheck className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-ink'
          }`}
        >
          BOKENGI
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${
            isLight ? 'text-primary-200' : 'text-primary-600'
          }`}
        >
          by JOE DEV CODES
        </span>
      </span>
    </a>
  );
}
