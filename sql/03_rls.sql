-- ============================================================
-- 03_rls.sql  ←  EXECITE AN TWAZYÈM
-- Row Level Security + politiques d'accès
-- ============================================================

-- Activer RLS sur toutes les tables
ALTER TABLE public.profiles         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projets          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competences      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages_contact ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parametres       ENABLE ROW LEVEL SECURITY;

-- Fonction helper: vérifier si l'utilisateur est admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN LANGUAGE sql SECURITY DEFINER STABLE AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND is_admin = TRUE
  );
$$;

-- ---- PROFILES ----
CREATE POLICY "profiles_own_select"  ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "profiles_own_insert"  ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_admin_update" ON public.profiles
  FOR UPDATE USING (public.is_admin());

-- ---- PROJETS ----
-- Lecture publique (actifs seulement) + admin voit tout
CREATE POLICY "projets_public_read"  ON public.projets
  FOR SELECT USING (actif = TRUE OR public.is_admin());

-- Admin peut tout faire
CREATE POLICY "projets_admin_write"  ON public.projets
  FOR ALL USING (public.is_admin());

-- ---- COMPETENCES ----
CREATE POLICY "comp_public_read"  ON public.competences
  FOR SELECT USING (actif = TRUE OR public.is_admin());

CREATE POLICY "comp_admin_write"  ON public.competences
  FOR ALL USING (public.is_admin());

-- ---- MESSAGES CONTACT ----
-- Tout le monde peut insérer (formulaire de contact)
CREATE POLICY "msg_public_insert" ON public.messages_contact
  FOR INSERT WITH CHECK (TRUE);

-- Seul l'admin peut lire/modifier/supprimer
CREATE POLICY "msg_admin_all"    ON public.messages_contact
  FOR ALL USING (public.is_admin());

-- ---- PARAMETRES ----
-- Lecture publique des paramètres
CREATE POLICY "params_public_read"  ON public.parametres
  FOR SELECT USING (TRUE);

-- Seul l'admin peut modifier
CREATE POLICY "params_admin_write" ON public.parametres
  FOR ALL USING (public.is_admin());
