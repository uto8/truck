import { Card, CardContent } from "@/components/ui/card";
import { ChatRoomList } from "@/components/messages/chat-room-list";
import { MessageSquare } from "lucide-react";
import {
  mockMatches,
  mockMessages,
  mockCurrentUser,
} from "@/lib/mock-data";

export default function MessagesPage() {
  // 承認/稼働中のマッチングからチャットルームを生成
  const activeMatches = mockMatches.filter(
    (m) => m.status === "approved" || m.status === "active"
  );

  const rooms = activeMatches.map((match) => {
    const messages = mockMessages
      .filter((msg) => msg.match_id === match.id)
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

    const lastMsg = messages[0] || null;
    const unreadCount = messages.filter(
      (msg) =>
        msg.sender_id !== mockCurrentUser.id && !msg.is_read
    ).length;

    return {
      matchId: match.id,
      driverName: match.driver.name,
      jobTitle: match.job_title,
      lastMessage: lastMsg?.body || null,
      lastMessageAt: lastMsg?.created_at || null,
      unreadCount,
    };
  });

  rooms.sort((a, b) => {
    if (!a.lastMessageAt) return 1;
    if (!b.lastMessageAt) return -1;
    return (
      new Date(b.lastMessageAt).getTime() -
      new Date(a.lastMessageAt).getTime()
    );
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
