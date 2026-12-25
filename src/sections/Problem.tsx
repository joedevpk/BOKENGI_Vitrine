import { FileWarning, EyeOff, UserX, DoorOpen, TimerOff, ArrowRight, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const PROBLEMS = [
  {
    icon: FileWarning,
    title: 'Registres papier difficiles à exploiter',
    text: 'Les cahiers de présence et registres de visiteurs sont longs à remplir, impossibles à rechercher et se perdent avec le temps.',
  },
  {
    icon: EyeOff,
    title: 'Absence de traçabilité',
    text: "En cas d'incident, personne ne peut dire avec certitude qui est entré, à quelle heure, ni par quelle porte.",
  },
  {
    icon: UserX,
    title: 'Gestion complexe des visiteurs',
    text: 'Les visiteurs attendent, les hôtes ne sont pas informés, et aucun suivi structuré de leurs passages n’existe.',
  },
  {
    icon: DoorOpen,
    title: 'Plusieurs accès difficiles à contrôler',
    text: 'Portails, blocs, bâtiments : chaque point d’entrée finit par vivre sa propre vie, sans vue d’ensemble.',
  },
  {
    icon: TimerOff,
    title: "Manque d'informations en temps réel",
    text: 'Les responsables découvrent les problèmes après coup, sans notification ni donnée fiable sur les mouvements.',
  },
];

export function Problem() {
  return (
    <section id="solutions" className="bg-surface-light py-20 sm:py-24">
      <div className="container-bk">
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow">Le constat</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Qui entre dans votre établissement&nbsp;? Qui en sort&nbsp;?
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-lg leading-relaxed text-ink-lighter">
              Chaque jour, des écoles, des entreprises et des institutions accueillent des centaines de
              personnes sans disposer d’un outil fiable pour suivre leurs mouvements. Les conséquences
              sont connues&nbsp;:
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-surface-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-200 hover:shadow-cardHover">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-error/10 text-error">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-lighter">{p.text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal as="li" delay={PROBLEMS.length * 80} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-2xl bg-ink p-6 text-white">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/20 text-primary-300">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">
                  BOKENGI répond à chacun de ces problèmes
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Un logiciel unique, structuré, pensé pour le contrôle des accès et la
                  traçabilité des personnes dans votre établissement.
                </p>
              </div>
              <a
                href="#fonctionnalites"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-300 transition-colors hover:text-white"
              >
                Voir la solution
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
