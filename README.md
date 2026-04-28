# Portfolio — Laurore Jean Clarens

> *"Je ne code pas — je crée des expériences"*

Portfolio immersif de Laurore Jean Clarens, étudiant en Science Informatique & CEO de devIAti (Haïti).

---

## 🚀 Stack Technique

- **HTML / CSS / JavaScript** — Vanilla, modulaire
- **Three.js** — Scène 3D hero, particules, anneaux orbitaux
- **GSAP + ScrollTrigger** — Animations fluides, reveals au scroll
- **Supabase** — Backend: projets, compétences, messages, auth admin
- **Lucide Icons** — Iconographie cohérente

---

## 📁 Structure

```
clarens-portfolio/
├── index.html              ← Page principale (one-page)
├── projet.html             ← Détail projet (?slug=...)
├── assets/                 ← Images (clarens.jpg, og-image.jpg, etc.)
│   └── clarens.jpg         ← ⚠️ Ajouter votre photo ici
│
├── css/
│   ├── variables.css       ← Design tokens (couleurs, fonts, shadows)
│   ├── reset.css
│   ├── global.css          ← Styles globaux + boutons
│   ├── cursor.css          ← Curseur magnétique custom
│   ├── loader.css          ← Loader d'entrée
│   ├── navbar.css
│   ├── hero.css            ← Section hero + photo 3D + float cards
│   ├── about.css           ← Terminal JSON + carte université
│   ├── skills.css          ← Barres animées + marquee
│   ├── projects.css        ← Grille tilt 3D + featured
│   ├── experience.css      ← Timeline animée
│   ├── contact.css         ← Formulaire + footer
│   └── animations.css      ← Keyframes globaux
│
├── js/
│   ├── config.js           ← ⚠️ Données Clarens + clés Supabase
│   ├── loader.js           ← Séquence d'entrée avec barre de progress
│   ├── cursor.js           ← Curseur magnétique + effet hover
│   ├── particles.js        ← Canvas particules background
│   ├── hero-3d.js          ← Three.js: particules 3D + anneaux
│   ├── hero-text.js        ← GSAP: animations hero + typewriter + counters
│   ├── about.js            ← Terminal JSON animé
│   ├── skills.js           ← Rendu catégories + barres animées
│   ├── projects.js         ← Grille projets + filter + featured
│   ├── experience.js       ← Timeline avec IntersectionObserver
│   ├── contact.js          ← Formulaire + Supabase/mailto fallback
│   ├── scroll.js           ← Progress bar + smooth scroll
│   └── navbar.js           ← Scroll effects + active section + menu mobile
│
├── admin/
│   ├── index.html          ← Dashboard (stats + messages récents)
│   ├── projets.html        ← Liste + suppression projets
│   ├── projet-form.html    ← Ajouter / modifier un projet
│   ├── competences.html    ← Gérer compétences
│   ├── messages.html       ← Lire + répondre aux messages
│   ├── parametres.html     ← Paramètres portfolio + guide SQL
│   ├── admin.css           ← Styles dashboard admin
│   └── js/
│       ├── admin-auth.js   ← Auth Supabase + mode demo
│       ├── dashboard.js    ← Stats dynamiques
│       ├── projects-admin.js
│       └── skills-admin.js
│
└── sql/
    ├── 01_extensions.sql   ← EXECITE AN PREMYE
    ├── 02_schema.sql       ← EXECITE AN DEZYÈM
    ├── 03_rls.sql          ← EXECITE AN TWAZYÈM
    ├── 04_seed.sql         ← EXECITE AN KATYÈM
    └── 05_add_admin.sql    ← EXECITE APRE ENSKRIPSYON
```

---

## ⚡ Démarrage rapide

### 1. Sans Supabase (mode demo)
Ouvrez simplement `index.html` dans un navigateur. Tout fonctionne en local avec les données de `js/config.js`.

### 2. Avec Supabase (mode complet)

1. Créez un projet sur [supabase.com](https://supabase.com)
2. Dans l'éditeur SQL, exécutez dans l'ordre :
   ```
   sql/01_extensions.sql
   sql/02_schema.sql
   sql/03_rls.sql
   sql/04_seed.sql
   ```
3. Mettez à jour `js/config.js` :
   ```javascript
   const CONFIG = {
     SUPABASE_URL:  'https://VOTRE_PROJET.supabase.co',
     SUPABASE_ANON: 'VOTRE_CLE_ANON',
   };
   ```
4. Créez un compte admin via `/admin/` (sign up)
5. Exécutez `sql/05_add_admin.sql` (changez l'email)

---

## 🖼️ Assets à ajouter

Placez ces fichiers dans le dossier `assets/` :

| Fichier | Description |
|---------|-------------|
| `clarens.jpg` | Photo de profil (recommandé: 400×400px, format carré) |
| `cv-clarens.pdf` | CV téléchargeable |
| `og-image.jpg` | Image Open Graph (1200×630px) |
| `ayitisafe.jpg` | Screenshot AyitiSafe |
| `deviati.jpg` | Screenshot Portfolio devIAti |
| `facturation.jpg` | Screenshot Système Facturation |

---

## 🎨 Personnalisation

Toutes les données personnelles sont centralisées dans `js/config.js` :
- Nom, rôles, email, réseaux sociaux
- Compétences et niveaux
- Projets (en attendant Supabase)
- Textes du terminal JSON
- Timeline d'expérience

Les variables CSS sont dans `css/variables.css`.

---

## 📞 Contact

**Email:** deviati.ht@gmail.com  
**GitHub:** github.com/clarens-jean  
**Entreprise:** devIAti — Port-au-Prince, Haïti 🇭🇹

---

*Fait avec ♥ en Haïti · Laurore Jean Clarens © 2025*
