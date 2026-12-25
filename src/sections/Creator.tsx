// Coller ici les liens réels : seuls les liens renseignés s’affichent.
const SOCIALS = [
  { label: 'Facebook', url: '' },
  { label: 'Instagram', url: '' },
  { label: 'LinkedIn', url: '' },
  { label: 'TikTok', url: '' },
  { label: 'GitHub', url: '' },
];

const PHOTOS = [
  { file: 'travail-1', alt: 'Développeur à son poste de travail, face à la caméra' },
  { file: 'travail-2', alt: 'Développeur travaillant sur ordinateur dans une salle informatique' },
  { file: 'medailles', alt: 'Six jeunes hommes avec des médailles devant le Pullman de Kinshasa' },
  { file: 'ville', alt: 'Portrait en pied devant un immeuble, le soir' },
  { file: 'atelier', alt: 'Autoportrait en noir et blanc près de médailles et de certificats' },
];

export function Creator() {
  return (
    <section id="createur" className="scroll-mt-20 bg-[#F5F5F4] py-20">
      <div className="container-bk grid items-center gap-12 lg:grid-cols-2">
        <img src="/images/portrait.webp" alt="Portrait devant un jardin et un immeuble, à la tombée du jour" loading="lazy" className="aspect-[3/4] w-full border-b-8 border-primary-500 object-cover" />
        <div>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-5xl">La personne derrière le logiciel</h2>
          <p className="mt-6 text-lg leading-relaxed">Je suis Joe Dev Codes, développeur full-stack, entrepreneur et étudiant en L3 informatique à la Haute École de Commerce de Kinshasa (ex-ISC).</p>
          <p className="mt-4 leading-relaxed">BOKENGI est un logiciel installable : ce site le présente, et vous pouvez me contacter pour une démonstration ou une installation dans votre organisation.</p>
          <p className="mt-4 leading-relaxed">Avec notre équipe, Digital Innovator, nous créons des solutions digitales.</p>
          <p className="mt-6 font-semibold">Retrouvez-moi sur les réseaux sous le nom Joe Dev Codes.</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {SOCIALS.filter((s) => s.url).map((s) => (
              <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="btn-secondary">{s.label}</a></li>
            ))}
          </ul>
          <a href="#demonstration" className="btn-primary mt-6">Demander une démonstration</a>
        </div>
      </div>
      <div className="container-bk mt-12 grid grid-cols-2 gap-3 md:grid-cols-6">
        {PHOTOS.map((p, i) => (
          <img key={p.file} src={`/images/${p.file}.webp`} alt={p.alt} loading="lazy" className={`w-full object-cover ${i < 3 ? 'aspect-[3/4] md:col-span-2' : 'md:aspect-[4/3] md:col-span-3'} ${i === 3 ? 'aspect-[3/4]' : ''} ${i === 4 ? 'col-span-2 aspect-[4/3]' : ''}`} />
        ))}
      </div>
    </section>
  );
}
