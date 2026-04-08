import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Banknote, Users } from "lucide-react";
import { JOB_STATUS, JOB_STATUS_COLOR, VEHICLE_TYPES, CARGO_TYPES, WEEKDAYS } from "@/lib/constants";
import type { Job, JobSchedule } from "@/lib/types/database.types";

interface JobCardProps {
  job: Job & { applicant_count?: number };
}

export function JobCard({ job }: JobCardProps) {
  const schedule = job.schedule as JobSchedule;
  const days = schedule?.days
    ?.map((d) => WEEKDAYS[d as keyof typeof WEEKDAYS] || d)
    .join("・");

  return (
    <Link href={`/jobs/${job.id}`}>
      <Card className="hover:shadow-[0_0_16px_rgba(0,0,0,0.1)] transition-shadow cursor-pointer border border-gray-100 shadow-[0_0_6px_rgba(0,0,0,0.08)]">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-base">{job.title}</h3>
                <Badge
                  variant="secondary"
                  className={JOB_STATUS_COLOR[job.status] || ""}
                >
                  {JOB_STATUS[job.status as keyof typeof JOB_STATUS]}
                </Badge>
              </div>

              <div className="space-y-1.5 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>
                    {job.origin_address} → {job.dest_address}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span>
                    {days && `毎週${days}`}{" "}
                    {schedule?.time_slot &&
                      `${schedule.time_slot.start}〜${schedule.time_slot.end}`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Banknote className="h-4 w-4 text-gray-400" />
                  <span>¥{job.reward_per_trip.toLocaleString()} / 回</span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3 text-xs text-gray-500">
                <span>
                  {VEHICLE_TYPES[job.vehicle_type as keyof typeof VEHICLE_TYPES]}車
                </span>
                <span>
                  {CARGO_TYPES[job.cargo_type as keyof typeof CARGO_TYPES]}
                </span>
                <span>{job.contract_months}ヶ月契約</span>
              </div>
            </div>

            {job.applicant_count !== undefined && job.applicant_count > 0 && (
              <div className="flex items-center gap-1 text-[#0081e8]">
                <Users className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {job.applicant_count}
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
