import { LayoutDashboard, Users, QrCode, UserCheck, Camera, History, BarChart3 } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { BadgeQR } from '../components/AppMockup';

interface Screen {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
  caption: string;
  art: 'stats' | 'table' | 'badge' | 'camera';
}

const SCREENS: Screen[] = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard, caption: 'Vue d’ensemble des présences et mouvements du jour.', art: 'stats' },
  { id: 'personnes', label: 'Gestion des personnes', icon: Users, caption: 'Fiches des personnes enregistrées, groupes et autorisations.', art: 'table' },
  { id: 'scanner', label: 'Scanner QR', icon: QrCode, caption: 'Vérification d’un badge à un point d’accès.', art: 'badge' },
  { id: 'visiteurs', label: 'Gestion des visiteurs', icon: UserCheck, caption: 'Visiteurs attendus, badges temporaires et départs.', art: 'table' },
  { id: 'camera', label: 'Surveillance caméra', icon: Camera, caption: 'Consultation des flux des caméras du site.', art: 'camera' },
  { id: 'historique', label: 'Historique', icon: History, caption: 'Journal chronologique des entrées et sorties.', art: 'table' },
  { id: 'rapports', label: 'Rapports', icon: BarChart3, caption: 'Statistiques de fréquentation et exports pour la direction.', art: 'stats' },
];

function ArtBadge() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 rounded-xl bg-ink p-6">
      <div className="rounded-lg bg-white p-2">
        <BadgeQR size={88} />
      </div>
      <p className="text-[11px] font-medium text-neutral-300">Badge vérifié — accès autorisé</p>
    </div>
  );
}

function ArtCamera() {
  return (
    <div className="grid h-full grid-cols-2 gap-2 rounded-xl bg-ink p-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="relative flex items-center justify-center rounded-md bg-neutral-800/80">
          <span className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-error" />
          <span className="text-[10px] font-medium text-neutral-400">CAM-0{i + 1}</span>
        </div>
      ))}
    </div>
  );
}

function ArtStats() {
  const bars = [42, 68, 55, 80, 62, 90, 74];
  return (
    <div className="flex h-full flex-col justify-end gap-3 rounded-xl bg-surface-light p-4">
      <div className="flex h-32 items-end gap-2.5">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md bg-primary-500/80" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="flex justify-between text-[10px] font-medium text-ink-lighter">
        <span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span>
      </div>
    </div>
  );
}

function ArtTable() {
  const rows = [
    ['Grace M.', 'Employé', 'Autorisé'],
    ['Jean-Paul K.', 'Visiteur', 'Badge temp.'],
    ['Sarah N.', 'Élève', 'Autorisé'],
    ['Didier B.', 'Prestataire', 'En attente'],
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-surface-border">
      <table className="w-full text-left text-[11px]">
        <thead>
          <tr className="bg-surface-light text-ink-lighter">
            <th className="px-3 py-2 font-semibold">Nom</th>
            <th className="px-3 py-2 font-semibold">Rôle</th>
            <th className="px-3 py-2 font-semibold">Statut</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {rows.map(([name, role, status]) => (
            <tr key={name} className="bg-white">
              <td className="px-3 py-2 font-medium text-ink">{name}</td>
              <td className="px-3 py-2 text-ink-lighter">{role}</td>
              <td className="px-3 py-2">
                <span className="rounded-full bg-primary-50 px-2 py-0.5 font-semibold text-primary-700">
                  {status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScreenArt({ art }: { art: Screen['art'] }) {
  if (art === 'badge') return <ArtBadge />;
  if (art === 'camera') return <ArtCamera />;
  if (art === 'table') return <ArtTable />;
  return <ArtStats />;
}

export function Preview() {
  return (
    <section id="apercu" className="bg-surface-light py-20 sm:py-24">
      <div className="container-bk">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Aperçu du logiciel</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Les écrans de BOKENGI
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-lg leading-relaxed text-ink-lighter">
              Une visite guidée des principales interfaces du logiciel.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-4 inline-block rounded-lg border border-warning/30 bg-warning/10 px-4 py-2 text-xs font-medium text-warning">
              Illustrations de démonstration — maquettes conceptuelles, et non des captures d’écran
              du logiciel.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SCREENS.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 90} className="h-full">
              <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-cardHover">
                <div className="flex items-center gap-2 border-b border-surface-border bg-white px-4 py-2.5">
                  <s.icon className="h-4 w-4 text-primary-600" />
                  <span className="text-xs font-semibold text-ink">{s.label}</span>
                </div>
                <div className="h-44 p-3">
                  <ScreenArt art={s.art} />
                </div>
                <figcaption className="border-t border-surface-border px-4 py-3 text-xs leading-relaxed text-ink-lighter">
                  {s.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
