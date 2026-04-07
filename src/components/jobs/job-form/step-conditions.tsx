"use client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { VEHICLE_TYPES, CARGO_TYPES } from "@/lib/constants";

interface StepConditionsProps {
  data: {
    vehicleType: string;
    cargoType: string;
  };
  onChange: (data: Partial<StepConditionsProps["data"]>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepConditions({
  data,
  onChange,
  onNext,
  onBack,
}: StepConditionsProps) {
  const isValid = data.vehicleType && data.cargoType;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Step 2: 条件設定</h2>
      <div className="space-y-2">
        <Label>必要車種 *</Label>
        <Select
          value={data.vehicleType}
          onValueChange={(v) => { if (v) onChange({ vehicleType: v }); }}
        >
          <SelectTrigger>
            <SelectValue placeholder="車種を選択" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(VEHICLE_TYPES).map(([key, label]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>荷物種別 *</Label>
        <Select
          value={data.cargoType}
          onValueChange={(v) => { if (v) onChange({ cargoType: v }); }}
        >
          <SelectTrigger>
            <SelectValue placeholder="荷物種別を選択" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(CARGO_TYPES).map(([key, label]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          戻る
        </Button>
        <Button onClick={onNext} disabled={!isValid}>
          次へ
        </Button>
      </div>
    </div>
  );
}
