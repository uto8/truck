"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface StepRouteProps {
  data: {
    title: string;
    description: string;
    originAddress: string;
    destAddress: string;
  };
  onChange: (data: Partial<StepRouteProps["data"]>) => void;
  onNext: () => void;
}

export function StepRoute({ data, onChange, onNext }: StepRouteProps) {
  const isValid = data.title && data.originAddress && data.destAddress;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Step 1: ルート設定</h2>
      <div className="space-y-2">
        <Label htmlFor="title">案件タイトル *</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="例: 東京→横浜 冷蔵品定期配送"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">案件詳細</Label>
        <Textarea
          id="description"
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="配送物の詳細や注意事項など"
          rows={3}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="origin">集荷先住所 *</Label>
        <Input
          id="origin"
          value={data.originAddress}
          onChange={(e) => onChange({ originAddress: e.target.value })}
          placeholder="例: 東京都中央区日本橋1-1-1"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="dest">配送先住所 *</Label>
        <Input
          id="dest"
          value={data.destAddress}
          onChange={(e) => onChange({ destAddress: e.target.value })}
          placeholder="例: 神奈川県横浜市中区港町1-1"
        />
      </div>
      <div className="flex justify-end">
        <Button onClick={onNext} disabled={!isValid}>
          次へ
        </Button>
      </div>
    </div>
  );
}
