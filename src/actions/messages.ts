"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function sendMessage(matchId: string, body: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "認証が必要です" };

  const { error } = await supabase.from("messages").insert({
    match_id: matchId,
    sender_id: user.id,
    body,
  });

  if (error) return { error: "メッセージの送信に失敗しました" };

  revalidatePath(`/messages/${matchId}`);
  return { success: true };
}

export async function markMessagesAsRead(matchId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  await supabase
    .from("messages")
    .update({ is_read: true })
    .eq("match_id", matchId)
    .neq("sender_id", user.id)
    .eq("is_read", false);
}
