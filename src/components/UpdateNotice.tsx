import { useEffect, useState } from 'react';
import { fetchReleases, type Release } from '../lib/supabase';

/** Bandeau affiché quand une version est publiée ; il reste fermé jusqu’à la suivante. */
export function UpdateNotice() {
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    fetchReleases()
      .then(([latest]) => {
        let seen: string | null = null;
        try { seen = localStorage.getItem('bk-version'); } catch { /* stockage bloqué */ }
        if (latest && latest.version !== seen) setRelease(latest);
      })
      .catch(() => {}); // sans base de données, aucun bandeau
  }, []);
  if (!release) return null;
  const close = () => {
    try { localStorage.setItem('bk-version', release.version); } catch { /* idem */ }
    setRelease(null);
  };
  return (
    <div role="status" className="fixed bottom-4 left-4 z-40 max-w-xs rounded-2xl border-l-4 border-primary-500 bg-white p-4 text-sm text-ink shadow-xl">
      <p className="font-semibold">Nouvelle version {release.version}</p>
      <p className="mt-1">{release.title}</p>
      <div className="mt-3 flex items-center gap-3">
        <a href="#mises-a-jour" className="btn-primary">Mettre à jour</a>
        <button type="button" className="underline" onClick={close}>Plus tard</button>
      </div>
    </div>
  );
}
