-- UPSA E-Voting System: Database Schema

-- 1. Students Table (Actual active users)
CREATE TABLE IF NOT EXISTS public.students (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    index_number TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    department TEXT,
    hall TEXT,
    year_of_study INTEGER,
    profile_photo_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 1.1 Student Registry (Pre-uploaded data from EC/Admin)
CREATE TABLE IF NOT EXISTS public.student_registry (
    index_number TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    department TEXT,
    hall TEXT,
    year_of_study INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. EC Officers Table
CREATE TABLE IF NOT EXISTS public.ec_officers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'officer', -- 'officer', 'admin'
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Elections Table
CREATE TABLE IF NOT EXISTS public.elections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL, -- 'SRC', 'DEPARTMENTAL', 'JCR'
    department TEXT, -- Null for SRC
    hall TEXT, -- Null for SRC/DEPARTMENTAL
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    nomination_start TIMESTAMPTZ,
    nomination_end TIMESTAMPTZ,
    status TEXT DEFAULT 'upcoming', -- 'upcoming', 'nomination', 'active', 'closed', 'archived'
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Eligible Voters Table (The Gatekeeper)
CREATE TABLE IF NOT EXISTS public.eligible_voters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    election_id UUID REFERENCES public.elections(id) ON DELETE CASCADE,
    index_number TEXT NOT NULL,
    student_id UUID REFERENCES public.students(id), -- Linked on first sign-in
    has_voted BOOLEAN DEFAULT FALSE,
    voted_at TIMESTAMPTZ,
    uploaded_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (election_id, index_number)
);

-- 5. Candidates Table
CREATE TABLE IF NOT EXISTS public.candidates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    election_id UUID REFERENCES public.elections(id) ON DELETE CASCADE,
    student_id UUID REFERENCES public.students(id) ON DELETE CASCADE,
    position TEXT NOT NULL,
    manifesto TEXT,
    poster_url TEXT,
    status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
    votes_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Votes Table (Anonymized)
CREATE TABLE IF NOT EXISTS public.votes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    election_id UUID REFERENCES public.elections(id) ON DELETE CASCADE,
    candidate_id UUID REFERENCES public.candidates(id) ON DELETE CASCADE,
    position TEXT NOT NULL,
    -- No voter_id here for anonymity, linked via eligible_voters.has_voted
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    action TEXT NOT NULL,
    target_table TEXT,
    target_id TEXT,
    details JSONB,
    ip_address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS) Examples

ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Students can view their own profile') THEN
        CREATE POLICY "Students can view their own profile" ON public.students
            FOR SELECT USING (auth.uid() = id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Students can insert their own profile') THEN
        CREATE POLICY "Students can insert their own profile" ON public.students
            FOR INSERT WITH CHECK (auth.uid() = id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Students can update their own profile') THEN
        CREATE POLICY "Students can update their own profile" ON public.students
            FOR UPDATE USING (auth.uid() = id);
    END IF;
END $$;


ALTER TABLE public.eligible_voters ENABLE ROW LEVEL SECURITY;
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Students can view their own eligibility') THEN
        CREATE POLICY "Students can view their own eligibility" ON public.eligible_voters
            FOR SELECT USING (auth.uid() = student_id);
    END IF;
END $$;

ALTER TABLE public.elections ENABLE ROW LEVEL SECURITY;
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view active elections') THEN
        CREATE POLICY "Anyone can view active elections" ON public.elections
            FOR SELECT USING (status != 'archived');
    END IF;
END $$;

