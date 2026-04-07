-- =============================================
-- 定期配送マッチングシステム 初期スキーマ
-- =============================================

-- ========== users ==========
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('shipper', 'driver', 'admin')),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  name VARCHAR(100) NOT NULL,
  company_name VARCHAR(200),
  avatar_url TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  rating_avg DECIMAL(2,1) NOT NULL DEFAULT 0.0,
  rating_count INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'withdrawn')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_select_own" ON public.users
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "users_update_own" ON public.users
  FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "users_insert_own" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);
-- 荷主が応募者情報を参照できるようにする
CREATE POLICY "users_select_as_shipper" ON public.users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.matches m
      JOIN public.jobs j ON j.id = m.job_id
      WHERE m.driver_id = public.users.id
      AND j.shipper_id = auth.uid()
    )
  );

-- ========== driver_profiles ==========
CREATE TABLE public.driver_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  license_type TEXT NOT NULL CHECK (license_type IN ('ordinary', 'medium', 'large', 'large_special')),
  license_number VARCHAR(20),
  license_expiry DATE,
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('light', '1t', '2t', '4t', '10t')),
  vehicle_number VARCHAR(20),
  has_refrigeration BOOLEAN NOT NULL DEFAULT false,
  operating_area_lat DECIMAL(10,7),
  operating_area_lng DECIMAL(10,7),
  operating_area_radius_km DECIMAL(6,1),
  available_days JSONB,
  insurance_verified BOOLEAN NOT NULL DEFAULT false,
  badge_ids UUID[] DEFAULT '{}',
  UNIQUE(user_id)
);

ALTER TABLE public.driver_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "driver_profiles_select_own" ON public.driver_profiles
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "driver_profiles_update_own" ON public.driver_profiles
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "driver_profiles_insert_own" ON public.driver_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);
-- 荷主が応募ドライバーのプロフィールを参照
CREATE POLICY "driver_profiles_select_as_shipper" ON public.driver_profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.matches m
      JOIN public.jobs j ON j.id = m.job_id
      WHERE m.driver_id = public.driver_profiles.user_id
      AND j.shipper_id = auth.uid()
    )
  );

-- ========== jobs ==========
CREATE TABLE public.jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipper_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  origin_address TEXT NOT NULL,
  origin_lat DECIMAL(10,7),
  origin_lng DECIMAL(10,7),
  dest_address TEXT NOT NULL,
  dest_lat DECIMAL(10,7),
  dest_lng DECIMAL(10,7),
  distance_km DECIMAL(6,1),
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('light', '1t', '2t', '4t', '10t')),
  cargo_type TEXT NOT NULL CHECK (cargo_type IN ('normal', 'refrigerated', 'frozen', 'precision')),
  schedule JSONB NOT NULL DEFAULT '{}',
  reward_per_trip INTEGER NOT NULL,
  contract_months INTEGER NOT NULL DEFAULT 3,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'open', 'matched', 'closed')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "jobs_select_own" ON public.jobs
  FOR SELECT USING (auth.uid() = shipper_id);
CREATE POLICY "jobs_insert_own" ON public.jobs
  FOR INSERT WITH CHECK (auth.uid() = shipper_id);
CREATE POLICY "jobs_update_own" ON public.jobs
  FOR UPDATE USING (auth.uid() = shipper_id);
CREATE POLICY "jobs_delete_own" ON public.jobs
  FOR DELETE USING (auth.uid() = shipper_id AND status = 'draft');
-- ドライバーが公開案件を参照
CREATE POLICY "jobs_select_open" ON public.jobs
  FOR SELECT USING (status = 'open');

CREATE INDEX idx_jobs_shipper ON public.jobs(shipper_id);
CREATE INDEX idx_jobs_status ON public.jobs(status);

-- ========== matches ==========
CREATE TABLE public.matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  driver_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'applied' CHECK (status IN ('applied', 'approved', 'active', 'ended', 'cancelled')),
  applied_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  approved_at TIMESTAMPTZ,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  cancel_reason TEXT
);

ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;

-- 荷主は自分の案件へのマッチングを参照
CREATE POLICY "matches_select_as_shipper" ON public.matches
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.jobs WHERE id = public.matches.job_id AND shipper_id = auth.uid())
  );
-- 荷主は承認・却下操作
CREATE POLICY "matches_update_as_shipper" ON public.matches
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.jobs WHERE id = public.matches.job_id AND shipper_id = auth.uid())
  );
-- ドライバーは自分のマッチングを参照
CREATE POLICY "matches_select_as_driver" ON public.matches
  FOR SELECT USING (auth.uid() = driver_id);
-- ドライバーが応募
CREATE POLICY "matches_insert_as_driver" ON public.matches
  FOR INSERT WITH CHECK (auth.uid() = driver_id);

CREATE INDEX idx_matches_job ON public.matches(job_id);
CREATE INDEX idx_matches_driver ON public.matches(driver_id);
CREATE INDEX idx_matches_status ON public.matches(status);

-- ========== deliveries ==========
CREATE TABLE public.deliveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  scheduled_date DATE NOT NULL,
  scheduled_time TIME NOT NULL,
  checked_in_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'missed', 'cancelled')),
  gps_log JSONB,
  photo_urls TEXT[] DEFAULT '{}',
  reward_amount INTEGER
);

ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;

-- マッチング参加者が配送を参照
CREATE POLICY "deliveries_select_participant" ON public.deliveries
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.matches m
      LEFT JOIN public.jobs j ON j.id = m.job_id
      WHERE m.id = public.deliveries.match_id
      AND (m.driver_id = auth.uid() OR j.shipper_id = auth.uid())
    )
  );

CREATE INDEX idx_deliveries_match ON public.deliveries(match_id);
CREATE INDEX idx_deliveries_date ON public.deliveries(scheduled_date);

-- ========== reviews ==========
CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  delivery_id UUID NOT NULL REFERENCES public.deliveries(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  reviewee_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reviews_select_all" ON public.reviews
  FOR SELECT USING (true);
CREATE POLICY "reviews_insert_own" ON public.reviews
  FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- ========== payments ==========
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  total_deliveries INTEGER NOT NULL,
  subtotal INTEGER NOT NULL,
  platform_fee INTEGER NOT NULL,
  tax INTEGER NOT NULL,
  total INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  paid_at TIMESTAMPTZ,
  stripe_payment_id VARCHAR(100)
);

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "payments_select_participant" ON public.payments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.matches m
      LEFT JOIN public.jobs j ON j.id = m.job_id
      WHERE m.id = public.payments.match_id
      AND (m.driver_id = auth.uid() OR j.shipper_id = auth.uid())
    )
  );

CREATE INDEX idx_payments_match ON public.payments(match_id);

-- ========== notifications ==========
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('new_job', 'match_applied', 'match_approved', 'delivery_reminder', 'review_request', 'payment')),
  title VARCHAR(200) NOT NULL,
  body TEXT,
  is_read BOOLEAN NOT NULL DEFAULT false,
  link_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notifications_select_own" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "notifications_update_own" ON public.notifications
  FOR UPDATE USING (auth.uid() = user_id);

CREATE INDEX idx_notifications_user ON public.notifications(user_id, is_read);

-- ========== messages ==========
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  attachment_url TEXT,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "messages_select_participant" ON public.messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.matches m
      LEFT JOIN public.jobs j ON j.id = m.job_id
      WHERE m.id = public.messages.match_id
      AND (m.driver_id = auth.uid() OR j.shipper_id = auth.uid())
    )
  );
CREATE POLICY "messages_insert_participant" ON public.messages
  FOR INSERT WITH CHECK (
    auth.uid() = sender_id
    AND EXISTS (
      SELECT 1 FROM public.matches m
      LEFT JOIN public.jobs j ON j.id = m.job_id
      WHERE m.id = public.messages.match_id
      AND (m.driver_id = auth.uid() OR j.shipper_id = auth.uid())
    )
  );

CREATE INDEX idx_messages_match ON public.messages(match_id, created_at);

-- ========== updated_at トリガー ==========
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
