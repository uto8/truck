"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, CheckCircle2 } from "lucide-react";
import {
  ReviewDialog,
  type ReviewTarget,
} from "@/components/dashboard/review-dialog";

interface PendingReviewsProps {
  items: ReviewTarget[];
}

export function PendingReviews({ items }: PendingReviewsProps) {
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(new Set());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [target, setTarget] = useState<ReviewTarget | null>(null);

  const pending = items.filter((i) => !reviewedIds.has(i.delivery_id));

  const openReview = (item: ReviewTarget) => {
    setTarget(item);
    setDialogOpen(true);
  };

  const handleSubmitted = (deliveryId: string) => {
    setReviewedIds((prev) => {
      const next = new Set(prev);
      next.add(deliveryId);
      return next;
    });
  };

  return (
    <>
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-amber-100 p-1.5">
                <ClipboardCheck className="h-4 w-4 text-amber-600" />
              </div>
              <CardTitle className="text-base">評価待ちの配送</CardTitle>
            </div>
            {pending.length > 0 && (
              <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100">
                {pending.length}件
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {pending.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <CheckCircle2 className="h-8 w-8 text-emerald-500 mb-2" />
              <p className="text-sm text-gray-700 font-medium">
                すべての配送を評価済みです
              </p>
              <p className="text-xs text-gray-400 mt-1">
                ご協力ありがとうございます
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {pending.map((item) => (
                <div
                  key={item.delivery_id}
                  className="flex items-center gap-3 rounded-lg border p-3 hover:bg-gray-50 transition-colors"
                >
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback className="text-xs">
                      {item.driver_name.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {item.driver_name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {item.job_title}
                    </p>
                    <p className="text-xs text-gray-400">
                      {item.scheduled_date} 配送完了
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => openReview(item)}
                    className="shrink-0"
                  >
                    評価する
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <ReviewDialog
        target={target}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmitted={handleSubmitted}
      />
    </>
  );
}
