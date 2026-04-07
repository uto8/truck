"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function approveApplicant(matchId: string, jobId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("matches")
    .update({
      status: "approved",
      approved_at: new Date().toISOString(),
    })
    .eq("id", matchId);

  if (error) return { error: "承認に失敗しました" };

  revalidatePath(`/jobs/${jobId}`);
  return { success: true };
}

export async function rejectApplicant(matchId: string, jobId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("matches")
    .update({
      status: "cancelled",
      cancel_reason: "荷主により却下",
    })
    .eq("id", matchId);

  if (error) return { error: "却下に失敗しました" };

  revalidatePath(`/jobs/${jobId}`);
  return { success: true };
}

export async function activateMatch(matchId: string, jobId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("matches")
    .update({
      status: "active",
      started_at: new Date().toISOString(),
    })
    .eq("id", matchId);

  if (error) return { error: "稼働開始に失敗しました" };

  // 案件ステータスをmatchedに更新
  await supabase
    .from("jobs")
    .update({ status: "matched" })
    .eq("id", jobId);

  revalidatePath(`/jobs/${jobId}`);
  return { success: true };
}
