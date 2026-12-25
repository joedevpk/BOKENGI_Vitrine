import { WifiOff, Server, QrCode, History, BellOff, RefreshCw } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const POINTS = [
  {
    icon: Server,
    title: 'Fonctionnement sur réseau local',
    text: 'BOKENGI tourne sur l’infrastructure interne de l’établissement. Les scans, les données et les contrôles passent par votre propre réseau.',
  },
  {
    icon: QrCode,
    title: 'Contrôle des badges QR',
    text: 'La vérification des badges et l’enregistrement des passages continuent de fonctionner, même sans aucune connexion externe.',
  },
  {
    icon: History,
    title: 'Historique accessible localement',
    text: 'Les historiques de présence et de mouvements restent consultables sur place, à tout moment.',
  },
  {
    icon: BellOff,
    title: 'Notifications en attente',
    text: 'Les notifications externes (e-mail, SMS) qui ne peuvent pas partir immédiatement sont mises en file d’attente.',
  },
  {
    icon: RefreshCw,
    title: 'Envoi dès le retour de la connexion',
    text: 'Dès que la connexion revient, les notifications en attente sont envoyées, selon la configuration choisie par votre établissement.',
  },
];

export function Offline() {
  return (
    <section id="hors-ligne" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_20%,rgba(249,115,22,0.22),transparent_70%)]"
      />
      <div className="container-bk relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-400/30 bg-primary-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-200">
                <WifiOff className="h-3.5 w-3.5" />
                Architecture hors ligne
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Votre sécurité ne doit pas dépendre d’Internet.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 text-lg leading-relaxed text-neutral-300">
                Une coupure Internet ne doit jamais interrompre le contrôle des accès. BOKENGI est
                conçu pour fonctionner sur l’infrastructure locale de votre établissement&nbsp;: le
                contrôle continue, les données restent chez vous.
              </p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {POINTS.map((p, i) => (
                <Reveal as="li" key={p.title} delay={250 + i * 80}>
                  <div className="flex gap-4 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 transition-colors duration-200 hover:border-primary-500/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-500/15 text-primary-300">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-400">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={200}>
            <figure
              className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8"
              aria-label="Schéma de l'architecture locale de BOKENGI"
            >
              <figcaption className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Architecture locale — principe de fonctionnement
              </figcaption>

              <svg viewBox="0 0 400 380" className="mt-6 w-full" role="img" aria-label="Schéma technique du fonctionnement hors ligne">
                <defs>
                  <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 z" fill="#FB923C" />
                  </marker>
                </defs>

                <rect x="20" y="30" width="110" height="58" rx="10" fill="#1F1F1F" stroke="#3F3F3F" />
                <text x="75" y="55" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Badge QR</text>
                <text x="75" y="72" textAnchor="middle" fill="#8f8f8f" fontSize="10">scan à l'entrée</text>

                <rect x="145" y="130" width="110" height="58" rx="10" fill="#F97316" />
                <text x="200" y="155" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">BOKENGI</text>
                <text x="200" y="172" textAnchor="middle" fill="#FFEDD5" fontSize="10">serveur local</text>

                <rect x="270" y="30" width="110" height="58" rx="10" fill="#1F1F1F" stroke="#3F3F3F" />
                <text x="325" y="55" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Caméras IP</text>
                <text x="325" y="72" textAnchor="middle" fill="#8f8f8f" fontSize="10">surveillance</text>

                <rect x="20" y="230" width="110" height="58" rx="10" fill="#1F1F1F" stroke="#3F3F3F" />
                <text x="75" y="255" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Historiques</text>
                <text x="75" y="272" textAnchor="middle" fill="#8f8f8f" fontSize="10">locaux</text>

                <rect x="145" y="230" width="110" height="58" rx="10" fill="#1F1F1F" stroke="#3F3F3F" />
                <text x="200" y="255" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Notifications</text>
                <text x="200" y="272" textAnchor="middle" fill="#8f8f8f" fontSize="10">file d'attente</text>

                <rect x="270" y="230" width="110" height="58" rx="10" fill="#1F1F1F" stroke="#EA580C" strokeDasharray="5 4" />
                <text x="325" y="255" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Internet</text>
                <text x="325" y="272" textAnchor="middle" fill="#FB923C" fontSize="10">optionnel</text>

                <line x1="100" y1="88" x2="170" y2="130" stroke="#FB923C" strokeWidth="1.5" markerEnd="url(#arrow)" className="anim-dash" />
                <line x1="300" y1="88" x2="230" y2="130" stroke="#FB923C" strokeWidth="1.5" markerEnd="url(#arrow)" className="anim-dash" />
                <line x1="170" y1="188" x2="100" y2="230" stroke="#FB923C" strokeWidth="1.5" markerEnd="url(#arrow)" className="anim-dash" />
                <line x1="200" y1="188" x2="200" y2="230" stroke="#FB923C" strokeWidth="1.5" markerEnd="url(#arrow)" className="anim-dash" />
                <line x1="255" y1="259" x2="270" y2="259" stroke="#FB923C" strokeWidth="1.5" strokeDasharray="4 5" markerEnd="url(#arrow)" />
                <line x1="230" y1="130" x2="300" y2="88" stroke="#FB923C" strokeWidth="1" strokeDasharray="3 6" opacity="0.5" />

                <text x="200" y="330" textAnchor="middle" fill="#8f8f8f" fontSize="11">
                  Le contrôle continue même quand Internet est coupé.
                </text>
                <text x="200" y="348" textAnchor="middle" fill="#FB923C" fontSize="11" fontWeight="600">
                  Les notifications partent au retour de la connexion.
                </text>
              </svg>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
