import {
  GraduationCap, Building2, Hospital, Landmark, Banknote, Home, Hotel, Factory,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';

const SECTORS = [
  {
    icon: GraduationCap,
    title: 'Écoles et universités',
    text: 'Suivi des présences des élèves, contrôle des badges du personnel et accueil sécurisé des visiteurs.',
  },
  {
    icon: Building2,
    title: 'Entreprises',
    text: 'Pointage des employés, contrôle des accès aux bureaux et traçabilité des mouvements.',
  },
  {
    icon: Hospital,
    title: 'Hôpitaux',
    text: 'Gestion des visiteurs, accès restreints aux zones sensibles et suivi des personnel soignant.',
  },
  {
    icon: Landmark,
    title: 'Administrations publiques',
    text: 'Contrôle des accès aux bâtiments publics et registre numérique des visiteurs.',
  },
  {
    icon: Banknote,
    title: 'Institutions',
    text: 'Sécurisation des sites institutionnels, permissions fines et rapports pour la direction.',
  },
  {
    icon: Home,
    title: 'Résidences',
    text: "Visiteurs et personnel, avec un mode Maison : sirène sur l’ordinateur quand une personne est détectée.",
  },
  {
    icon: Hotel,
    title: 'Hôtels',
    text: 'Accueil structuré des clients et des prestataires, avec un registre des arrivées et des départs.',
  },
  {
    icon: Factory,
    title: 'Sites industriels et commerciaux',
    text: 'Contrôle des entrées usines, entrepôts et sites commerciaux, avec historique complet.',
  },
];

export function Sectors() {
  return (
    <section id="secteurs" className="py-20 sm:py-24">
      <div className="container-bk">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">Secteurs d’application</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Conçu pour tous les établissements qui accueillent du monde
            </h2>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 4) * 80} className="h-full">
              <article className="group flex h-full flex-col items-start rounded-2xl border border-surface-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-200 hover:shadow-cardHover">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-light text-ink-lighter transition-colors duration-200 group-hover:bg-primary-600 group-hover:text-white">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-lighter">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
