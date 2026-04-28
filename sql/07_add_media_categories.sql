-- ============================================================
-- 07_add_media_categories.sql
-- Add support for graphic design, photography, and videography
-- Run this on existing databases to update the schema
-- ============================================================

-- 1. Drop old constraint
ALTER TABLE public.projets 
DROP CONSTRAINT IF EXISTS projets_categorie_check;

-- 2. Add new constraint with expanded categories
ALTER TABLE public.projets
ADD CONSTRAINT projets_categorie_check 
CHECK (categorie IN ('web','mobile','ai','startup','app','design','photography','video','other'));

-- 3. Add media_gallery column if not exists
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

-- 4. Add video_url column if not exists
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

-- 5. Update updated_at trigger to include new columns
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;
