"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Banknote,
  Truck,
  Building2,
  Star,
  Clock,
  Shield,
  CheckCircle,
} from "lucide-react";
import {
  VEHICLE_TYPES,
  CARGO_TYPES,
  WEEKDAYS,
} from "@/lib/constants";
import {
  mockOpenJobs,
  mockShippers,
  mockDriverMatches,
} from "@/lib/mock-data";
import type { JobSchedule } from "@/lib/types/database.types";
import { toast } from "sonner";
import Link from "next/link";

export default function DriverJobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.jobId as string;
  const [applied, setApplied] = useState(
    mockDriverMatches.some((m) => m.job_id === jobId)
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  const job = mockOpenJobs.find((j) => j.id === jobId);
  if (!job) return notFound();

  const shipper = mockShippers.find((s) => s.id === job.shipper_id);
  const schedule = job.schedule as JobSchedule;
  const days = schedule?.days
    ?.map((d) => WEEKDAYS[d as keyof typeof WEEKDAYS] || d)
    .join("・");

  const frequencyLabels: Record<string, string> = {
    weekly: "毎週",
    biweekly: "隔週",
    monthly: "月1回",
  };

  const handleApply = () => {
    setApplied(true);
    setDialogOpen(false);
    toast.success("応募が完了しました！荷主の承認をお待ちください。");
  };

  // 月収シミュレーション
  const tripsPerMonth =
    schedule?.frequency === "weekly"
      ? schedule.days.length * 4
      : schedule?.frequency === "biweekly"
        ? schedule.days.length * 2
        : schedule.days.length;
  const monthlyEstimate = job.reward_per_trip * tripsPerMonth;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <div className="sticky top-0 z-40 flex items-center gap-3 border-b bg-white px-4 py-3">
        <Link
          href="/driver"
          className="rounded-lg p-1 hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="font-semibold truncate">案件詳細</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* 報酬ヘッダー */}
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-bold mb-1">{job.title}</h2>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-2xl font-bold text-[#0081e8]">
                ¥{job.reward_per_trip.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">/ 回</span>
              <span className="ml-auto text-sm text-gray-500">
                月収目安:{" "}
                <span className="font-semibold text-[#0081e8]">
                  ¥{monthlyEstimate.toLocaleString()}
                </span>
              </span>
            </div>

            {applied ? (
              <div className="flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 p-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-green-700">
                  応募済み — 荷主の承認待ちです
                </span>
              </div>
            ) : (
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger
                  render={
                    <Button className="w-full text-base h-12">
                      この案件に応募する
                    </Button>
                  }
                />
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>応募確認</DialogTitle>
                    <DialogDescription>
                      「{job.title}」に応募します。よろしいですか？
                    </DialogDescription>
                  </DialogHeader>
                  <div className="rounded-lg bg-gray-50 p-3 text-sm space-y-1">
                    <p>
                      報酬: ¥{job.reward_per_trip.toLocaleString()} / 回
                    </p>
                    <p>
                      スケジュール: {frequencyLabels[schedule?.frequency]}{" "}
                      {days}
                    </p>
                    <p>契約期間: {job.contract_months}ヶ月</p>
                  </div>
                  <DialogFooter>
                    <DialogClose
                      render={
                        <Button variant="outline">キャンセル</Button>
                      }
                    />
                    <Button onClick={handleApply}>応募する</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}
          </CardContent>
        </Card>

        {/* 荷主情報 */}
        {shipper && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500">荷主情報</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="text-xs">
                  {shipper.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">
                  {shipper.company_name || shipper.name}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {shipper.rating_count > 0 && (
                    <span className="flex items-center gap-0.5">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      {shipper.rating_avg} ({shipper.rating_count}件)
                    </span>
                  )}
                  {shipper.is_verified && (
                    <span className="flex items-center gap-0.5 text-green-600">
                      <Shield className="h-3 w-3" />
                      認証済み
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* ルート */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">
              配送ルート
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div className="h-3 w-3 rounded-full bg-[#0081e8]" />
                <div className="h-8 w-0.5 bg-gray-300" />
                <div className="h-3 w-3 rounded-full bg-red-500" />
              </div>
              <div className="space-y-4 flex-1">
                <div>
                  <p className="text-xs text-gray-500">集荷先</p>
                  <p className="text-sm">{job.origin_address}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">配送先</p>
                  <p className="text-sm">{job.dest_address}</p>
                </div>
              </div>
            </div>
            {job.distance_km && (
              <p className="text-sm text-gray-500">
                配送距離: 約{job.distance_km}km
              </p>
            )}
          </CardContent>
        </Card>

        {/* 条件 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">
              配送条件
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">必要車種</p>
                  <p className="text-sm font-medium">
                    {VEHICLE_TYPES[job.vehicle_type as keyof typeof VEHICLE_TYPES]}車
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Banknote className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">荷物種別</p>
                  <p className="text-sm font-medium">
                    {CARGO_TYPES[job.cargo_type as keyof typeof CARGO_TYPES]}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">スケジュール</p>
                  <p className="text-sm font-medium">
                    {frequencyLabels[schedule?.frequency]} {days}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">時間帯</p>
                  <p className="text-sm font-medium">
                    {schedule?.time_slot?.start}〜{schedule?.time_slot?.end}
                  </p>
                </div>
              </div>
            </div>
            <Separator className="my-3" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">契約期間</span>
              <span className="font-medium">{job.contract_months}ヶ月</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-gray-500">開始日</span>
              <span className="font-medium">{schedule?.start_date}</span>
            </div>
          </CardContent>
        </Card>

        {/* 案件詳細説明 */}
        {job.description && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500">
                案件詳細
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {job.description}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
