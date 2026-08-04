# Portfolio — Développeur Full Stack

Template de portfolio en **React + Tailwind CSS**, thème bleu ciel, avec bascule sombre/clair.

## Installation

```bash
npm install
npm run dev
```

Ouvre http://localhost:5173

## Déploiement sur Vercel

```bash
npm run build
```
Puis connecte le dépôt GitHub à Vercel (détection automatique de Vite).

## Personnalisation rapide

- **Photo** : remplace `public/profile.png` par ta photo (bras croisés, comme demandé).
- **Nom / rôle / stack** : dans `src/components/Hero.jsx`, modifie le bloc "code-object" et le titre.
- **À propos** : `src/components/About.jsx`.
- **Statistiques** : `src/components/Stats.jsx` — les valeurs actuelles sont des **placeholders**, remplace-les par tes vrais chiffres (projets livrés, années d'expérience, etc.) une fois disponibles.
- **Compétences** : `src/components/Skills.jsx` — ajoute/retire des icônes (bibliothèque `react-icons/si` pour les logos de technos, `lucide-react` pour les icônes génériques).
- **Projets** : section 100% éditable directement dans le site (bouton "Ajouter un projet"). Pour chaque projet tu peux renseigner soit un **lien**, soit une **capture d'écran** (upload d'image). Les données sont sauvegardées dans le `localStorage` du navigateur — donc persistantes tant que tu ne vides pas le cache. Pour rendre les projets visibles à **tous les visiteurs** (pas seulement toi), il faudra à terme brancher un vrai backend/API au lieu du localStorage — dis-le-moi si tu veux que je t'aide à faire ça (Node.js + une petite base SQLite/Postgres, par exemple).
- **Contact** : `src/components/Contact.jsx` — remplace l'email, le téléphone et les liens sociaux.
- **Couleurs** : palette bleu ciel définie dans `tailwind.config.js` (`sky` et `ink`).

## Stack

React 18 · Tailwind CSS · Vite · lucide-react · react-icons
