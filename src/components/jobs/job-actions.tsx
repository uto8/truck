"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { publishJob, closeJob, deleteJob } from "@/actions/jobs";
import { toast } from "sonner";
import { Globe, XCircle, Trash2 } from "lucide-react";

interface JobActionsProps {
  jobId: string;
  status: string;
}

export function JobActions({ jobId, status }: JobActionsProps) {
  const [pending, startTransition] = useTransition();

  const handlePublish = () => {
    startTransition(async () => {
      const result = await publishJob(jobId);
      if (result?.error) toast.error(result.error);
      else toast.success("案件を公開しました");
    });
  };

  const handleClose = () => {
    startTransition(async () => {
      const result = await closeJob(jobId);
      if (result?.error) toast.error(result.error);
      else toast.success("案件を終了しました");
    });
  };

  const handleDelete = () => {
    if (!confirm("この案件を削除しますか？")) return;
    startTransition(async () => {
      const result = await deleteJob(jobId);
      if (result?.error) toast.error(result.error);
    });
  };

  return (
    <div className="flex gap-2">
      {status === "draft" && (
        <>
          <Button
            size="sm"
            onClick={handlePublish}
            disabled={pending}
          >
            <Globe className="h-4 w-4 mr-1" />
            公開する
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={handleDelete}
            disabled={pending}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            削除
          </Button>
        </>
      )}
      {(status === "open" || status === "matched") && (
        <Button
          size="sm"
          variant="outline"
          onClick={handleClose}
          disabled={pending}
        >
          <XCircle className="h-4 w-4 mr-1" />
          終了する
        </Button>
      )}
    </div>
  );
}
