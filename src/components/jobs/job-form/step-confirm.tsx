"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { VEHICLE_TYPES, CARGO_TYPES, WEEKDAYS } from "@/lib/constants";

interface StepConfirmProps {
  data: {
    title: string;
    description: string;
    originAddress: string;
    destAddress: string;
    vehicleType: string;
    cargoType: string;
    frequency: string;
    days: string[];
    timeSlotStart: string;
    timeSlotEnd: string;
    startDate: string;
    rewardPerTrip: number;
    contractMonths: number;
  };
  onSubmit: () => void;
  onBack: () => void;
  pending: boolean;
}

const frequencyLabels: Record<string, string> = {
  weekly: "毎週",
  biweekly: "隔週",
  monthly: "月1回",
};

export function StepConfirm({ data, onSubmit, onBack, pending }: StepConfirmProps) {
  const days = data.days
    .map((d) => WEEKDAYS[d as keyof typeof WEEKDAYS] || d)
    .join("・");

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Step 5: 内容確認</h2>
      <div className="rounded-lg border p-4 space-y-3">
        <div>
          <p className="text-xs text-gray-500">案件タイトル</p>
          <p className="font-medium">{data.title}</p>
        </div>
        {data.description && (
          <div>
            <p className="text-xs text-gray-500">詳細</p>
            <p className="text-sm">{data.description}</p>
          </div>
        )}
        <Separator />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-gray-500">集荷先</p>
            <p className="text-sm">{data.originAddress}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">配送先</p>
            <p className="text-sm">{data.destAddress}</p>
          </div>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-gray-500">車種</p>
            <p className="text-sm">
              {VEHICLE_TYPES[data.vehicleType as keyof typeof VEHICLE_TYPES]}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">荷物種別</p>
            <p className="text-sm">
              {CARGO_TYPES[data.cargoType as keyof typeof CARGO_TYPES]}
            </p>
          </div>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-gray-500">スケジュール</p>
            <p className="text-sm">
              {frequencyLabels[data.frequency]} {days}
            </p>
            <p className="text-sm">
              {data.timeSlotStart}〜{data.timeSlotEnd}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">開始日</p>
            <p className="text-sm">{data.startDate}</p>
          </div>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-gray-500">1回あたり報酬</p>
            <p className="text-sm font-medium">
              ¥{data.rewardPerTrip.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">契約期間</p>
            <p className="text-sm">{data.contractMonths}ヶ月</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          戻る
        </Button>
        <Button onClick={onSubmit} disabled={pending}>
          {pending ? "作成中..." : "案件を作成"}
        </Button>
      </div>
    </div>
  );
}
