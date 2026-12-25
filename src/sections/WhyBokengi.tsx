import {
  Layers, History, KeyRound, WifiOff, TrendingUp, Settings2, Wrench, ArrowRight,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';

const REASONS = [
  {
    icon: Layers,
    title: 'Centralisation des opérations',
    text: 'Personnes, badges, visiteurs, caméras et rapports réunis dans un seul logiciel au lieu d’outils dispersés.',
  },
  {
    icon: History,
    title: 'Traçabilité des accès',
    text: 'Chaque entrée et chaque sortie est horodatée et consultable, même plusieurs mois après.',
  },
  {
    icon: KeyRound,
    title: 'Contrôle des permissions',
    text: 'Chaque utilisateur voit et fait uniquement ce que son rôle autorise.',
  },
  {
    icon: WifiOff,
    title: 'Fonctionnement local',
    text: 'Votre sécurité ne s’arrête pas quand Internet tombe : BOKENGI vit sur votre réseau.',
  },
  {
    icon: TrendingUp,
    title: 'Architecture évolutive',
    text: 'De quelques points d’accès à plusieurs bâtiments, le logiciel évolue avec votre établissement.',
  },
  {
    icon: Settings2,
    title: 'Adaptation aux institutions',
    text: 'Règles d’accès, groupes, notifications : la configuration reflète vos procédures réelles.',
  },
  {
    icon: Wrench,
    title: 'Accompagnement à l’installation',
    text: 'L’équipe JOE DEV CODES vous accompagne de l’installation à la prise en main par vos agents.',
  },
];

export function WhyBokengi() {
  return (
    <section id="a-propos" className="py-20 sm:py-24">
      <div className="container-bk">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Reveal>
              <span className="eyebrow">Pourquoi BOKENGI&nbsp;?</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Un logiciel pensé pour les organisations exigeantes
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 text-base leading-relaxed text-ink-lighter">
                BOKENGI est développé par <strong className="text-ink">JOE DEV CODES</strong>, un studio
                logiciel basé à Kinshasa, en République démocratique du Congo. Le produit est né d’un
                constat simple&nbsp;: les institutions locales ont besoin d’un contrôle des accès
                professionnel, qui fonctionne dans leurs conditions réelles.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <a href="#demonstration" className="btn-primary mt-8">
                Parler de votre projet
                <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {REASONS.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 2) * 80} className="h-full">
                <div className="flex h-full gap-4 rounded-2xl border border-surface-border bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary-200 hover:shadow-card">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{r.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-lighter">{r.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
