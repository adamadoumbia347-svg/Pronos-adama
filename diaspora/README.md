# Sous le Baobab — site de rencontres de la diaspora africaine

Site statique (HTML/CSS/JS, aucune dépendance), indépendant d'Éduc'Animaux (`docs/`).
Ouvrez `index.html` dans un navigateur pour le voir.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique : accueil, agenda des rencontres, annuaire des membres, création de profil, proposition de rencontre, FAQ |
| `css/style.css` | Mise en page, thème clair/sombre automatique, version mobile |
| `js/app.js` | Données d'exemple, filtres, formulaires, bouton « Je participe » |

## Fonctionnement actuel

- L'agenda et l'annuaire sont pré-remplis avec des **exemples** (tableaux `RENCONTRES` et `MEMBRES` en haut de `js/app.js`) — remplacez-les par vos vraies données.
- Le profil créé, les rencontres proposées et les inscriptions sont enregistrés **dans le navigateur du visiteur** (`localStorage`) : rien n'est partagé entre visiteurs.
- Pour un vrai réseau (comptes, profils visibles par tous, messagerie), il faut brancher un serveur ou un service comme Supabase/Firebase à la place de l'objet `stock` dans `js/app.js`.

## Mise en ligne

Le dossier se dépose tel quel sur Netlify, Cloudflare Pages ou GitHub Pages.
Pour le publier avec le site actuel, déplacez-le dans `docs/diaspora/`.
