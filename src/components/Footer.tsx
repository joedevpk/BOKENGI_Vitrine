import { ShieldCheck, Mail, MapPin, MessageCircle } from 'lucide-react';
import { WhatsAppButton, whatsappLink, WHATSAPP_NUMBER } from './WhatsAppButton';

const NAV = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Fonctionnement', href: '#fonctionnement' },
  { label: 'À propos', href: '#createur' },
  { label: 'FAQ', href: '#faq' },
];

const FEATURES = [
  { label: 'Badges QR', href: '#fonctionnalites' },
  { label: 'Gestion des visiteurs', href: '#fonctionnalites' },
  { label: 'Surveillance caméra', href: '#fonctionnalites' },
  { label: 'Rapports & statistiques', href: '#fonctionnalites' },
  { label: 'Fonctionnement hors ligne', href: '#hors-ligne' },
];

export function Footer() {
  return (
    <footer className="bg-ink text-neutral-300">
      <div className="container-bk flex flex-col items-start gap-8 border-b border-white/15 py-20 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">Construisons ensemble un environnement mieux contrôlé.</p>
        <a href="#demonstration" className="btn-primary shrink-0">Demander une démonstration</a>
      </div>
      <div className="container-bk grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <a href="#accueil" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold tracking-tight text-white">
                BOKENGI
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-primary-200">
                by JOE DEV CODES
              </span>
            </span>
          </a>
          <p className="mt-5 text-sm leading-relaxed text-neutral-400">
            Logiciel intelligent de gestion et de contrôle des accès pour établissements, entreprises
            et institutions. Conçu pour fonctionner sur votre réseau local.
          </p>
          <p className="mt-5 flex items-start gap-2 text-sm text-neutral-400">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
            Kinshasa, République démocratique du Congo
          </p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Navigation</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-primary-300">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#demonstration" className="transition-colors hover:text-primary-300">
                Demander une démonstration
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Fonctionnalités">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Fonctionnalités
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {FEATURES.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-primary-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL ?? ''}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-primary-300"
              >
                <Mail className="h-4 w-4 text-primary-300" />
                {import.meta.env.VITE_CONTACT_EMAIL || 'E-mail à configurer'}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_NUMBER ? whatsappLink('Bonjour, je souhaite obtenir des informations sur BOKENGI.') : '#demonstration'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary-300"
              >
                <MessageCircle className="h-4 w-4 text-primary-300" />
                WhatsApp direct
              </a>
            </li>
            <li className="pt-2">
              <WhatsAppButton
                label="Discuter sur WhatsApp"
                className="btn border border-neutral-700 text-neutral-200 hover:border-primary-400 hover:text-primary-300"
                withIcon={false}
              />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="container-bk flex flex-col items-center justify-between gap-4 py-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            <span className="font-semibold text-neutral-300">BOKENGI</span> by{' '}
            <span className="font-semibold text-primary-300">JOE DEV CODES</span> — Tous droits
            réservés.
          </p>
          <div className="flex gap-6">
            <a href="#confidentialite" className="transition-colors hover:text-neutral-300">
              Confidentialité
            </a>
            <a href="#mentions-legales" className="transition-colors hover:text-neutral-300">
              Mentions légales
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
