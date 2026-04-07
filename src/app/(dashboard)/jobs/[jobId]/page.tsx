import { createClient } from "@/lib/supabase/server";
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
import type { Job, JobSchedule, User, DriverProfile, MatchStatus } from "@/lib/types/database.types";

interface Props {
  params: Promise<{ jobId: string }>;
}

export default async function JobDetailPage({ params }: Props) {
  const { jobId } = await params;
  const supabase = await createClient();

  const { data: job, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", jobId)
    .single();

  if (error || !job) notFound();

  const typedJob = job as unknown as Job;

  // 応募者一覧取得
  const { data: matches } = await supabase
    .from("matches")
    .select("*, users!inner(*), driver_profiles:driver_profiles!left(*)")
    .eq("job_id", jobId)
    .order("applied_at", { ascending: false });

  const schedule = typedJob.schedule as JobSchedule;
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
            <h1 className="text-2xl font-bold">{typedJob.title}</h1>
            <Badge
              variant="secondary"
              className={JOB_STATUS_COLOR[typedJob.status] || ""}
            >
              {JOB_STATUS[typedJob.status as keyof typeof JOB_STATUS]}
            </Badge>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            作成日: {new Date(typedJob.created_at).toLocaleDateString("ja-JP")}
          </p>
        </div>
        <JobActions jobId={jobId} status={typedJob.status} />
      </div>

      {typedJob.description && (
        <p className="text-gray-600">{typedJob.description}</p>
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
                <p className="text-sm">{typedJob.origin_address}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">配送先</p>
                <p className="text-sm">{typedJob.dest_address}</p>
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
                  {VEHICLE_TYPES[typedJob.vehicle_type as keyof typeof VEHICLE_TYPES]}車 /{" "}
                  {CARGO_TYPES[typedJob.cargo_type as keyof typeof CARGO_TYPES]}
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
                  ¥{typedJob.reward_per_trip.toLocaleString()} / 回
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">契約期間</p>
              <p className="text-sm">{typedJob.contract_months}ヶ月</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            応募者 ({matches?.length || 0}件)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!matches || matches.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              まだ応募はありません
            </p>
          ) : (
            <div className="space-y-3">
              {matches.map((match: Record<string, unknown>) => {
                const driver = match.users as unknown as User;
                const profiles = match.driver_profiles;
                const profile = Array.isArray(profiles) ? profiles[0] : profiles;
                return (
                  <ApplicantCard
                    key={match.id as string}
                    matchId={match.id as string}
                    jobId={jobId}
                    driver={driver}
                    profile={profile as DriverProfile | null}
                    status={match.status as MatchStatus}
                    appliedAt={match.applied_at as string}
                  />
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
