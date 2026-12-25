# Project memory

## Product intent & audience

- BOKENGI : logiciel de contrôle d'accès (badges QR, gestion des visiteurs, suivi des présences, surveillance caméra) conçu pour réseau local, ciblant écoles, universités, hôpitaux, entreprises, administrations, résidences, hôtels et sites industriels en RDC (Kinshasa).
- Site vitrine commercial : visiteur doit comprendre le produit, le problème résolu, le fonctionnement, le public visé et comment demander une démonstration.
- Signature obligatoire : **BOKENGI by JOE DEV CODES**, footer localisé Kinshasa, RDC.
- Interdits : inventer clients, témoignages, statistiques, certifications, partenariats, ou présenter des maquettes comme captures réelles.

## Brand personality & voice

- Ton professionnel, rassurant, orienté décideurs (directeur d'école, responsable IT, DG, responsable sécurité).
- Narration progressive au scroll : problème → solution → fonctionnement → secteurs → démonstration.
- Français (contenus et UI).

## Visual design & UX direction

- Stack : Vite + React, Tailwind, lucide-react uniquement pour les icônes ; imports via alias `@/`.
- Structure : 12 sections (header fixe, hero avec maquette interactive, problème en cartes, 10 fonctionnalités numérotées, 6 étapes au scroll, section hors ligne sombre avec schéma animé [badge → serveur local → historiques → notifications en attente → Internet optionnel], 8 secteurs, galerie de 7 écrans maquettés, « Pourquoi BOKENGI », FAQ dépliable 8 questions, formulaire de démonstration, footer premium avec pages Confidentialité et Mentions légales).
- Animations progressives et fluides, performantes sur machines modestes, respect de `prefers-reduced-motion`.
- Responsive desktop/tablette/mobile, menu mobile fonctionnel, HTML sémantique, accessibilité et SEO/Open Graph/favicon soignés.
- Aucun bouton décoratif, aucun lien fictif.

## Decisions, constraints & rationale

- Formulaire de démonstration fonctionnel : chaque demande enregistrée en base (écriture seule, jamais lisible publiquement). Confirmation après succès ; en cas d'échec, message d'erreur réel avec relais WhatsApp.
- Authentification de la base sécurisée ; références d'accès stockées uniquement dans la configuration sécurisée du projet (jamais dans le code ou la mémoire).
- **Robustesse d'affichage (leçon d'un bug écran vide)** : la connexion à la base ne doit jamais être initialisée au chargement de la page — uniquement lors d'un envoi effectif du formulaire. Si la connexion n'est pas disponible, le site s'affiche normalement et le formulaire bascule sur le message WhatsApp au lieu de planter toute l'application.
- Galerie et hero : maquettes conceptuelles clairement identifiées, à remplacer par de vraies captures quand disponibles.
- Build et typecheck vérifiés après chaque correction ; livrables : sources, ressources graphiques, README de configuration/publication, liste des fonctionnalités.

## Open questions & assumptions

- Numéro WhatsApp encore en placeholder à remplacer (centralisé dans un seul fichier).
- Adresse e-mail de contact provisoire.
- Captures d'écran réelles du logiciel attendues pour remplacer les maquettes.
- Méthode de synchronisation des notifications hors ligne à préciser avec le client.
- Disponibilité de la connexion base côté aperçu à confirmer ; le relais WhatsApp sert de repli en attendant.