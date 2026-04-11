"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/ui/star-rating";
import { toast } from "sonner";
import type { RatingAxisKey } from "@/lib/driver-ratings";

export interface ReviewTarget {
  delivery_id: string;
  driver_id: string;
  driver_name: string;
  job_title: string;
  scheduled_date: string;
}

interface ReviewDialogProps {
  target: ReviewTarget | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmitted: (deliveryId: string) => void;
}

interface AxisConfig {
  key: RatingAxisKey;
  label: string;
  hint: string;
}

const AXES: AxisConfig[] = [
  { key: "punctuality", label: "時間遵守", hint: "集荷・配達の時間は正確でしたか？" },
  { key: "handling", label: "荷扱い", hint: "荷物の取り扱いは丁寧でしたか？" },
  { key: "manner", label: "マナー", hint: "接客・身だしなみは適切でしたか？" },
  { key: "communication", label: "コミュニケーション", hint: "連絡・報告はスムーズでしたか？" },
  { key: "safety", label: "安全運転", hint: "無事故・安全な運転でしたか？" },
];

const initialRatings = (): Record<RatingAxisKey, number> => ({
  punctuality: 0,
  handling: 0,
  manner: 0,
  communication: 0,
  safety: 0,
});

export function ReviewDialog({
  target,
  open,
  onOpenChange,
  onSubmitted,
}: ReviewDialogProps) {
  const [ratings, setRatings] = useState<Record<RatingAxisKey, number>>(
    initialRatings()
  );
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const allRated = AXES.every((a) => ratings[a.key] > 0);
  const overall =
    Object.values(ratings).reduce((sum, v) => sum + v, 0) / AXES.length;

  const handleChange = (key: RatingAxisKey, value: number) => {
    setRatings((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setRatings(initialRatings());
    setComment("");
    setSubmitting(false);
  };

  const handleSubmit = () => {
    if (!target || !allRated) return;
    setSubmitting(true);
    // フロントのみ: 送信完了をモックで遅延表示
    setTimeout(() => {
      toast.success("評価を送信しました", {
        description: `${target.driver_name}さんへの評価 (平均 ${overall.toFixed(1)}) を送信しました`,
      });
      onSubmitted(target.delivery_id);
      onOpenChange(false);
      reset();
    }, 400);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>ドライバーを評価</DialogTitle>
          <DialogDescription>
            配送完了後のドライバー評価は、他の荷主の選定と報酬算定に反映されます
          </DialogDescription>
        </DialogHeader>

        {target && (
          <>
            {/* 対象者情報 */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback>{target.driver_name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">
                  {target.driver_name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {target.job_title}
                </p>
                <p className="text-xs text-gray-400">{target.scheduled_date}</p>
              </div>
            </div>

            {/* 5軸評価 */}
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {AXES.map((axis) => (
                <div
                  key={axis.key}
                  className="rounded-lg border p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{axis.label}</p>
                    <span className="text-xs font-semibold text-[#0081e8] tabular-nums">
                      {ratings[axis.key] > 0
                        ? `${ratings[axis.key]}.0`
                        : "-"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{axis.hint}</p>
                  <StarRating
                    value={ratings[axis.key]}
                    onChange={(v) => handleChange(axis.key, v)}
                    size={24}
                  />
                </div>
              ))}

              {/* コメント */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium">
                  コメント（任意）
                </label>
                <Textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="良かった点・改善してほしい点をお書きください"
                  rows={3}
                  maxLength={300}
                />
                <p className="text-xs text-gray-400 text-right">
                  {comment.length}/300
                </p>
              </div>
            </div>

            {/* 総合 */}
            {allRated && (
              <div className="flex items-center justify-between rounded-lg bg-[#f0f7ff] p-3">
                <span className="text-sm text-gray-700">総合スコア</span>
                <span className="text-lg font-bold text-[#0081e8]">
                  {overall.toFixed(1)} <span className="text-xs">/ 5.0</span>
                </span>
              </div>
            )}
          </>
        )}

        <DialogFooter>
          <DialogClose
            render={<Button variant="outline">キャンセル</Button>}
          />
          <Button
            onClick={handleSubmit}
            disabled={!allRated || submitting}
          >
            {submitting ? "送信中..." : "評価を送信"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
