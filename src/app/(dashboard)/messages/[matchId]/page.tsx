import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatThread } from "@/components/messages/chat-thread";
import { markMessagesAsRead } from "@/actions/messages";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Message } from "@/lib/types/database.types";

interface Props {
  params: Promise<{ matchId: string }>;
}

export default async function ChatPage({ params }: Props) {
  const { matchId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // マッチング情報を取得
  const { data: match, error } = await supabase
    .from("matches")
    .select("id, jobs!inner(title, shipper_id), users!inner(name)")
    .eq("id", matchId)
    .single();

  if (error || !match) notFound();

  const job = (match as Record<string, unknown>).jobs as Record<string, unknown>;
  const driver = (match as Record<string, unknown>).users as Record<string, unknown>;

  // メッセージ一覧
  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("match_id", matchId)
    .order("created_at", { ascending: true });

  // 既読にする
  await markMessagesAsRead(matchId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Link
          href="/messages"
          className="rounded-lg p-2 hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-lg font-bold">{driver.name as string}</h1>
          <p className="text-sm text-gray-500">{job.title as string}</p>
        </div>
      </div>

      <Card>
        <ChatThread
          matchId={matchId}
          currentUserId={user!.id}
          initialMessages={(messages || []) as Message[]}
        />
      </Card>
    </div>
  );
}
