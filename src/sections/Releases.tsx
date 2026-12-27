import { useEffect, useState } from 'react';
import { fetchReleases, type Release } from '../lib/supabase';

export function Releases() {
  const [items, setItems] = useState<Release[]>([]);
  const [message, setMessage] = useState('Chargement des mises à jour…');

  useEffect(() => {
    fetchReleases()
      .then((r) => {
        setItems(r);
        setMessage(r.length ? '' : 'Aucune mise à jour publiée pour le moment.');
      })
      .catch(() => setMessage('Les mises à jour sont indisponibles pour le moment.'));
  }, []);

  return (
    <section id="mises-a-jour" className="scroll-mt-20 bg-white py-20">
      <div className="container-bk max-w-3xl">
        <h2 className="font-display text-3xl font-bold text-ink sm:text-5xl">Mises à jour du logiciel</h2>
        {message && <p className="mt-6">{message}</p>}
        {items.length > 0 && (
          <ol className="mt-6 list-decimal space-y-1 pl-5 text-sm">
            <li>Faites une sauvegarde avec « Sauvegarder BOKENGI ».</li>
            <li>Téléchargez la nouvelle version et fermez BOKENGI.</li>
            <li>Installez-la par-dessus l’ancienne, sans désinstaller.</li>
          </ol>
        )}
        {items.map((r) => (
          <article key={r.id} className="mt-8 border-l-4 border-primary-500 pl-5">
            <p className="text-sm">Version {r.version} · {new Date(r.created_at).toLocaleDateString('fr-FR')}</p>
            <h3 className="mt-1 text-xl font-semibold text-ink">{r.title}</h3>
            <p className="mt-2 whitespace-pre-line">{r.notes}</p>
            {r.download_url && <a href={r.download_url} className="btn-primary mt-4">Mettre à jour (télécharger v{r.version})</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
