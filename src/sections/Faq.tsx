import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const FAQS = [
  {
    q: 'Qu’est-ce que BOKENGI ?',
    a: 'BOKENGI est un logiciel intelligent de gestion et de contrôle des accès, développé par JOE DEV CODES. Il centralise la gestion des personnes, les badges QR, le contrôle des entrées et sorties, la gestion des visiteurs, la surveillance par caméras et la production de rapports.',
  },
  {
    q: 'Comment fonctionne le contrôle par QR ?',
    a: 'Chaque personne enregistrée reçoit un badge QR unique. Aux points d’accès (poste de garde, portail, entrée d’un bâtiment), le badge est scanné avec un lecteur ou une webcam. BOKENGI vérifie immédiatement l’autorisation et enregistre le passage avec l’heure et le lieu.',
  },
  {
    q: 'Peut-on utiliser une webcam ?',
    a: 'Oui. Un simple scanner QR dédié ou une webcam connectée au poste de contrôle permet de lire les badges. Aucun matériel coûteux n’est obligatoire pour démarrer.',
  },
  {
    q: 'BOKENGI fonctionne-t-il sans Internet ?',
    a: 'Oui. BOKENGI est conçu pour fonctionner sur le réseau local de votre établissement : les scans, la vérification des badges, les historiques et le contrôle des accès continuent même en cas de coupure Internet. Les notifications externes sont mises en attente puis envoyées au retour de la connexion, selon votre configuration.',
  },
  {
    q: 'Peut-on utiliser des caméras IP ?',
    a: "Oui, les caméras RTSP et les webcams. BOKENGI affiche jusqu’à 4 flux en direct et détecte la présence d’une personne. La compatibilité se vérifie avec votre matériel.",
  },
  {
    q: 'Peut-on gérer plusieurs bâtiments ?',
    a: "Une installation gère plusieurs points d’accès et zones. La synchronisation entre plusieurs sites ou ordinateurs distants n’existe pas encore.",
  },
  { q: "BOKENGI reconnaît-il les visages ?", a: "Non. Les personnes sont identifiées par leur badge QR. La caméra signale seulement une présence." },
  { q: "BOKENGI ouvre-t-il les portes ou gère-t-il des horaires ?", a: "Non. Il affiche « autorisé » ou « refusé » et l’agent agit. Les horaires d’accès ne sont pas encore gérés." },
  { q: "Comment mettre à jour le logiciel ?", a: "Téléchargez la nouvelle version dans « Mises à jour » et installez-la par-dessus l’ancienne, après une sauvegarde. La mise à jour n’est pas automatique." },
  {
    q: 'Comment obtenir une démonstration ?',
    a: 'Remplissez le formulaire de la section « Démonstration » ou écrivez-nous directement sur WhatsApp. Un membre de l’équipe vous contacte pour organiser une présentation adaptée à votre établissement.',
  },
  {
    q: 'Comment installer le logiciel ?',
    a: "BOKENGI s’installe sur un PC Windows avec un fichier d’installation, puis s’active avec une licence propre à cet ordinateur. JOE DEV CODES vous accompagne.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="container-bk">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Reveal>
              <span className="eyebrow">FAQ</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Questions fréquentes
              </h2>
            </Reveal>
          </div>

          <ul className="mt-12 space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal as="li" key={item.q} delay={i * 40}>
                  <div
                    className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                      isOpen ? 'border-primary-200 bg-primary-50/40' : 'border-surface-border bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-display text-sm font-semibold text-ink sm:text-base">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-primary-600 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-ink-lighter">{item.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
