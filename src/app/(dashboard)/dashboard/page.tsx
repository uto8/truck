import { createClient } from "@/lib/supabase/server";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { RecentDeliveries } from "@/components/dashboard/recent-deliveries";
import { ActionAlerts } from "@/components/dashboard/action-alerts";
import { Package, Truck, CheckCircle, CreditCard } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // KPIデータ取得
  const [jobsResult, matchesResult, deliveriesResult, paymentsResult] =
    await Promise.all([
      supabase
        .from("jobs")
        .select("id", { count: "exact", head: true })
        .eq("shipper_id", user!.id)
        .in("status", ["open", "matched"]),
      supabase
        .from("matches")
        .select("id, job_id, jobs!inner(shipper_id)", { count: "exact", head: true })
        .eq("jobs.shipper_id", user!.id)
        .in("status", ["approved", "active"]),
      supabase
        .from("deliveries")
        .select("id, matches!inner(job_id, jobs!inner(shipper_id))", {
          count: "exact",
          head: true,
        })
        .eq("matches.jobs.shipper_id", user!.id)
        .eq("status", "completed"),
      supabase
        .from("payments")
        .select("id, matches!inner(job_id, jobs!inner(shipper_id))", {
          count: "exact",
          head: true,
        })
        .eq("matches.jobs.shipper_id", user!.id)
        .eq("status", "pending"),
    ]);

  // 最近の配送取得
  const { data: recentDeliveries } = await supabase
    .from("deliveries")
    .select(
      "id, scheduled_date, status, matches!inner(driver_id, job_id, jobs!inner(title, shipper_id), users!inner(name))"
    )
    .eq("matches.jobs.shipper_id", user!.id)
    .order("scheduled_date", { ascending: false })
    .limit(5);

  // 新規応募アラート
  const { data: newApplicants } = await supabase
    .from("matches")
    .select("id, job_id, jobs!inner(title, shipper_id)")
    .eq("jobs.shipper_id", user!.id)
    .eq("status", "applied")
    .limit(5);

  const deliveryList = (recentDeliveries || []).map((d: Record<string, unknown>) => {
    const match = d.matches as Record<string, unknown> | undefined;
    const job = match?.jobs as Record<string, unknown> | undefined;
    const driver = match?.users as Record<string, unknown> | undefined;
    return {
      id: d.id as string,
      jobTitle: (job?.title as string) || "案件",
      driverName: (driver?.name as string) || "ドライバー",
      scheduledDate: d.scheduled_date as string,
      status: d.status as string,
    };
  });

  const alerts = (newApplicants || []).map((m: Record<string, unknown>) => {
    const job = m.jobs as Record<string, unknown> | undefined;
    return {
      id: m.id as string,
      type: "new_applicant" as const,
      message: `「${(job?.title as string) || "案件"}」に新しい応募があります`,
      href: `/jobs/${m.job_id}`,
    };
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">ダッシュボード</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="稼働中の案件"
          value={jobsResult.count ?? 0}
          icon={Package}
        />
        <KpiCard
          title="契約中ドライバー"
          value={matchesResult.count ?? 0}
          icon={Truck}
        />
        <KpiCard
          title="完了配送数"
          value={deliveriesResult.count ?? 0}
          icon={CheckCircle}
        />
        <KpiCard
          title="未払い請求"
          value={paymentsResult.count ?? 0}
          icon={CreditCard}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentDeliveries deliveries={deliveryList} />
        <ActionAlerts alerts={alerts} />
      </div>
    </div>
  );
}
