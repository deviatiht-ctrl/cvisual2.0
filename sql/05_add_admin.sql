-- ============================================================
-- 05_add_admin.sql  ←  EXECITE APRE ENSKRIPSYON
-- Étapes:
--   1. Kreye yon kont sou /admin/ via formulaire
--   2. Chanje email la nan query anba a
--   3. Kouri SQL sa nan Supabase SQL Editor
-- ============================================================

-- Donner droits admin à l'utilisateur
UPDATE public.profiles
SET is_admin = TRUE
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'deviati.ht@gmail.com'
);

-- Vérification: doit retourner is_admin = true
SELECT
  au.email,
  p.full_name,
  p.is_admin,
  p.created_at
FROM auth.users au
JOIN public.profiles p ON p.id = au.id
WHERE au.email = 'deviati.ht@gmail.com';
