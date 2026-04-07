import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { ChatThread } from "@/components/messages/chat-thread";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import {
  mockMatches,
  mockMessages,
  mockCurrentUser,
} from "@/lib/mock-data";

interface Props {
  params: Promise<{ matchId: string }>;
}

export default async function ChatPage({ params }: Props) {
  const { matchId } = await params;
  const match = mockMatches.find((m) => m.id === matchId);

  if (!match) notFound();

  const messages = mockMessages
    .filter((msg) => msg.match_id === matchId)
    .sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );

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
          <h1 className="text-lg font-bold">{match.driver.name}</h1>
          <p className="text-sm text-gray-500">{match.job_title}</p>
        </div>
      </div>

      <Card>
        <ChatThread
          matchId={matchId}
          currentUserId={mockCurrentUser.id}
          initialMessages={messages}
        />
      </Card>
    </div>
  );
}
