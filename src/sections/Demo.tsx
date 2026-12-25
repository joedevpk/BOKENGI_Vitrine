import { useState, type FormEvent } from 'react';
import { Send, MessageCircle, CheckCircle2, AlertTriangle, Loader2, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { whatsappLink } from '../components/WhatsAppButton';
import { submitDemoRequest } from '../lib/supabase';

const ORG_TYPES = [
  'École / Université',
  'Entreprise',
  'Hôpital / Santé',
  'Administration publique',
  'Institution',
  'Résidence',
  'Hôtel',
  'Site industriel / commercial',
  'Autre',
];

const PEOPLE_COUNTS = ['Moins de 100', '100 à 500', '500 à 1 000', '1 000 à 5 000', 'Plus de 5 000'];

type Status = 'idle' | 'sending' | 'success' | 'error';

const INITIAL = {
  full_name: '',
  organization: '',
  email: '',
  phone: '',
  org_type: ORG_TYPES[0],
  people_count: PEOPLE_COUNTS[1],
  message: '',
};

export function Demo() {
  const [values, setValues] = useState(INITIAL);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  function update(field: keyof typeof INITIAL, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    // Champ piège : invisible pour les visiteurs, souvent rempli par les robots.
    if (new FormData(e.currentTarget as HTMLFormElement).get('website')) {
      setStatus('error');
      setErrorMsg('Envoi refusé. Rechargez la page puis réessayez.');
      return;
    }
    setStatus('sending');
    setErrorMsg('');
    try {
      await submitDemoRequest(values);
      setStatus('success');
      setValues(INITIAL);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur inconnue est survenue.');
    }
  }

  return (
    <section id="demonstration" className="relative overflow-hidden bg-surface-light py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_20%_10%,rgba(249,115,22,0.07),transparent_70%)]"
      />
      <div className="container-bk relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <Reveal>
              <span className="eyebrow">Démonstration</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Découvrez une nouvelle manière de gérer vos accès.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-lighter">
                Échangeons sur les besoins de votre organisation et découvrons comment BOKENGI peut
                améliorer la gestion de vos accès et de vos visiteurs.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <ul className="mt-8 space-y-4">
                {[
                  'Présentation adaptée à votre type d’établissement.',
                  'Réponses à vos questions : QR, caméras, réseau local, installation.',
                  'Proposition de déploiement adaptée à vos locaux.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-lighter">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={400}>
              <a
                href={whatsappLink(
                  'Bonjour, je souhaite demander une démonstration de BOKENGI pour mon organisation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-xl border border-success/30 bg-success/5 px-5 py-4 transition-colors hover:bg-success/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/15 text-success">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    Contact rapide par WhatsApp
                  </span>
                  <span className="block text-xs text-ink-lighter">
                    Réponse plus rapide pour les premières questions
                  </span>
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-10 text-center" role="status">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">
                    Votre demande a bien été transmise.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-lighter">
                    Merci pour votre confiance. L’équipe BOKENGI vous contactera dans les plus brefs
                    délais pour organiser votre démonstration.
                  </p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-6">
                    Faire une nouvelle demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full_name" className="field-label">Nom complet *</label>
                      <input
                        id="full_name"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        className="field-input"
                        placeholder="Ex. Jean Kabasele"
                        value={values.full_name}
                        onChange={(e) => update('full_name', e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="organization" className="field-label">Organisation *</label>
                      <input
                        id="organization"
                        type="text"
                        required
                        maxLength={150}
                        autoComplete="organization"
                        className="field-input"
                        placeholder="Ex. Université de Kinshasa"
                        value={values.organization}
                        onChange={(e) => update('organization', e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">Adresse e-mail *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        maxLength={180}
                        autoComplete="email"
                        className="field-input"
                        placeholder="vous@organisation.cd"
                        value={values.email}
                        onChange={(e) => update('email', e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="field-label">Téléphone *</label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        maxLength={30}
                        autoComplete="tel"
                        className="field-input"
                        placeholder="+243 ..."
                        value={values.phone}
                        onChange={(e) => update('phone', e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="org_type" className="field-label">Type d’établissement *</label>
                      <select
                        id="org_type"
                        required
                        className="field-input"
                        value={values.org_type}
                        onChange={(e) => update('org_type', e.target.value)}
                      >
                        {ORG_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="people_count" className="field-label">
                        Nombre approximatif de personnes *
                      </label>
                      <select
                        id="people_count"
                        required
                        className="field-input"
                        value={values.people_count}
                        onChange={(e) => update('people_count', e.target.value)}
                      >
                        {PEOPLE_COUNTS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="field-label">Message</label>
                      <textarea
                        id="message"
                        rows={4}
                        maxLength={2000}
                        className="field-input resize-none"
                        placeholder="Décrivez brièvement vos besoins : nombre de bâtiments, points d'accès, caméras existantes..."
                        value={values.message}
                        onChange={(e) => update('message', e.target.value)}
                      />
                    </div>
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="mt-4 flex items-start gap-2 rounded-lg border border-error/30 bg-error/5 px-4 py-3 text-sm text-error"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full">
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Envoyer ma demande de démonstration
                      </>
                    )}
                  </button>

                  <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-lighter">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-600" />
                    Vos informations sont utilisées uniquement pour répondre à votre demande. Elles ne
                    sont jamais partagées avec des tiers.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
