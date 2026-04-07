"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WEEKDAYS } from "@/lib/constants";

interface StepScheduleProps {
  data: {
    frequency: string;
    days: string[];
    timeSlotStart: string;
    timeSlotEnd: string;
    startDate: string;
  };
  onChange: (data: Partial<StepScheduleProps["data"]>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepSchedule({
  data,
  onChange,
  onNext,
  onBack,
}: StepScheduleProps) {
  const toggleDay = (day: string) => {
    const newDays = data.days.includes(day)
      ? data.days.filter((d) => d !== day)
      : [...data.days, day];
    onChange({ days: newDays });
  };

  const isValid =
    data.frequency &&
    data.days.length > 0 &&
    data.timeSlotStart &&
    data.timeSlotEnd &&
    data.startDate;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Step 3: スケジュール設定</h2>
      <div className="space-y-2">
        <Label>頻度 *</Label>
        <Select
          value={data.frequency}
          onValueChange={(v) => { if (v) onChange({ frequency: v }); }}
        >
          <SelectTrigger>
            <SelectValue placeholder="頻度を選択" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="weekly">毎週</SelectItem>
            <SelectItem value="biweekly">隔週</SelectItem>
            <SelectItem value="monthly">月1回</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>配送曜日 *</Label>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(WEEKDAYS).map(([key, label]) => (
            <Button
              key={key}
              type="button"
              variant={data.days.includes(key) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleDay(key)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="timeStart">開始時間 *</Label>
          <Input
            id="timeStart"
            type="time"
            value={data.timeSlotStart}
            onChange={(e) => onChange({ timeSlotStart: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="timeEnd">終了時間 *</Label>
          <Input
            id="timeEnd"
            type="time"
            value={data.timeSlotEnd}
            onChange={(e) => onChange({ timeSlotEnd: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="startDate">開始日 *</Label>
        <Input
          id="startDate"
          type="date"
          value={data.startDate}
          onChange={(e) => onChange({ startDate: e.target.value })}
        />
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
