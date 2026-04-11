import { KpiCard } from "@/components/dashboard/kpi-card";
import { RecentDeliveries } from "@/components/dashboard/recent-deliveries";
import { ActionAlerts } from "@/components/dashboard/action-alerts";
import { PendingReviews } from "@/components/dashboard/pending-reviews";
import { Package, Truck, CheckCircle, CreditCard } from "lucide-react";
import { mockCurrentUser } from "@/lib/mock-data";
import {
  mockJobs,
  mockMatches,
  mockDeliveries,
  mockPayments,
  mockUnreviewedDeliveryIds,
} from "@/lib/mock-data";
import type { ReviewTarget } from "@/components/dashboard/review-dialog";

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

  // 評価待ち配送: completed かつ未レビュー
  const pendingReviewItems: ReviewTarget[] = mockDeliveries
    .filter(
      (d) =>
        d.status === "completed" && mockUnreviewedDeliveryIds.has(d.id)
    )
    .sort(
      (a, b) =>
        new Date(b.scheduled_date).getTime() -
        new Date(a.scheduled_date).getTime()
    )
    .map((d) => {
      const match = mockMatches.find((m) => m.id === d.match_id);
      return {
        delivery_id: d.id,
        driver_id: match?.driver_id ?? "",
        driver_name: d.driver_name,
        job_title: d.job_title,
        scheduled_date: d.scheduled_date,
      };
    });

  const newApplicants = mockMatches.filter((m) => m.status === "applied");
  const alerts = newApplicants.map((m) => ({
    id: m.id,
    type: "new_applicant" as const,
    message: `「${m.job_title}」に${m.driver.name}さんから応募があります`,
    href: `/jobs/${m.job_id}`,
  }));

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "おはようございます" : hour < 18 ? "こんにちは" : "お疲れさまです";

  return (
    <div className="space-y-6">
      {/* ウェルカムバナー */}
      <div className="rounded-lg bg-[#0081e8] p-6 text-white">
        <p className="text-sm opacity-80">{greeting}</p>
        <h1 className="text-2xl font-bold mt-0.5">
          {mockCurrentUser.company_name || mockCurrentUser.name}
        </h1>
        <p className="text-sm mt-2 opacity-80">
          本日の配送予定やアクションを確認しましょう
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="稼働中の案件"
          value={activeJobs}
          icon={Package}
          color="blue"
        />
        <KpiCard
          title="契約中ドライバー"
          value={activeDrivers}
          icon={Truck}
          color="green"
        />
        <KpiCard
          title="完了配送数"
          value={completedDeliveries}
          icon={CheckCircle}
          color="purple"
        />
        <KpiCard
          title="未払い請求"
          value={pendingPayments}
          icon={CreditCard}
          color="orange"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentDeliveries deliveries={recentList} />
        <ActionAlerts alerts={alerts} />
      </div>

      <PendingReviews items={pendingReviewItems} />
    </div>
  );
}
