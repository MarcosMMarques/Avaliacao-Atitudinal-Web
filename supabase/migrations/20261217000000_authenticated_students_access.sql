ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.students FROM anon;
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.students TO authenticated;

DROP POLICY IF EXISTS "Authenticated users can manage students" ON public.students;

CREATE POLICY "Authenticated users can manage students"
ON public.students
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
