-- ============================================================
-- COMPLETE SEED DATA WITH DESIGN, PHOTO & VIDEO SKILLS
-- Run this after 08_complete_schema.sql
-- ============================================================

-- ---- SEED COMPETENCES ----
INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) VALUES
-- Frontend
('Frontend',  'React Native / Expo',     85, 'monitor', '#7C3AED', 1),
('Frontend',  'HTML / CSS / JS',         92, 'monitor', '#7C3AED', 2),
('Frontend',  'Three.js / WebGL',        65, 'monitor', '#7C3AED', 3),
('Frontend',  'Tailwind CSS',            88, 'monitor', '#7C3AED', 4),

-- Backend
('Backend',   'Supabase',                90, 'server',  '#06B6D4', 5),
('Backend',   'Python / FastAPI',        78, 'server',  '#06B6D4', 6),
('Backend',   'Node.js',                 72, 'server',  '#06B6D4', 7),
('Backend',   'PostgreSQL',              75, 'server',  '#06B6D4', 8),

-- IA & Data
('IA & Data', 'TensorFlow Lite',         65, 'brain',   '#A855F7', 9),
('IA & Data', 'Claude / GPT APIs',       95, 'brain',   '#A855F7', 10),
('IA & Data', 'Prompt Engineering',      98, 'brain',   '#A855F7', 11),
('IA & Data', 'LangChain',               60, 'brain',   '#A855F7', 12),

-- Tools
('Tools',     'Git / GitHub',            88, 'wrench',  '#10B981', 13),
('Tools',     'Cursor / Windsurf',       95, 'wrench',  '#10B981', 14),
('Tools',     'Figma / Galileo AI',      80, 'wrench',  '#10B981', 15),
('Tools',     'Docker (bases)',          55, 'wrench',  '#10B981', 16),

-- Design & Créatif
('Design & Créatif', 'Figma',             85, 'palette', '#EC4899', 17),
('Design & Créatif', 'Adobe Photoshop',   75, 'palette', '#EC4899', 18),
('Design & Créatif', 'Adobe Illustrator', 70, 'palette', '#EC4899', 19),
('Design & Créatif', 'Canva',             90, 'palette', '#EC4899', 20),

-- Photo & Vidéo
('Photo & Vidéo',    'Photographie',      80, 'camera',  '#38BDF8', 21),
('Photo & Vidéo',    'Montage Vidéo',     75, 'camera',  '#38BDF8', 22),
('Photo & Vidéo',    'DaVinci Resolve',   65, 'camera',  '#38BDF8', 23),
('Photo & Vidéo',    'Premiere Pro',      70, 'camera',  '#38BDF8', 24);

-- ---- SEED PROJETS (Sample with new categories) ----
INSERT INTO public.projets (nom, slug, categorie, description_courte, description, tech, image_url, media_gallery, video_url, github_url, demo_url, featured, statut, couleur, annee, ordre) VALUES
('AyitiSafe (Sentinel-AI)', 'ayitisafe', 'startup', 
 'Application mobile de sécurité communautaire pour Haïti',
 'Application mobile de sécurité communautaire pour Haïti. IA embarquée pour détection de danger, carte interactive des zones à risque, mode hors-ligne, forum anonyme sécurisé.',
 '["React Native", "Expo", "Python FastAPI", "TensorFlow Lite", "Supabase"]',
 './assets/ayitisafe.jpg', '{}', NULL,
 'https://github.com/clarens-jean/ayitisafe', NULL,
 TRUE, 'En développement', '#7C3AED', 2025, 1),

('Portfolio CVISUAL', 'cvisual-portfolio', 'web',
 'Site vitrine complet pour l''agence CVISUAL',
 'Site vitrine complet pour l''agence CVISUAL avec animations GSAP et design immersif.',
 '["HTML", "CSS", "JavaScript", "GSAP", "Supabase"]',
 './assets/cvisual.jpg', '{}', NULL,
 NULL, 'https://deviati.ht',
 FALSE, 'En ligne', '#06B6D4', 2025, 2),

('Session Photo Mariage', 'photo-mariage-jm', 'photography',
 'Couverture complète mariage - Jean & Marie',
 'Reportage photo complet du mariage de Jean et Marie. Préparation civile et religieuse, portraits, réception. Plus de 500 photos retouchées.',
 '["Photoshop", "Lightroom", "Canon R6"]',
 './assets/photo-mariage.jpg', 
 ARRAY[
   './assets/gallery/mariage-1.jpg',
   './assets/gallery/mariage-2.jpg',
   './assets/gallery/mariage-3.jpg',
   './assets/gallery/mariage-4.jpg'
 ], NULL,
 NULL, NULL,
 FALSE, 'Terminé', '#38BDF8', 2025, 3),

('Logo Resto Lakay', 'logo-resto-lakay', 'design',
 'Identité visuelle complète restaurant haïtien',
 'Création identité visuelle pour restaurant haïtien : logo, charte graphique, menus, cartes de visite, réseaux sociaux. Design moderne aux couleurs d''Haïti.',
 '["Illustrator", "Photoshop", "Figma"]',
 './assets/logo-lakay.jpg',
 ARRAY[
   './assets/gallery/lakay-logo-1.jpg',
   './assets/gallery/lakay-logo-2.jpg',
   './assets/gallery/lakay-menu.jpg',
   './assets/gallery/lakay-carte.jpg'
 ], NULL,
 NULL, NULL,
 FALSE, 'Terminé', '#EC4899', 2025, 4),

('Clip Vidéo Artistique', 'music-video-artist', 'video',
 'Réalisation clip musical - Artiste lokal',
 'Réalisation complète clip vidéo pour artiste haïtien : pré-production, tournage multi-caméras, étalonnage DaVinci Resolve, effets visuels, mixage audio.',
 '["Premiere Pro", "DaVinci Resolve", "After Effects"]',
 './assets/music-video.jpg', '{}',
 'https://www.youtube.com/embed/dQw4w9WgXcQ',
 NULL, 'https://youtube.com/watch?v=example',
 FALSE, 'En ligne', '#FBBF24', 2025, 5);

-- Verify data
SELECT 'Compétences:', COUNT(*) FROM public.competences UNION ALL
SELECT 'Projets:', COUNT(*) FROM public.projets UNION ALL
SELECT 'Paramètres:', COUNT(*) FROM public.parametres;
