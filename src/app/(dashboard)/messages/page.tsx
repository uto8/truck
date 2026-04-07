import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatRoomList } from "@/components/messages/chat-room-list";
import { MessageSquare } from "lucide-react";

export default async function MessagesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 自分の案件に紐づくマッチングを取得
  const { data: matches } = await supabase
    .from("matches")
    .select(
      "id, driver_id, jobs!inner(title, shipper_id), users!inner(name)"
    )
    .eq("jobs.shipper_id", user!.id)
    .in("status", ["approved", "active"]);

  // 各マッチングの最新メッセージと未読数を取得
  const rooms = await Promise.all(
    (matches || []).map(async (match: Record<string, unknown>) => {
      const matchId = match.id as string;
      const driver = match.users as Record<string, unknown>;
      const job = match.jobs as Record<string, unknown>;

      const { data: lastMsg } = await supabase
        .from("messages")
        .select("body, created_at")
        .eq("match_id", matchId)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      const { count: unreadCount } = await supabase
        .from("messages")
        .select("id", { count: "exact", head: true })
        .eq("match_id", matchId)
        .neq("sender_id", user!.id)
        .eq("is_read", false);

      return {
        matchId,
        driverName: driver.name as string,
        jobTitle: job.title as string,
        lastMessage: lastMsg?.body || null,
        lastMessageAt: lastMsg?.created_at || null,
        unreadCount: unreadCount || 0,
      };
    })
  );

  // 最新メッセージ順でソート
  rooms.sort((a, b) => {
    if (!a.lastMessageAt) return 1;
    if (!b.lastMessageAt) return -1;
    return new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime();
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">メッセージ</h1>

      <Card>
        {rooms.length === 0 ? (
          <CardContent className="flex flex-col items-center justify-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-500">メッセージはまだありません</p>
            <p className="text-sm text-gray-400 mt-1">
              ドライバーを承認するとチャットが利用できます
            </p>
          </CardContent>
        ) : (
          <ChatRoomList rooms={rooms} />
        )}
      </Card>
    </div>
  );
}
