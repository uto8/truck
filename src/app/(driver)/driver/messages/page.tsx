import { Card, CardContent } from "@/components/ui/card";
import { ChatRoomList } from "@/components/messages/chat-room-list";
import { MessageSquare } from "lucide-react";
import {
  mockDriverMatches,
  mockMessages,
  mockCurrentDriver,
} from "@/lib/mock-data";

export default function DriverMessagesPage() {
  // 承認/稼働中のマッチングからチャットルームを生成
  const activeMatches = mockDriverMatches.filter(
    (m) => m.status === "approved" || m.status === "active"
  );

  const rooms = activeMatches.map((match) => {
    const messages = mockMessages
      .filter((msg) => msg.match_id === match.id)
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      );

    const lastMsg = messages[0] || null;
    const unreadCount = messages.filter(
      (msg) =>
        msg.sender_id !== mockCurrentDriver.id && !msg.is_read
    ).length;

    return {
      matchId: match.id,
      driverName: match.shipper.company_name || match.shipper.name,
      jobTitle: match.job.title,
      lastMessage: lastMsg?.body || null,
      lastMessageAt: lastMsg?.created_at || null,
      unreadCount,
    };
  });

  return (
    <div>
      <div className="sticky top-0 z-40 bg-white border-b px-4 py-3">
        <h1 className="text-xl font-bold">メッセージ</h1>
      </div>

      <div className="p-4">
        <Card>
          {rooms.length === 0 ? (
            <CardContent className="flex flex-col items-center justify-center py-12">
              <MessageSquare className="h-12 w-12 text-gray-300 mb-3" />
              <p className="text-gray-500">メッセージはまだありません</p>
              <p className="text-sm text-gray-400 mt-1">
                案件が承認されるとチャットが利用できます
              </p>
            </CardContent>
          ) : (
            <ChatRoomList rooms={rooms} />
          )}
        </Card>
      </div>
    </div>
  );
}
