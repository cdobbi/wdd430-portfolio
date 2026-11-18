ALTER TABLE public.projects
ADD COLUMN IF NOT EXISTS year_completed integer;

ALTER TABLE public.projects
DROP CONSTRAINT IF EXISTS projects_year_completed_check;

ALTER TABLE public.projects
ADD CONSTRAINT projects_year_completed_check
CHECK (year_completed IS NULL OR year_completed BETWEEN 2000 AND 2099);
