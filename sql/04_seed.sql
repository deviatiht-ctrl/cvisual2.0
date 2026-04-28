-- ============================================================
-- 04_seed.sql  ←  EXECITE AN KATYÈM
-- Données initiales: projets + compétences
-- ============================================================

-- ---- PROJETS ----
INSERT INTO public.projets
  (nom, slug, description_courte, description, categorie, tech, couleur, featured, statut, annee, ordre)
VALUES
  (
    'AyitiSafe (Sentinel-AI)',
    'ayitisafe',
    'App mobile sécurité communautaire pour Haïti — IA embarquée, carte danger zones, mode offline.',
    'Application mobile de sécurité communautaire pour Haïti. IA embarquée pour détection de danger, carte interactive des zones à risque, mode hors-ligne, forum anonyme sécurisé. Soumis au DevExpo AI Challenge 2026 organisé par Banj / Digicel Foundation.',
    'startup',
    ARRAY['React Native', 'Expo', 'Python FastAPI', 'TensorFlow Lite', 'Supabase', 'GSAP'],
    '#7C3AED',
    TRUE,
    'En développement',
    2025,
    1
  ),
  (
    'Portfolio CVISUAL',
    'portfolio-cvisual',
    'Site vitrine pour l''agence CVISUAL avec animations GSAP.',
    'Site vitrine complet pour l''agence CVISUAL avec animations GSAP et design immersif. Intégration Supabase pour la gestion dynamique du contenu.',
    'web',
    ARRAY['HTML', 'CSS', 'JavaScript', 'GSAP', 'Supabase'],
    '#06B6D4',
    FALSE,
    'En ligne',
    2025,
    2
  ),
  (
    'Système Facturation C',
    'facturation-c',
    'Logiciel de facturation quincaillerie en langage C.',
    'Système de facturation complet en langage C pour une quincaillerie locale. Gestion de stock, base de données clients, génération de reçus et rapports imprimés. Utilise des fichiers binaires et des structures pour la persistance.',
    'app',
    ARRAY['C', 'Fichiers binaires', 'Structures de données'],
    '#10B981',
    FALSE,
    'Terminé',
    2024,
    3
  );

-- ---- COMPETENCES ----
INSERT INTO public.competences (categorie, nom, pct, couleur, ordre) VALUES
  -- Frontend
  ('Frontend', 'HTML / CSS / JavaScript', 92, '#7C3AED', 1),
  ('Frontend', 'React Native / Expo',     85, '#7C3AED', 2),
  ('Frontend', 'Tailwind CSS',            88, '#7C3AED', 3),
  ('Frontend', 'Three.js / WebGL',        65, '#7C3AED', 4),
  -- Backend
  ('Backend',  'Supabase',                90, '#06B6D4', 5),
  ('Backend',  'Python / FastAPI',        78, '#06B6D4', 6),
  ('Backend',  'PostgreSQL',              75, '#06B6D4', 7),
  ('Backend',  'Node.js',                 72, '#06B6D4', 8),
  -- IA
  ('IA & Data', 'Prompt Engineering',     98, '#A855F7', 9),
  ('IA & Data', 'Claude / GPT APIs',      95, '#A855F7', 10),
  ('IA & Data', 'TensorFlow Lite',        65, '#A855F7', 11),
  ('IA & Data', 'LangChain',              60, '#A855F7', 12),
  -- Tools
  ('Tools',    'Cursor / Windsurf',       95, '#10B981', 13),
  ('Tools',    'Git / GitHub',            88, '#10B981', 14),
  ('Tools',    'Figma / Galileo AI',      80, '#10B981', 15),
  ('Tools',    'Docker (bases)',          55, '#10B981', 16);

-- Vérification
SELECT 'Projets:' AS table_name,    COUNT(*) AS count FROM public.projets     UNION ALL
SELECT 'Compétences:', COUNT(*)                        FROM public.competences UNION ALL
SELECT 'Paramètres:',  COUNT(*)                        FROM public.parametres;
