-- ============================================================
-- COMPLETE SCHEMA WITH DESIGN, PHOTO & VIDEO SUPPORT
-- Run this to create fresh database with all features
-- ============================================================

-- ---- EXTENSIONS ----
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ---- PROFILES ----
CREATE TABLE public.profiles (
  id         UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name  TEXT NOT NULL DEFAULT 'Clarens',
  is_admin   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ---- PROJETS ----
CREATE TABLE public.projets (
  id                UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom               TEXT NOT NULL,
  slug              TEXT UNIQUE NOT NULL,
  description       TEXT,
  description_courte TEXT,
  categorie         TEXT CHECK (categorie IN ('web','mobile','ai','startup','app','design','photography','video','other')),
  tech              TEXT[] DEFAULT '{}',
  image_url         TEXT,
  media_gallery     TEXT[] DEFAULT '{}',
  video_url         TEXT,
  github_url        TEXT,
  demo_url          TEXT,
  couleur           TEXT DEFAULT '#7C3AED',
  featured          BOOLEAN DEFAULT FALSE,
  statut            TEXT DEFAULT 'En développement',
  annee             INTEGER DEFAULT 2025,
  ordre             INTEGER DEFAULT 0,
  actif             BOOLEAN DEFAULT TRUE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---- COMPETENCES ----
CREATE TABLE public.competences (
  id        UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  categorie TEXT NOT NULL,
  nom       TEXT NOT NULL,
  pct       INTEGER NOT NULL CHECK (pct BETWEEN 0 AND 100),
  icone     TEXT,
  couleur   TEXT DEFAULT '#7C3AED',
  ordre     INTEGER DEFAULT 0,
  actif     BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---- MESSAGES CONTACT ----
CREATE TABLE public.messages_contact (
  id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nom        TEXT NOT NULL,
  email      TEXT NOT NULL,
  sujet      TEXT,
  message    TEXT NOT NULL,
  est_lu     BOOLEAN DEFAULT FALSE,
  reponse    TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---- PARAMETRES PORTFOLIO ----
CREATE TABLE public.parametres (
  cle        TEXT PRIMARY KEY,
  valeur     TEXT,
  label      TEXT
);

INSERT INTO public.parametres (cle, valeur, label) VALUES
  ('nom',        'Laurore Jean Clarens',                    'Nom complet'),
  ('titre',      'Vibe Coder & CS Student',                 'Titre'),
  ('email',      'deviati.ht@gmail.com',                    'Email'),
  ('github',     'https://github.com/clarens-jean',         'GitHub'),
  ('linkedin',   'https://linkedin.com/in/clarens',         'LinkedIn'),
  ('universite', 'Université Saint-François d''Assise',     'Université'),
  ('disponible', 'true',                                    'Disponible pour projets'),
  ('cv_url',     './assets/cv-clarens.pdf',                 'URL du CV');

-- ---- TRIGGER updated_at ----
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER upd_projets
  BEFORE UPDATE ON public.projets
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
