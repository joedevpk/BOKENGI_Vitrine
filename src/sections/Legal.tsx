import { Reveal } from '../components/Reveal';

function LegalBlock({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-28 rounded-2xl border border-surface-border bg-white p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-lighter">{children}</div>
    </div>
  );
}

export function Legal() {
  return (
    <section className="bg-surface-light py-20 sm:py-24">
      <div className="container-bk max-w-4xl space-y-6">
        <Reveal>
          <div className="text-center">
            <span className="eyebrow">Informations légales</span>
            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Confidentialité &amp; mentions légales
            </h1>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <LegalBlock id="confidentialite" title="Confidentialité">
            <p>
              Les informations transmises via le formulaire de démonstration (nom, organisation,
              coordonnées, description des besoins) sont utilisées exclusivement par JOE DEV CODES
              pour répondre à votre demande et organiser une présentation de BOKENGI.
            </p>
            <p>
              Ces données ne sont ni vendues, ni partagées avec des tiers. Vous pouvez demander la
              suppression de vos informations à tout moment en nous écrivant à l’adresse de contact
              indiquée dans le pied de page.
            </p>
            <p>
              BOKENGI, le logiciel, est conçu pour que les données de contrôle des accès de votre
              établissement restent sur votre infrastructure locale.
            </p>
          </LegalBlock>
        </Reveal>

        <Reveal delay={200}>
          <LegalBlock id="mentions-legales" title="Mentions légales">
            <p>
              <strong className="text-ink">BOKENGI</strong> est un logiciel de gestion et de contrôle
              des accès édité par <strong className="text-ink">JOE DEV CODES</strong>, Kinshasa,
              République démocratique du Congo.
            </p>
            <p>
              Directeur de la publication : JOE DEV CODES. Les visuels de interfaces présentés sur ce
              site sont des maquettes conceptuelles destinées à illustrer le produit et peuvent ne pas
              refléter exactement l’interface finale.
            </p>
            <p>
              Pour toute question relative au site ou au logiciel, utilisez le formulaire de
              démonstration ou le canal WhatsApp indiqué sur cette page.
            </p>
          </LegalBlock>
        </Reveal>
      </div>
    </section>
  );
}
