-- ============================================================
-- 01_extensions.sql  ←  EXECITE AN PREMYE
-- Extensions PostgreSQL nécessaires
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Vérification
SELECT extname, extversion
FROM pg_extension
WHERE extname IN ('uuid-ossp', 'pgcrypto');
