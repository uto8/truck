import { KpiCard } from "@/components/dashboard/kpi-card";
import { RecentDeliveries } from "@/components/dashboard/recent-deliveries";
import { ActionAlerts } from "@/components/dashboard/action-alerts";
import { Package, Truck, CheckCircle, CreditCard } from "lucide-react";
import {
  mockJobs,
  mockMatches,
  mockDeliveries,
  mockPayments,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const activeJobs = mockJobs.filter(
    (j) => j.status === "open" || j.status === "matched"
  ).length;

  const activeDrivers = mockMatches.filter(
    (m) => m.status === "approved" || m.status === "active"
  ).length;

  const completedDeliveries = mockDeliveries.filter(
    (d) => d.status === "completed"
  ).length;

  const pendingPayments = mockPayments.filter(
    (p) => p.status === "pending"
  ).length;

  const recentList = mockDeliveries
    .sort(
      (a, b) =>
        new Date(b.scheduled_date).getTime() -
        new Date(a.scheduled_date).getTime()
    )
    .slice(0, 5)
    .map((d) => ({
      id: d.id,
      jobTitle: d.job_title,
      driverName: d.driver_name,
      scheduledDate: d.scheduled_date,
      status: d.status,
    }));

  const newApplicants = mockMatches.filter((m) => m.status === "applied");
  const alerts = newApplicants.map((m) => ({
    id: m.id,
    type: "new_applicant" as const,
    message: `「${m.job_title}」に${m.driver.name}さんから応募があります`,
    href: `/jobs/${m.job_id}`,
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">ダッシュボード</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="稼働中の案件" value={activeJobs} icon={Package} />
        <KpiCard
          title="契約中ドライバー"
          value={activeDrivers}
          icon={Truck}
        />
        <KpiCard
          title="完了配送数"
          value={completedDeliveries}
          icon={CheckCircle}
        />
        <KpiCard
          title="未払い請求"
          value={pendingPayments}
          icon={CreditCard}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentDeliveries deliveries={recentList} />
        <ActionAlerts alerts={alerts} />
      </div>
    </div>
  );
}
