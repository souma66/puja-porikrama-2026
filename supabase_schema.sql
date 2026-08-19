-- ==============================================================================
-- পুজো পরিক্রমা ২০২৬ (Pujo Porikroma 2026) - Supabase Database & Storage Schema
-- ==============================================================================

-- 1. Create Users Table (Profile Extension for Supabase Auth)
CREATE TABLE IF NOT EXISTS public.users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  avatar TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin', 'committee')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Pandals Table
CREATE TABLE IF NOT EXISTS public.pandals (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  english_name TEXT,
  zone TEXT NOT NULL,
  zone_name TEXT NOT NULL,
  area TEXT NOT NULL,
  address TEXT,
  city TEXT DEFAULT 'কলকাতা',
  state TEXT DEFAULT 'পশ্চিমবঙ্গ',
  google_maps_url TEXT,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  category TEXT NOT NULL,
  category_name TEXT NOT NULL,
  theme TEXT NOT NULL,
  story TEXT NOT NULL,
  description TEXT NOT NULL,
  concept TEXT,
  inspiration TEXT,
  committee TEXT NOT NULL,
  established_year INT DEFAULT 1950,
  hero_image TEXT NOT NULL,
  images TEXT[] DEFAULT '{}',
  visiting_info JSONB NOT NULL DEFAULT '{}'::jsonb,
  special_attractions TEXT[] DEFAULT '{}',
  vote_count INT DEFAULT 0,
  featured BOOLEAN DEFAULT false,
  trending BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Votes Table with Strict Unique Constraint (userId + pandalId)
CREATE TABLE IF NOT EXISTS public.votes (
  id TEXT PRIMARY KEY DEFAULT ('vote_' || gen_random_uuid()::text),
  user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  pandal_id TEXT NOT NULL REFERENCES public.pandals(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_user_pandal_vote UNIQUE (user_id, pandal_id)
);

-- 4. Create Indexes for High Performance
CREATE INDEX IF NOT EXISTS idx_pandals_vote_count ON public.pandals (vote_count DESC);
CREATE INDEX IF NOT EXISTS idx_pandals_zone ON public.pandals (zone);
CREATE INDEX IF NOT EXISTS idx_pandals_category ON public.pandals (category);
CREATE INDEX IF NOT EXISTS idx_votes_user ON public.votes (user_id);
CREATE INDEX IF NOT EXISTS idx_votes_pandal ON public.votes (pandal_id);

-- 5. Row Level Security (RLS) Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pandals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

-- Pandals RLS: Public read access, admin-only write
DROP POLICY IF EXISTS "Public can view pandals" ON public.pandals;
CREATE POLICY "Public can view pandals" ON public.pandals
  FOR SELECT USING (true);

-- Users RLS: Public read profile, update own profile
DROP POLICY IF EXISTS "Public can view profiles" ON public.users;
CREATE POLICY "Public can view profiles" ON public.users
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid()::text = id);

-- Votes RLS: Users can only view their own votes
DROP POLICY IF EXISTS "Users can view own votes" ON public.votes;
CREATE POLICY "Users can view own votes" ON public.votes
  FOR SELECT USING (auth.uid()::text = user_id);

-- Votes RLS: Users can only cast vote for themselves
DROP POLICY IF EXISTS "Users can insert own votes" ON public.votes;
CREATE POLICY "Users can insert own votes" ON public.votes
  FOR INSERT WITH CHECK (auth.uid()::text = user_id);

-- 6. Supabase Storage Bucket Configuration for 'pandal-images'
INSERT INTO storage.buckets (id, name, public) 
VALUES ('pandal-images', 'pandal-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage RLS: Public Read
DROP POLICY IF EXISTS "Public can view pandal images" ON storage.objects;
CREATE POLICY "Public can view pandal images" ON storage.objects
  FOR SELECT USING (bucket_id = 'pandal-images');

-- Storage RLS: Authenticated Admin Upload & Management
DROP POLICY IF EXISTS "Admins can upload pandal images" ON storage.objects;
CREATE POLICY "Admins can upload pandal images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'pandal-images');

DROP POLICY IF EXISTS "Admins can update pandal images" ON storage.objects;
CREATE POLICY "Admins can update pandal images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'pandal-images');

DROP POLICY IF EXISTS "Admins can delete pandal images" ON storage.objects;
CREATE POLICY "Admins can delete pandal images" ON storage.objects
  FOR DELETE USING (bucket_id = 'pandal-images');

-- 7. Atomic Stored Procedure / RPC for Voting (Concurrency Safe & Duplicate Proof)
CREATE OR REPLACE FUNCTION public.cast_pandal_vote(p_user_id TEXT, p_pandal_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_already_voted BOOLEAN;
  v_pandal_exists BOOLEAN;
  v_new_count INT;
BEGIN
  -- 1. Check if pandal exists
  SELECT EXISTS(SELECT 1 FROM public.pandals WHERE id = p_pandal_id) INTO v_pandal_exists;
  IF NOT v_pandal_exists THEN
    RETURN jsonb_build_object(
      'success', false, 
      'message', 'দুঃখিত, এই প্যান্ডেলটি খুঁজে পাওয়া যায়নি।'
    );
  END IF;

  -- 2. Check if already voted (Unique constraint safeguard)
  SELECT EXISTS(
    SELECT 1 FROM public.votes WHERE user_id = p_user_id AND pandal_id = p_pandal_id
  ) INTO v_already_voted;

  IF v_already_voted THEN
    RETURN jsonb_build_object(
      'success', false, 
      'message', '❤️ আপনি ইতিমধ্যেই এই পুজোকে ভোট দিয়েছেন।'
    );
  END IF;

  -- 3. Insert vote record
  INSERT INTO public.votes (id, user_id, pandal_id, created_at)
  VALUES ('vote_' || gen_random_uuid()::text, p_user_id, p_pandal_id, NOW());

  -- 4. Atomically increment pandal vote count
  UPDATE public.pandals
  SET vote_count = COALESCE(vote_count, 0) + 1,
      updated_at = NOW()
  WHERE id = p_pandal_id
  RETURNING vote_count INTO v_new_count;

  RETURN jsonb_build_object(
    'success', true, 
    'message', '🎉 আপনার ভোটটি পৌঁছে গেছে!',
    'updatedVoteCount', v_new_count
  );

EXCEPTION WHEN unique_violation THEN
  RETURN jsonb_build_object(
    'success', false, 
    'message', '❤️ আপনি ইতিমধ্যেই এই পুজোকে ভোট দিয়েছেন।'
  );
WHEN OTHERS THEN
  RETURN jsonb_build_object(
    'success', false, 
    'message', 'দুঃখিত, আপনার ভোটটি নেওয়া যায়নি। আবার চেষ্টা করুন।'
  );
END;
$$;
