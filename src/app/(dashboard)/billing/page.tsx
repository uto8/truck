import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InvoiceTable } from "@/components/billing/invoice-table";
import { CreditCard } from "lucide-react";
import { mockPayments } from "@/lib/mock-data";

export default function BillingPage() {
  const invoices = mockPayments.map((p) => ({
    id: p.id,
    jobTitle: p.job_title,
    driverName: p.driver_name,
    periodStart: p.period_start,
    periodEnd: p.period_end,
    totalDeliveries: p.total_deliveries,
    subtotal: p.subtotal,
    platformFee: p.platform_fee,
    tax: p.tax,
    total: p.total,
    status: p.status,
  }));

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
