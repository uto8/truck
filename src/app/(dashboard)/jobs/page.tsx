import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JobCard } from "@/components/jobs/job-card";
import { Plus } from "lucide-react";
import { JOB_STATUS } from "@/lib/constants";
import type { Job } from "@/lib/types/database.types";

interface Props {
  searchParams: Promise<{ status?: string }>;
}

export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const statusFilter = params.status;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let query = supabase
    .from("jobs")
    .select("*, matches(id)")
    .eq("shipper_id", user!.id)
    .order("created_at", { ascending: false });

  if (statusFilter && statusFilter in JOB_STATUS) {
    query = query.eq("status", statusFilter);
  }

  const { data: jobs } = await query;

  const jobsWithCount = (jobs || []).map((job: Record<string, unknown>) => ({
    ...(job as unknown as Job),
    applicant_count: Array.isArray(job.matches) ? job.matches.length : 0,
  }));

  const statuses = Object.entries(JOB_STATUS);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">案件管理</h1>
        <Link href="/jobs/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            新規案件作成
          </Button>
        </Link>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Link href="/jobs">
          <Badge
            variant={!statusFilter ? "default" : "outline"}
            className="cursor-pointer px-3 py-1"
          >
            すべて
          </Badge>
        </Link>
        {statuses.map(([key, label]) => (
          <Link key={key} href={`/jobs?status=${key}`}>
            <Badge
              variant={statusFilter === key ? "default" : "outline"}
              className="cursor-pointer px-3 py-1"
            >
              {label}
            </Badge>
          </Link>
        ))}
      </div>

      {jobsWithCount.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
          <p className="text-gray-500 mb-4">案件がまだありません</p>
          <Link href="/jobs/new">
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              最初の案件を作成
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {jobsWithCount.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
