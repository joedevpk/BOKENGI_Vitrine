import {
  Users, QrCode, DoorOpen, UserCheck, Camera, ScanFace, History, BarChart3, KeyRound, BellRing,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';

const FEATURES = [
  {
    icon: Users,
    title: 'Gestion des personnes',
    text: 'Enregistrez employés, élèves, enseignants et personnel avec leurs informations, leurs groupes et leurs autorisations.',
  },
  {
    icon: QrCode,
    title: 'Badges QR',
    text: "Un badge QR imprimable par personne, révocable et renouvelable, avec expiration possible.",
  },
  {
    icon: DoorOpen,
    title: 'Contrôle des entrées et sorties',
    text: 'Chaque passage est scanné, horodaté et enregistré automatiquement aux portes et portails surveillés.',
  },
  {
    icon: UserCheck,
    title: 'Gestion des visiteurs',
    text: "Enregistrez l’arrivée, la personne visitée, le motif et l’autorisation, puis le départ.",
  },
  {
    icon: Camera,
    title: 'Surveillance par caméra',
    text: 'Consultez vos caméras directement depuis BOKENGI et gardez un œil sur les zones sensibles.',
  },
  {
    icon: ScanFace,
    title: 'Détection intelligente',
    text: "La caméra détecte la présence d’une personne et signale le passage « à vérifier ». Elle ne reconnaît pas les visages et peut se tromper.",
  },
  {
    icon: History,
    title: 'Historique des activités',
    text: 'Tous les mouvements restent consultables : qui, où, quand. Retrouvez un passage en quelques secondes.',
  },
  {
    icon: BarChart3,
    title: 'Rapports et statistiques',
    text: 'Produisez des rapports de présence, de fréquentation et d’incidents pour vos réunions de direction.',
  },
  {
    icon: KeyRound,
    title: 'Utilisateurs et permissions',
    text: 'Définissez qui peut enregistrer des personnes, valider des visiteurs ou consulter les caméras.',
  },
  {
    icon: BellRing,
    title: 'Notifications',
    text: "Les responsables d’une personne peuvent être prévenus de ses entrées et sorties par e-mail, SMS ou WhatsApp, après configuration d’un compte d’envoi.",
  },
];

export function Features() {
  return (
    <section id="fonctionnalites" className="py-20 sm:py-24">
      <div className="container-bk">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Fonctionnalités</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Un logiciel. Plusieurs dimensions de sécurité.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-lg leading-relaxed text-ink-lighter">
              De l’enregistrement des personnes jusqu’aux rapports pour la direction, BOKENGI couvre
              l’ensemble du cycle de contrôle des accès de votre établissement.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 3) * 90} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-2xl border border-surface-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-cardHover hover:border-primary-200">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary-600 transition-transform duration-300 group-hover:scale-x-100" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors duration-200 group-hover:bg-primary-600 group-hover:text-white">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-ink">
                  <span className="mr-2 text-primary-600/60">{String(i + 1).padStart(2, '0')}</span>
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-lighter">{f.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
