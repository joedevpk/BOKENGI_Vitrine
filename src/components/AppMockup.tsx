import { useState, type ReactNode } from 'react';
import { QrCode, Camera, Users, FileText, CheckCircle2 } from 'lucide-react';

const TABS = [
  {
    id: 'dashboard',
    label: 'Tableau de bord',
    icon: FileText,
    headline: "Vue d'ensemble en temps réel",
    points: ['Présences du jour', 'Entrées / sorties', 'Alertes responsables'],
  },
  {
    id: 'acces',
    label: 'Gestion des accès',
    icon: CheckCircle2,
    headline: 'Chaque passage est contrôlé et tracé',
    points: ['Autorisations par zone', 'Entrées et sorties', 'Historique complet'],
  },
  {
    id: 'badges',
    label: 'Badges QR',
    icon: QrCode,
    headline: 'Un badge QR unique par personne',
    points: ['Génération instantanée', 'Scan aux points d’accès', 'Badge visiteur temporaire'],
  },
  {
    id: 'visiteurs',
    label: 'Visiteurs',
    icon: Users,
    headline: 'Visiteurs attendus et suivis',
    points: ['Pré-enregistrement', 'Badge temporaire', 'Notification à l’hôte'],
  },
  {
    id: 'camera',
    label: 'Surveillance',
    icon: Camera,
    headline: 'Vos caméras dans la même interface',
    points: ['Flux caméras IP', 'Vision par ordinateur', 'Événements filmés'],
  },
] as const;

const BADGE_CELLS: Array<[number, number]> = [
  [1, 1], [3, 1], [4, 1], [6, 1], [2, 2], [5, 2], [7, 2], [1, 3], [3, 3], [6, 3],
  [7, 3], [2, 4], [4, 4], [5, 4], [1, 5], [3, 5], [6, 5], [7, 5], [2, 6], [4, 6],
  [5, 6], [7, 6], [1, 7], [3, 7], [6, 7],
];

export function BadgeQR({ size = 112, className = '' }: { size?: number; className?: string }) {
  const n = 8;
  const cell = size / n;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label="Badge QR BOKENGI"
    >
      <rect width={size} height={size} rx="10" fill="#fff" />
      {BADGE_CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell * 0.82} height={cell * 0.82} rx={cell * 0.2} fill="#171717" />
      ))}
      {[
        [0, 0],
        [n - 3, 0],
        [0, n - 3],
      ].map(([cx, cy]) => (
        <g key={`finder-${cx}-${cy}`}>
          <rect x={cx * cell + 2} y={cy * cell + 2} width={cell * 2.4} height={cell * 2.4} rx="6" fill="none" stroke="#171717" strokeWidth={cell * 0.42} />
        </g>
      ))}
      <rect x={size * 0.4} y={size * 0.4} width={size * 0.2} height={size * 0.2} rx="4" fill="#EA580C" />
    </svg>
  );
}

function MockWindow({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-surface-border bg-white shadow-heroGlow">
      <div className="flex items-center gap-2 border-b border-surface-border bg-surface-light px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-error/70" />
        <span className="h-3 w-3 rounded-full bg-warning/70" />
        <span className="h-3 w-3 rounded-full bg-success/70" />
        <span className="ml-3 text-xs font-medium text-ink-lighter">{label}</span>
        <span className="ml-auto rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-700">
          Maquette conceptuelle
        </span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

export function AppMockup() {
  const [tab, setTab] = useState<string>('dashboard');
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];

  return (
    <div className="relative">
      <MockWindow label="BOKENGI — Poste de contrôle">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === t.id
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-surface-light text-ink-lighter hover:bg-primary-50 hover:text-primary-700'
              }`}
              aria-pressed={tab === t.id}
            >
              <t.icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { k: 'Présents', v: '128', d: '+12 ce matin' },
            { k: 'Entrées aujourd’hui', v: '214', d: '90 % badges QR' },
            { k: 'Visiteurs en cours', v: '6', d: '3 badges actifs' },
          ].map((s) => (
            <div key={s.k} className="rounded-xl border border-surface-border bg-surface-light p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-lighter">
                {s.k}
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-ink">{s.v}</p>
              <p className="mt-0.5 text-[11px] text-primary-700">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-5">
          <div className="rounded-xl border border-surface-border p-4 sm:col-span-3">
            <p className="text-xs font-semibold text-ink">{active.headline}</p>
            <ul className="mt-3 space-y-2">
              {active.points.map((p, i) => (
                <li key={p} className="flex items-center gap-2 text-xs text-ink-lighter">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-500" style={{ opacity: 1 - i * 0.2 }} />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-light">
              <div className="h-full w-3/4 rounded-full bg-primary-500/80" />
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center rounded-xl border border-surface-border bg-ink p-4 sm:col-span-2">
            <div className="relative rounded-xl bg-white p-2 anim-float">
              <BadgeQR size={104} />
              <div className="anim-scan absolute left-1/2 h-0.5 w-[88%] -translate-x-1/2 rounded-full bg-primary-400/90 shadow-[0_0_12px_2px_rgba(249,115,22,0.55)]" />
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-neutral-300">
              <span className="relative flex h-2 w-2">
                <span className="anim-pulse-ring absolute inset-0 rounded-full" />
                <span className="h-2 w-2 rounded-full bg-success" />
              </span>
              Badge scanné — accès autorisé
            </p>
          </div>
        </div>
      </MockWindow>

      <div className="anim-float absolute -bottom-6 -left-4 hidden rounded-xl border border-surface-border bg-white p-3 shadow-card sm:block" style={{ animationDelay: '1.2s' }}>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
            <CheckCircle2 className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink">Entrée enregistrée</p>
            <p className="text-[11px] text-ink-lighter">Bibliotheque — Bloc A · 08:42</p>
          </div>
        </div>
      </div>

      <div className="anim-float absolute -top-5 -right-3 hidden rounded-xl border border-surface-border bg-white p-3 shadow-card sm:block" style={{ animationDelay: '2.1s' }}>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
            <Camera className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink">Surveillance active</p>
            <p className="text-[11px] text-ink-lighter">Portail principal — flux local</p>
          </div>
        </div>
      </div>
    </div>
  );
}
