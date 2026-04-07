import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JobCard } from "@/components/jobs/job-card";
import { Plus } from "lucide-react";
import { JOB_STATUS } from "@/lib/constants";
import { mockJobs, mockMatches } from "@/lib/mock-data";

interface Props {
  searchParams: Promise<{ status?: string }>;
}

export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const statusFilter = params.status;

  let jobs = [...mockJobs];
  if (statusFilter && statusFilter in JOB_STATUS) {
    jobs = jobs.filter((j) => j.status === statusFilter);
  }

  const jobsWithCount = jobs.map((job) => ({
    ...job,
    applicant_count: mockMatches.filter((m) => m.job_id === job.id).length,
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
