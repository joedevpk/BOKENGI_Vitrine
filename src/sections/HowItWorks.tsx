import { UserPlus, QrCode, ScanLine, LogIn, FileBarChart, BellRing } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const STEPS = [
  {
    icon: UserPlus,
    title: 'Enregistrer les personnes',
    text: 'Employés, élèves, personnel : chaque personne est enregistrée une seule fois avec ses informations et ses droits d’accès.',
  },
  {
    icon: QrCode,
    title: 'Générer leurs badges QR',
    text: 'BOKENGI produit instantanément un badge QR unique et sécurisé pour chaque personne enregistrée.',
  },
  {
    icon: ScanLine,
    title: 'Scanner les badges aux points d’accès',
    text: 'Aux portes, portails et postes de contrôle, le badge est scanné en moins d’une seconde, même depuis une webcam.',
  },
  {
    icon: LogIn,
    title: 'Enregistrer les entrées et sorties',
    text: 'Chaque scan crée automatiquement une entrée ou une sortie horodatée, associée à la personne et au lieu.',
  },
  {
    icon: FileBarChart,
    title: 'Consulter les historiques et rapports',
    text: 'Les responsables consultent les mouvements en temps réel et produisent des rapports en quelques clics.',
  },
  {
    icon: BellRing,
    title: 'Informer les responsables',
    text: 'Les notifications partent automatiquement aux bonnes personnes : arrivée d’un visiteur, alerte, anomalie d’accès.',
  },
];

export function HowItWorks() {
  return (
    <section id="fonctionnement" className="bg-surface-light py-20 sm:py-24">
      <div className="container-bk">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Comment ça fonctionne</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Du badge au rapport, en six étapes
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-lg leading-relaxed text-ink-lighter">
              Un parcours simple, du premier enregistrement jusqu’à l’information envoyée aux
              responsables.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-primary-300 via-primary-200 to-transparent lg:left-0 lg:top-8 lg:h-px lg:w-full lg:bg-gradient-to-r"
          />
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="relative">
              <div className="group h-full rounded-2xl border border-surface-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-cardHover hover:border-primary-200">
                <div className="flex items-center gap-4">
                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <s.icon className="h-5 w-5" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink">{s.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-lighter">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
