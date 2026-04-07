import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InvoiceTable } from "@/components/billing/invoice-table";
import { CreditCard } from "lucide-react";

export default async function BillingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: payments } = await supabase
    .from("payments")
    .select(
      "*, matches!inner(driver_id, job_id, jobs!inner(title, shipper_id), users!inner(name))"
    )
    .eq("matches.jobs.shipper_id", user!.id)
    .order("period_end", { ascending: false });

  const invoices = (payments || []).map((p: Record<string, unknown>) => {
    const match = p.matches as Record<string, unknown>;
    const job = match?.jobs as Record<string, unknown>;
    const driver = match?.users as Record<string, unknown>;
    return {
      id: p.id as string,
      jobTitle: (job?.title as string) || "案件",
      driverName: (driver?.name as string) || "ドライバー",
      periodStart: p.period_start as string,
      periodEnd: p.period_end as string,
      totalDeliveries: p.total_deliveries as number,
      subtotal: p.subtotal as number,
      platformFee: p.platform_fee as number,
      tax: p.tax as number,
      total: p.total as number,
      status: p.status as string,
    };
  });

  // サマリー計算
  const totalPending = invoices
    .filter((i) => i.status === "pending")
    .reduce((sum, i) => sum + i.total, 0);
  const totalPaid = invoices
    .filter((i) => i.status === "paid")
    .reduce((sum, i) => sum + i.total, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">請求・支払い</h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              未払い合計
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-600">
              ¥{totalPending.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              支払い済み合計
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              ¥{totalPaid.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">請求一覧</CardTitle>
        </CardHeader>
        <CardContent>
          {invoices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <CreditCard className="h-12 w-12 text-gray-300 mb-3" />
              <p className="text-gray-500">請求データはまだありません</p>
            </div>
          ) : (
            <InvoiceTable invoices={invoices} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
