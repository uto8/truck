"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin,
  Calendar,
  Banknote,
  Building2,
  Clock,
} from "lucide-react";
import { MATCH_STATUS, VEHICLE_TYPES, WEEKDAYS } from "@/lib/constants";
import { mockDriverMatches } from "@/lib/mock-data";
import type { JobSchedule } from "@/lib/types/database.types";
import Link from "next/link";

const matchStatusColor: Record<string, string> = {
  applied: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  active: "bg-blue-100 text-blue-700",
  ended: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function MyJobsPage() {
  const pending = mockDriverMatches.filter(
    (m) => m.status === "applied"
  );
  const active = mockDriverMatches.filter(
    (m) => m.status === "approved" || m.status === "active"
  );

  return (
    <div>
      <div className="sticky top-0 z-40 bg-white border-b px-4 py-3">
        <h1 className="text-xl font-bold">マイ案件</h1>
      </div>

      <div className="p-4">
        <Tabs defaultValue="active">
          <TabsList className="w-full">
            <TabsTrigger value="active" className="flex-1">
              稼働中・承認済み ({active.length})
            </TabsTrigger>
            <TabsTrigger value="pending" className="flex-1">
              応募中 ({pending.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-3 mt-4">
            {active.length === 0 ? (
              <EmptyState message="稼働中の案件はありません" />
            ) : (
              active.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))
            )}
          </TabsContent>

          <TabsContent value="pending" className="space-y-3 mt-4">
            {pending.length === 0 ? (
              <EmptyState message="応募中の案件はありません" />
            ) : (
              pending.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function MatchCard({
  match,
}: {
  match: (typeof mockDriverMatches)[0];
}) {
  const job = match.job;
  const schedule = job.schedule as JobSchedule;
  const days = schedule?.days
    ?.map((d) => WEEKDAYS[d as keyof typeof WEEKDAYS] || d)
    .join("・");

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-sm leading-tight">
            {job.title}
          </h3>
          <Badge
            variant="secondary"
            className={matchStatusColor[match.status] || ""}
          >
            {MATCH_STATUS[match.status as keyof typeof MATCH_STATUS]}
          </Badge>
        </div>

        <div className="flex items-center gap-2 mb-2 text-xs text-gray-500">
          <Building2 className="h-3.5 w-3.5" />
          <span>
            {match.shipper.company_name || match.shipper.name}
          </span>
        </div>

        <div className="space-y-1 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gray-400" />
            <span className="text-xs truncate">
              {job.origin_address} → {job.dest_address}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-gray-400" />
            <span className="text-xs">
              毎週{days}{" "}
              {schedule?.time_slot &&
                `${schedule.time_slot.start}〜${schedule.time_slot.end}`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Banknote className="h-3.5 w-3.5 text-gray-400" />
            <span className="text-xs font-medium">
              ¥{job.reward_per_trip.toLocaleString()} / 回
            </span>
          </div>
        </div>

        <div className="mt-2 text-xs text-gray-400">
          <Clock className="inline h-3 w-3 mr-1" />
          {new Date(match.applied_at).toLocaleDateString("ja-JP")} に応募
          {match.approved_at &&
            ` → ${new Date(match.approved_at).toLocaleDateString("ja-JP")} に承認`}
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
      <p className="text-gray-500 text-sm">{message}</p>
      <Link
        href="/driver"
        className="text-[#0081e8] text-sm mt-2 hover:underline"
      >
        案件を探す →
      </Link>
    </div>
  );
}
