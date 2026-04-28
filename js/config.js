const CONFIG = {
  SUPABASE_URL:  'https://fdimbzxcvrwoferuygim.supabase.co',
  SUPABASE_ANON: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZkaW1ienhjdnJ3b2ZlcnV5Z2ltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzMDE0NzUsImV4cCI6MjA4OTg3NzQ3NX0.Rm6eqZQlkqTpe6k0z-djDBr7aEwORp-6BnjZJXqYAP4',
};

const CLARENS = {
  nom:          'Laurore Jean Clarens',
  prenom:       'Clarens',
  titre:        'Étudiant CS & Vibe Coder',
  email:        'laurorejeanclarens9@gmail.com',
  emailAgence:  'deviati.ht@gmail.com',
  telephone:    '+509 3161 5567',
  telAgence:    '+509 3298 6751',
  tiktok:       'https://www.tiktok.com/@mr_clarens.__',
  instagram:    'https://www.instagram.com/mr_clarens.__',
  localisation: 'Port-au-Prince, Haïti',
  universite:   "Université Saint-François d'Assise",
  annee:        'Science Informatique',
  github:       'https://github.com/clarens-jean',
  linkedin:     'https://linkedin.com/in/clarens',

  roles: [
    'Vibe Coder 🚀',
    'CS Student 🎓',
    'CEO CVISUAL ⚡',
    'AI Builder 🤖',
    'Graphic Designer 🎨',
    'Photographer 📷',
    'Videographer 🎬',
    'Problem Solver 💡',
    'Haïtien fier 🇭🇹'
  ],

  terminal: {
    nom:        '"Laurore Jean Clarens"',
    role:       '"Vibe Coder & CS Student"',
    location:   '"Port-au-Prince, Haïti 🇭🇹"',
    universite: '"Université Saint-François d\'Assise"',
    entreprise: '"CVISUAL (CEO)"',
    tools:      '["Claude", "Cursor", "Windsurf", "ChatGPT"]',
    passion:    '"Tech pour Haïti 🔥"',
    disponible: 'true',
  },

  skills: [
    {
      cat: 'Frontend', icon: 'monitor', couleur: '#7C3AED',
      items: [
        { nom: 'React Native / Expo', pct: 85 },
        { nom: 'HTML / CSS / JS',     pct: 92 },
        { nom: 'Three.js / WebGL',    pct: 65 },
        { nom: 'Tailwind CSS',        pct: 88 },
      ]
    },
    {
      cat: 'Backend', icon: 'server', couleur: '#06B6D4',
      items: [
        { nom: 'Python / FastAPI', pct: 78 },
        { nom: 'Supabase',         pct: 90 },
        { nom: 'Node.js',          pct: 72 },
        { nom: 'PostgreSQL',       pct: 75 },
      ]
    },
    {
      cat: 'IA & Data', icon: 'brain', couleur: '#A855F7',
      items: [
        { nom: 'TensorFlow Lite',    pct: 65 },
        { nom: 'Claude / GPT APIs',  pct: 95 },
        { nom: 'Prompt Engineering', pct: 98 },
        { nom: 'LangChain',          pct: 60 },
      ]
    },
    {
      cat: 'Tools', icon: 'wrench', couleur: '#10B981',
      items: [
        { nom: 'Git / GitHub',       pct: 88 },
        { nom: 'Cursor / Windsurf',  pct: 95 },
        { nom: 'Figma / Galileo AI', pct: 80 },
        { nom: 'Docker (bases)',     pct: 55 },
      ]
    },
    {
      cat: 'Design & Créatif', icon: 'palette', couleur: '#EC4899',
      items: [
        { nom: 'Figma',              pct: 85 },
        { nom: 'Adobe Photoshop',    pct: 75 },
        { nom: 'Adobe Illustrator',  pct: 70 },
        { nom: 'Canva',              pct: 90 },
      ]
    },
    {
      cat: 'Photo & Vidéo', icon: 'camera', couleur: '#38BDF8',
      items: [
        { nom: 'Photographie',       pct: 80 },
        { nom: 'Montage Vidéo',      pct: 75 },
        { nom: 'DaVinci Resolve',    pct: 65 },
        { nom: 'Premiere Pro',       pct: 70 },
      ]
    },
  ],

  tools: [
    'Claude AI', 'ChatGPT', 'Cursor', 'Windsurf', 'React Native',
    'Expo', 'Supabase', 'FastAPI', 'TensorFlow Lite', 'Three.js',
    'GSAP', 'Tailwind', 'Git', 'Figma', 'Galileo AI', 'PostgreSQL',
    'Python', 'JavaScript', 'TypeScript', 'Node.js'
  ],

  projets: [
    {
      id: 1,
      nom:         'AyitiSafe (Sentinel-AI)',
      slug:        'ayitisafe',
      categorie:   'startup',
      description: 'Application mobile de sécurité communautaire pour Haïti. IA embarquée pour détection de danger, carte interactive des zones à risque, mode hors-ligne, forum anonyme sécurisé.',
      tech:        ['React Native', 'Expo', 'Python FastAPI', 'TensorFlow Lite', 'Supabase'],
      image:       './assets/ayitisafe.jpg',
      github:      'https://github.com/clarens-jean/ayitisafe',
      demo:        null,
      featured:    true,
      statut:      'En développement',
      couleur:     '#7C3AED',
      annee:       2025,
    },
    {
      id: 2,
      nom:         'Portfolio CVISUAL',
      slug:        'cvisual-portfolio',
      categorie:   'web',
      description: "Site vitrine complet pour l'agence CVISUAL avec animations GSAP et design immersif.",
      tech:        ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Supabase'],
      image:       './assets/cvisual.jpg',
      github:      null,
      demo:        'https://deviati.ht',
      featured:    false,
      statut:      'En ligne',
      couleur:     '#06B6D4',
      annee:       2025,
    },
    {
      id: 3,
      nom:         'Système de Facturation C',
      slug:        'facturation-c',
      categorie:   'app',
      description: 'Système de facturation en C pour quincaillerie avec gestion de stock, clients et reçus imprimés.',
      tech:        ['C', 'Fichiers binaires', 'Structures'],
      image:       './assets/facturation.jpg',
      github:      'https://github.com/clarens-jean/facturation-c',
      demo:        null,
      featured:    false,
      statut:      'Terminé',
      couleur:     '#10B981',
      annee:       2024,
    },
  ],

  experience: [
    {
      annee:   '2025 — Présent',
      titre:   'CEO & Product Lead',
      org:     'CVISUAL',
      type:    'startup',
      icon:    'rocket',
      couleur: '#7C3AED',
      desc:    "Fondateur et CEO de CVISUAL. Direction d'une équipe de 5 développeurs. Développement d'AyitiSafe soumis au DevExpo AI Challenge 2026 (Banj / Digicel Foundation).",
    },
    {
      annee:   '2022 — Présent',
      titre:   'Étudiant en Science Informatique',
      org:     "Université Saint-François d'Assise",
      type:    'education',
      icon:    'graduation-cap',
      couleur: '#06B6D4',
      desc:    'Formation en algorithmes, structures de données, programmation C/Java, bases de données, réseaux et génie logiciel.',
    },
    {
      annee:   '2024',
      titre:   'Développeur Vibe Coding',
      org:     'Freelance / Projets personnels',
      type:    'work',
      icon:    'code-2',
      couleur: '#A855F7',
      desc:    'Création de sites e-commerce, portfolios et applications web pour clients haïtiens en utilisant Claude AI, Cursor et Windsurf.',
    },
    {
      annee:   '2020 — Présent',
      titre:   "Passionné de Tech depuis l'enfance",
      org:     'Auto-didacte',
      type:    'milestone',
      icon:    'heart',
      couleur: '#10B981',
      desc:    "Apprentissage autodidacte du développement web, de l'IA et du design. Première ligne de code à l'adolescence. Jamais arrêté.",
    },
  ],
};
