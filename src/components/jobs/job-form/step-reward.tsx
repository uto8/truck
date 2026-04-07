"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface StepRewardProps {
  data: {
    rewardPerTrip: number;
    contractMonths: number;
  };
  onChange: (data: Partial<StepRewardProps["data"]>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepReward({
  data,
  onChange,
  onNext,
  onBack,
}: StepRewardProps) {
  const isValid = data.rewardPerTrip > 0 && data.contractMonths > 0;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Step 4: 報酬設定</h2>
      <div className="space-y-2">
        <Label htmlFor="reward">1回あたり報酬（税込・円）*</Label>
        <Input
          id="reward"
          type="number"
          value={data.rewardPerTrip || ""}
          onChange={(e) =>
            onChange({ rewardPerTrip: parseInt(e.target.value) || 0 })
          }
          placeholder="例: 15000"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="months">契約期間（月）*</Label>
        <Input
          id="months"
          type="number"
          min={1}
          max={24}
          value={data.contractMonths || ""}
          onChange={(e) =>
            onChange({ contractMonths: parseInt(e.target.value) || 3 })
          }
        />
      </div>
      {data.rewardPerTrip > 0 && (
        <div className="rounded-lg bg-blue-50 p-4 text-sm">
          <p className="font-medium text-blue-700">報酬シミュレーション</p>
          <p className="text-blue-600 mt-1">
            月4回配送の場合: ¥{(data.rewardPerTrip * 4).toLocaleString()} / 月
          </p>
          <p className="text-blue-600">
            契約期間合計: ¥
            {(
              data.rewardPerTrip *
              4 *
              data.contractMonths
            ).toLocaleString()}{" "}
            （概算）
          </p>
        </div>
      )}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          戻る
        </Button>
        <Button onClick={onNext} disabled={!isValid}>
          確認へ
        </Button>
      </div>
    </div>
  );
}
