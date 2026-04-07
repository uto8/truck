import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ApplicantCard } from "@/components/jobs/applicant-card";
import { JobActions } from "@/components/jobs/job-actions";
import { MapPin, Calendar, Banknote, Truck } from "lucide-react";
import {
  JOB_STATUS,
  JOB_STATUS_COLOR,
  VEHICLE_TYPES,
  CARGO_TYPES,
  WEEKDAYS,
} from "@/lib/constants";
import { mockJobs, mockMatches } from "@/lib/mock-data";
import type { JobSchedule, MatchStatus } from "@/lib/types/database.types";

interface Props {
  params: Promise<{ jobId: string }>;
}

export default async function JobDetailPage({ params }: Props) {
  const { jobId } = await params;
  const job = mockJobs.find((j) => j.id === jobId);

  if (!job) notFound();

  const matches = mockMatches.filter((m) => m.job_id === jobId);
  const schedule = job.schedule as JobSchedule;
  const days = schedule?.days
    ?.map((d) => WEEKDAYS[d as keyof typeof WEEKDAYS] || d)
    .join("・");

  const frequencyLabels: Record<string, string> = {
    weekly: "毎週",
    biweekly: "隔週",
    monthly: "月1回",
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <Badge
              variant="secondary"
              className={JOB_STATUS_COLOR[job.status] || ""}
            >
              {JOB_STATUS[job.status as keyof typeof JOB_STATUS]}
            </Badge>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            作成日: {new Date(job.created_at).toLocaleDateString("ja-JP")}
          </p>
        </div>
        <JobActions jobId={jobId} status={job.status} />
      </div>

      {job.description && (
        <p className="text-gray-600">{job.description}</p>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">案件詳細</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">集荷先</p>
                <p className="text-sm">{job.origin_address}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">配送先</p>
                <p className="text-sm">{job.dest_address}</p>
              </div>
            </div>
          </div>
          <Separator />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <Truck className="h-5 w-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">車種・荷物</p>
                <p className="text-sm">
                  {VEHICLE_TYPES[job.vehicle_type as keyof typeof VEHICLE_TYPES]}
                  車 /{" "}
                  {CARGO_TYPES[job.cargo_type as keyof typeof CARGO_TYPES]}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">スケジュール</p>
                <p className="text-sm">
                  {frequencyLabels[schedule?.frequency]} {days}
                </p>
                <p className="text-sm">
                  {schedule?.time_slot?.start}〜{schedule?.time_slot?.end}
                </p>
              </div>
            </div>
          </div>
          <Separator />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <Banknote className="h-5 w-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">報酬</p>
                <p className="text-sm font-medium">
                  ¥{job.reward_per_trip.toLocaleString()} / 回
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">契約期間</p>
              <p className="text-sm">{job.contract_months}ヶ月</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            応募者 ({matches.length}件)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {matches.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              まだ応募はありません
            </p>
          ) : (
            <div className="space-y-3">
              {matches.map((match) => (
                <ApplicantCard
                  key={match.id}
                  matchId={match.id}
                  jobId={jobId}
                  driver={match.driver}
                  profile={match.driver_profile}
                  status={match.status as MatchStatus}
                  appliedAt={match.applied_at}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
