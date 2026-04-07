"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Truck, Shield } from "lucide-react";
import { approveApplicant, rejectApplicant } from "@/actions/matches";
import { VEHICLE_TYPES, LICENSE_TYPES, MATCH_STATUS } from "@/lib/constants";
import { toast } from "sonner";
import type { User, DriverProfile, MatchStatus } from "@/lib/types/database.types";

interface ApplicantCardProps {
  matchId: string;
  jobId: string;
  driver: User;
  profile?: DriverProfile | null;
  status: MatchStatus;
  appliedAt: string;
}

const matchStatusColor: Record<string, string> = {
  applied: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  active: "bg-blue-100 text-blue-700",
  ended: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-700",
};

export function ApplicantCard({
  matchId,
  jobId,
  driver,
  profile,
  status,
  appliedAt,
}: ApplicantCardProps) {
  const [pending, startTransition] = useTransition();

  const handleApprove = () => {
    startTransition(async () => {
      const result = await approveApplicant(matchId, jobId);
      if (result.error) toast.error(result.error);
      else toast.success("応募を承認しました");
    });
  };

  const handleReject = () => {
    startTransition(async () => {
      const result = await rejectApplicant(matchId, jobId);
      if (result.error) toast.error(result.error);
      else toast.success("応募を却下しました");
    });
  };

  return (
    <div className="flex items-center gap-4 rounded-lg border p-4">
      <Avatar className="h-12 w-12">
        <AvatarFallback>{driver.name.slice(0, 2)}</AvatarFallback>
      </Avatar>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="font-medium">{driver.name}</p>
          <Badge
            variant="secondary"
            className={matchStatusColor[status] || ""}
          >
            {MATCH_STATUS[status]}
          </Badge>
          {driver.is_verified && (
            <Shield className="h-4 w-4 text-green-600" />
          )}
        </div>

        <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
          {driver.rating_count > 0 && (
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
              {driver.rating_avg} ({driver.rating_count}件)
            </span>
          )}
          {profile && (
            <>
              <span className="flex items-center gap-1">
                <Truck className="h-3.5 w-3.5" />
                {VEHICLE_TYPES[profile.vehicle_type as keyof typeof VEHICLE_TYPES]}車
              </span>
              <span>
                {LICENSE_TYPES[profile.license_type as keyof typeof LICENSE_TYPES]}免許
              </span>
              {profile.has_refrigeration && (
                <Badge variant="outline" className="text-xs">
                  冷蔵冷凍対応
                </Badge>
              )}
            </>
          )}
        </div>

        <p className="mt-1 text-xs text-gray-400">
          {new Date(appliedAt).toLocaleDateString("ja-JP")} に応募
        </p>
      </div>

      {status === "applied" && (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleReject}
            disabled={pending}
          >
            却下
          </Button>
          <Button size="sm" onClick={handleApprove} disabled={pending}>
            承認
          </Button>
        </div>
      )}
    </div>
  );
}
