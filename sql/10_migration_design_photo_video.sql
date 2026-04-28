-- ============================================================
-- MIGRATION: Add Design, Photo & Video Support
-- Run this on existing database - preserves all data
-- ============================================================

-- 1. Add media_gallery column if not exists
DO $$ 
BEGIN 
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'projets' 
    AND column_name = 'media_gallery'
  ) THEN
    ALTER TABLE public.projets 
    ADD COLUMN media_gallery TEXT[] DEFAULT '{}';
  END IF;
END $$;

-- 2. Add video_url column if not exists
DO $$ 
BEGIN 
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'projets' 
    AND column_name = 'video_url'
  ) THEN
    ALTER TABLE public.projets 
    ADD COLUMN video_url TEXT;
  END IF;
END $$;

-- 3. Update categorie constraint to include new categories
ALTER TABLE public.projets 
DROP CONSTRAINT IF EXISTS projets_categorie_check;

ALTER TABLE public.projets
ADD CONSTRAINT projets_categorie_check 
CHECK (categorie IN ('web','mobile','ai','startup','app','design','photography','video','other'));

-- 4. Add new competences for Design
INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Design & Créatif', 'Figma', 85, 'palette', '#EC4899', 17
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'Figma' AND categorie = 'Design & Créatif'
);

INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Design & Créatif', 'Adobe Photoshop', 75, 'palette', '#EC4899', 18
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'Adobe Photoshop' AND categorie = 'Design & Créatif'
);

INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Design & Créatif', 'Adobe Illustrator', 70, 'palette', '#EC4899', 19
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'Adobe Illustrator' AND categorie = 'Design & Créatif'
);

INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Design & Créatif', 'Canva', 90, 'palette', '#EC4899', 20
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'Canva' AND categorie = 'Design & Créatif'
);

-- 5. Add new competences for Photo & Vidéo
INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Photo & Vidéo', 'Photographie', 80, 'camera', '#38BDF8', 21
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'Photographie' AND categorie = 'Photo & Vidéo'
);

INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Photo & Vidéo', 'Montage Vidéo', 75, 'camera', '#38BDF8', 22
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'Montage Vidéo' AND categorie = 'Photo & Vidéo'
);

INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Photo & Vidéo', 'DaVinci Resolve', 65, 'camera', '#38BDF8', 23
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'DaVinci Resolve' AND categorie = 'Photo & Vidéo'
);

INSERT INTO public.competences (categorie, nom, pct, icone, couleur, ordre) 
SELECT 'Photo & Vidéo', 'Premiere Pro', 70, 'camera', '#38BDF8', 24
WHERE NOT EXISTS (
  SELECT 1 FROM public.competences WHERE nom = 'Premiere Pro' AND categorie = 'Photo & Vidéo'
);

-- Done! Verify
SELECT 'Migration complete!' AS status;
SELECT 'Projets columns added: media_gallery, video_url' AS changes;
SELECT 'New categories: design, photography, video' AS changes;
SELECT 'Competences added: 8 new skills (Design & Photo/Vidéo)' AS changes;
