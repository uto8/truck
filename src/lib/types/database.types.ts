export type UserRole = "shipper" | "driver" | "admin";
export type UserStatus = "active" | "suspended" | "withdrawn";
export type LicenseType = "ordinary" | "medium" | "large" | "large_special";
export type VehicleType = "light" | "1t" | "2t" | "4t" | "10t";
export type CargoType = "normal" | "refrigerated" | "frozen" | "precision";
export type JobStatus = "draft" | "open" | "matched" | "closed";
export type MatchStatus = "applied" | "approved" | "active" | "ended" | "cancelled";
export type DeliveryStatus = "scheduled" | "in_progress" | "completed" | "missed" | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type NotificationType = "new_job" | "match_applied" | "match_approved" | "delivery_reminder" | "review_request" | "payment";

export interface User {
  id: string;
  role: UserRole;
  email: string;
  phone: string;
  name: string;
  company_name: string | null;
  avatar_url: string | null;
  is_verified: boolean;
  rating_avg: number;
  rating_count: number;
  status: UserStatus;
  created_at: string;
  updated_at: string;
}

export interface DriverProfile {
  id: string;
  user_id: string;
  license_type: LicenseType;
  license_number: string | null;
  license_expiry: string | null;
  vehicle_type: VehicleType;
  vehicle_number: string | null;
  has_refrigeration: boolean;
  operating_area_lat: number | null;
  operating_area_lng: number | null;
  operating_area_radius_km: number | null;
  available_days: Record<string, unknown> | null;
  insurance_verified: boolean;
  badge_ids: string[];
}

export interface Job {
  id: string;
  shipper_id: string;
  title: string;
  description: string | null;
  origin_address: string;
  origin_lat: number | null;
  origin_lng: number | null;
  dest_address: string;
  dest_lat: number | null;
  dest_lng: number | null;
  distance_km: number | null;
  vehicle_type: VehicleType;
  cargo_type: CargoType;
  schedule: JobSchedule;
  reward_per_trip: number;
  contract_months: number;
  status: JobStatus;
  published_at: string | null;
  created_at: string;
}

export interface JobSchedule {
  frequency: "weekly" | "biweekly" | "monthly";
  days: string[];
  time_slot: { start: string; end: string };
  start_date: string;
}

export interface Match {
  id: string;
  job_id: string;
  driver_id: string;
  status: MatchStatus;
  applied_at: string;
  approved_at: string | null;
  started_at: string | null;
  ended_at: string | null;
  cancel_reason: string | null;
}

export interface Delivery {
  id: string;
  match_id: string;
  scheduled_date: string;
  scheduled_time: string;
  checked_in_at: string | null;
  completed_at: string | null;
  status: DeliveryStatus;
  gps_log: Record<string, unknown> | null;
  photo_urls: string[];
  reward_amount: number | null;
}

export interface Review {
  id: string;
  delivery_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface Payment {
  id: string;
  match_id: string;
  period_start: string;
  period_end: string;
  total_deliveries: number;
  subtotal: number;
  platform_fee: number;
  tax: number;
  total: number;
  status: PaymentStatus;
  paid_at: string | null;
  stripe_payment_id: string | null;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  body: string | null;
  is_read: boolean;
  link_url: string | null;
  created_at: string;
}

export interface Message {
  id: string;
  match_id: string;
  sender_id: string;
  body: string;
  attachment_url: string | null;
  is_read: boolean;
  created_at: string;
}

// リレーション付き型
export interface MatchWithDriver extends Match {
  driver: User;
  driver_profile?: DriverProfile;
}

export interface JobWithMatches extends Job {
  matches: MatchWithDriver[];
}

export interface MessageWithSender extends Message {
  sender: User;
}
