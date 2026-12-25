import { useState } from 'react';
import { AppMockup } from '../components/AppMockup';

export function Hero() {
  const [photo, setPhoto] = useState(true);
  return (
    <section id="accueil" className="relative overflow-hidden bg-ink pt-20 text-white">
      {photo && (
        <img src="/images/hero.jpg" alt="Agent de sécurité contrôlant un accès à l’entrée d’un immeuble" onError={() => setPhoto(false)} className="absolute inset-0 h-full w-full object-cover opacity-45" />
      )}
      <div className="container-bk relative grid items-center gap-12 py-20 lg:min-h-[44rem] lg:grid-cols-[1.1fr_1fr]">
        <div className="border-l-4 border-primary-500 pl-6">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">La sécurité commence par le contrôle.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-200">Une gestion intelligente des accès, des visiteurs et des présences pour les organisations qui veulent garder le contrôle de leurs espaces.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#apercu" className="btn-primary">Explorer BOKENGI</a>
            <a href="#demonstration" className="btn-secondary">Demander une démonstration</a>
          </div>
          <p className="mt-6 text-sm text-neutral-300">Conçu pour les organisations modernes en Afrique.</p>
        </div>
        <figure>
          <AppMockup />
          <figcaption className="mt-3 text-xs text-neutral-300">Maquette illustrative de l’interface.</figcaption>
        </figure>
      </div>
    </section>
  );
}
