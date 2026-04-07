"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

interface JobFormData {
  title: string;
  description?: string;
  originAddress: string;
  originLat?: number;
  originLng?: number;
  destAddress: string;
  destLat?: number;
  destLng?: number;
  distanceKm?: number;
  vehicleType: string;
  cargoType: string;
  schedule: {
    frequency: string;
    days: string[];
    time_slot: { start: string; end: string };
    start_date: string;
  };
  rewardPerTrip: number;
  contractMonths: number;
}

export async function createJob(data: JobFormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "認証が必要です" };

  const { data: job, error } = await supabase
    .from("jobs")
    .insert({
      shipper_id: user.id,
      title: data.title,
      description: data.description || null,
      origin_address: data.originAddress,
      origin_lat: data.originLat || null,
      origin_lng: data.originLng || null,
      dest_address: data.destAddress,
      dest_lat: data.destLat || null,
      dest_lng: data.destLng || null,
      distance_km: data.distanceKm || null,
      vehicle_type: data.vehicleType,
      cargo_type: data.cargoType,
      schedule: data.schedule,
      reward_per_trip: data.rewardPerTrip,
      contract_months: data.contractMonths,
      status: "draft",
    })
    .select("id")
    .single();

  if (error) return { error: "案件の作成に失敗しました" };

  revalidatePath("/jobs");
  redirect(`/jobs/${job.id}`);
}

export async function publishJob(jobId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("jobs")
    .update({ status: "open", published_at: new Date().toISOString() })
    .eq("id", jobId);

  if (error) return { error: "案件の公開に失敗しました" };

  revalidatePath("/jobs");
  revalidatePath(`/jobs/${jobId}`);
  return { success: true };
}

export async function closeJob(jobId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("jobs")
    .update({ status: "closed" })
    .eq("id", jobId);

  if (error) return { error: "案件の終了に失敗しました" };

  revalidatePath("/jobs");
  revalidatePath(`/jobs/${jobId}`);
  return { success: true };
}

export async function deleteJob(jobId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("jobs").delete().eq("id", jobId);

  if (error) return { error: "案件の削除に失敗しました" };

  revalidatePath("/jobs");
  redirect("/jobs");
}
