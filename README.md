# BOKENGI — Site vitrine (by JOE DEV CODES)

Site vitrine commercial du logiciel **BOKENGI**, logiciel intelligent de gestion et de contrôle des accès.

## Ce que le site fait

- Présentation complète du logiciel : fonctionnalités, fonctionnement, secteurs d'application, aperçu des écrans, FAQ.
- **Formulaire de démonstration fonctionnel** : chaque demande est enregistrée dans la base de données du projet (table `demo_requests`). Aucune confirmation n'est affichée tant que l'enregistrement n'a pas réussi.
- Bouton **WhatsApp** : contact direct par messagerie.
- Design responsive (mobile, tablette, ordinateur), animations respectant `prefers-reduced-motion`, SEO technique et Open Graph configurés.

## Configuration à effectuer

1. **Numéro WhatsApp** : le numéro actuellement renseigné est un placeholder. Remplacez la valeur de `WHATSAPP_NUMBER` dans `src/components/WhatsAppButton.tsx` par le vrai numéro au format international sans « + » ni espaces (ex. `243812345678`).
2. **Adresse e-mail de contact** : remplacez `contact@bokengi.app` dans `src/components/Footer.tsx` par la vraie adresse si différente.
3. **Consulter les demandes** : les demandes de démonstration sont lues dans la table `demo_requests` (via la console Supabase ou un futur espace d'administration).

## Publication

Le site est une application web statique une fois construite : `npm run build` génère le dossier `dist/`, publiable sur n'importe quel hébergeur statique ou via l'option de déploiement de Bolt.

## Fonctionnalités réellement opérationnelles

- Navigation fixe avec menu mobile complet.
- Formulaire de démonstration enregistré en base (avec messages d'erreur réels en cas d'échec).
- Liens WhatsApp fonctionnels (après configuration du numéro).
- Ancres de navigation entre toutes les sections (dont Confidentialité et Mentions légales).

## Éléments restants à configurer

- Numéro WhatsApp (placeholder).
- Adresse e-mail de contact (placeholder).
- Les captures d'écran réelles du logiciel : la galerie « Aperçu » utilise actuellement des **maquettes conceptuelles clairement identifiées** ; remplacez-les par de vraies captures quand elles seront disponibles.

## Déploiement (Netlify, Vercel ou Cloudflare Pages)
1. Copier `.env.example` vers `.env` et remplir les variables (les définir aussi chez l'hébergeur).
2. Appliquer les migrations : `supabase db push`.
3. Build : `npm run build` ; dossier publié : `dist`.
4. Lier le domaine (HTTPS automatique), puis tester le formulaire en ligne.

À faire : photos, limitation de débit (Edge Function ou CAPTCHA), sitemap et image Open Graph.

## Publier une mise à jour
Supabase > Table Editor > `releases` : ajouter une ligne (version, title, notes, download_url en https), puis cocher `published`.

## Lecture par le logiciel BOKENGI
`GET <SUPABASE_URL>/rest/v1/releases?select=version,title,notes,download_url&order=created_at.desc&limit=1`
avec l'en-tête `apikey: <clé anon>`. Comparer `version` à la version installée ; sans Internet, ignorer l'erreur.
