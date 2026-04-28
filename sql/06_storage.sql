-- ============================================================
-- 06_storage.sql  ←  EXECITE SEPAREMAN
-- Supabase Storage: bucket pou imaj projets
-- ============================================================

-- Kreye bucket "projets" (public)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'projets',
  'projets',
  TRUE,
  5242880,   -- 5 MB max
  ARRAY['image/jpeg','image/jpg','image/png','image/webp','image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Lekti piblik (tout moun ka wè imaj yo)
CREATE POLICY "projets_images_public_read"
ON storage.objects FOR SELECT
USING (bucket_id = 'projets');

-- Sèlman utilizatè authentifye ka upload (admin sèlman gen yon kont)
CREATE POLICY "projets_images_admin_upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'projets'
  AND auth.role() = 'authenticated'
);

-- Sèlman utilizatè authentifye ka update
CREATE POLICY "projets_images_admin_update"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'projets'
  AND auth.role() = 'authenticated'
);

-- Sèlman utilizatè authentifye ka efase
CREATE POLICY "projets_images_admin_delete"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'projets'
  AND auth.role() = 'authenticated'
);

-- Vérification
SELECT id, name, public FROM storage.buckets WHERE id = 'projets';
