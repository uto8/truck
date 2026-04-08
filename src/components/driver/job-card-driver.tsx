import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Banknote, Building2, Star } from "lucide-react";
import { VEHICLE_TYPES, CARGO_TYPES, WEEKDAYS } from "@/lib/constants";
import type { Job, JobSchedule, User } from "@/lib/types/database.types";

interface JobCardDriverProps {
  job: Job;
  shipper?: User;
}

export function JobCardDriver({ job, shipper }: JobCardDriverProps) {
  const schedule = job.schedule as JobSchedule;
  const days = schedule?.days
    ?.map((d) => WEEKDAYS[d as keyof typeof WEEKDAYS] || d)
    .join("・");

  return (
    <Link href={`/driver/jobs/${job.id}`}>
      <Card className="hover:shadow-[0_0_16px_rgba(0,0,0,0.1)] transition-shadow border border-gray-100 shadow-[0_0_6px_rgba(0,0,0,0.08)] overflow-hidden">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-base leading-tight">
              {job.title}
            </h3>
            <div className="shrink-0 ml-2 text-right">
              <span className="text-lg font-bold text-[#0081e8]">
                ¥{job.reward_per_trip.toLocaleString()}
              </span>
              <p className="text-[10px] text-gray-400">/ 回</p>
            </div>
          </div>

          {shipper && (
            <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
              <Building2 className="h-3.5 w-3.5 text-gray-400" />
              <span>{shipper.company_name || shipper.name}</span>
              {shipper.rating_count > 0 && (
                <span className="flex items-center gap-0.5 text-xs">
                  <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                  {shipper.rating_avg}
                </span>
              )}
            </div>
          )}

          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
              <span className="truncate">
                {job.origin_address} → {job.dest_address}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
              <span>
                {days && `毎週${days}`}{" "}
                {schedule?.time_slot &&
                  `${schedule.time_slot.start}〜${schedule.time_slot.end}`}
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">
              {VEHICLE_TYPES[job.vehicle_type as keyof typeof VEHICLE_TYPES]}車
            </Badge>
            <Badge variant="outline" className="text-xs">
              {CARGO_TYPES[job.cargo_type as keyof typeof CARGO_TYPES]}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {job.contract_months}ヶ月
            </Badge>
            {job.distance_km && (
              <Badge variant="outline" className="text-xs">
                {job.distance_km}km
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
