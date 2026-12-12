CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE public.students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    class_group_id UUID NOT NULL,
    name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 150),
    email TEXT NOT NULL UNIQUE,
    registration TEXT NOT NULL UNIQUE,
    class_name TEXT NOT NULL,
    class_series TEXT NOT NULL 
        CHECK (class_series IN ('A', 'B', 'C', 'D')),
    status TEXT NOT NULL
        CHECK (status IN ('active', 'in_monitoring', 'transferred', 'inactive')),
    alert_level TEXT NOT NULL
        CHECK (alert_level IN ('NORMAL', 'ATENCAO', 'PRIORITARIO')),
    active BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
