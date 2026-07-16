# Refonte site SAS Bonny Thomas — deratisation-noyer89

## Projet
Refonte du site existant **SAS Bonny Thomas — Gestion des nuisibles** (Noyers, Yonne 89).
Le site actuel est à reprendre visuellement. Cliente exigeante → le rendu doit être **propre et soigné**.

## Identité

### Coordonnées
- Email : thom.bonny@orange.fr
- Téléphone : 06 80 58 14 46
- Facebook : https://www.facebook.com/people/SAS-Thomas-BONNY/100053556278028/

### Charte
- **Vert principal** : `#375c0f`
- **Jaune accent** : `#ffcf06`
- **Titres** : Merriweather (serif)
- **Texte courant** : Open Sans (sans-serif)
- **Logo** : `logo-sas-bonny-thomas-168w.webp` (carré vert avec typo blanche + souris/guêpe/punaise + bandeau jaune)

## Arborescence (à conserver telle quelle)

- **Dératisation**
- **Désinsectisation** (menu déroulant)
  - Cafards et blattes
  - Punaises de lit
  - Chenilles processionnaires
  - Guêpes et frelons
- **Désinfection** (menu déroulant)
  - Coronavirus
  - Maisons et locaux
- **Dépigeonnage**
- **Traitement bois insectes**
- **Location de nacelle avec chauffeur**

CTA flottants côté droit : bouton mobile + bouton appel (sur fond jaune).

## Stack technique
**Astro** (sortie statique, composants partagés pour navbar/footer/CTA flottants, déployable sur hébergement classique type OVH/IONOS).

## Fichiers principaux
- `public/logo-sas-bonny-thomas-168w.webp` — logo officiel
- `src/content/home.md` — **Source unique** du contenu de la page d'accueil (texte exact de l'ancien site, aucun ajout inventé)
- `src/pages/index.astro` — Page d'accueil refondue (hero, services, formations, témoignages, actualités)
- `src/layouts/Layout.astro` — Layout global (Navbar + Footer + FloatingCTA)
- `src/components/` — Navbar, Footer, FloatingCTA, **FinalCTA** (carte premium verte partagée en bas de chaque page service — props `eyebrow`, `title` (mot accentué entre `*…*`), `subtitle`)
- `src/data/navigation.ts` — Navigation + coordonnées contact
- `src/styles/global.css` — Design tokens (couleurs/typo) + reset

## Règles de contenu
- **Aucun texte inventé** sur la home : tout le texte affiché doit correspondre à `src/content/home.md`.
- Conserver l'ordre des sections : Hero → Présentation → 3 services → Pourquoi → Formations → Diplômée → Témoignages → Actualités.

## Décisions importantes
- Conserver intégralement l'arborescence du site actuel.
- Privilégier un rendu visuel premium (cliente exigeante).
- Pas de slider sur le hero (jugé daté) — image fixe + animation subtile à la place.
- Astro `<Image>` pour toutes les photos (optimisation auto en WebP).
