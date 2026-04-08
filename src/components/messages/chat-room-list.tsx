import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface ChatRoom {
  matchId: string;
  driverName: string;
  jobTitle: string;
  lastMessage: string | null;
  lastMessageAt: string | null;
  unreadCount: number;
}

interface ChatRoomListProps {
  rooms: ChatRoom[];
}

export function ChatRoomList({ rooms }: ChatRoomListProps) {
  return (
    <div className="divide-y">
      {rooms.map((room) => (
        <Link
          key={room.matchId}
          href={`/messages/${room.matchId}`}
          className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
        >
          <Avatar className="h-10 w-10">
            <AvatarFallback>{room.driverName.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="font-medium text-sm truncate">{room.driverName}</p>
              {room.lastMessageAt && (
                <span className="text-xs text-gray-400 shrink-0 ml-2">
                  {new Date(room.lastMessageAt).toLocaleDateString("ja-JP", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 truncate">{room.jobTitle}</p>
            {room.lastMessage && (
              <p className="text-sm text-gray-600 truncate mt-0.5">
                {room.lastMessage}
              </p>
            )}
          </div>
          {room.unreadCount > 0 && (
            <Badge className="bg-[#0081e8] text-white shrink-0">
              {room.unreadCount}
            </Badge>
          )}
        </Link>
      ))}
    </div>
  );
}
