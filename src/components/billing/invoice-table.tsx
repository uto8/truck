import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PAYMENT_STATUS } from "@/lib/constants";

interface Invoice {
  id: string;
  jobTitle: string;
  driverName: string;
  periodStart: string;
  periodEnd: string;
  totalDeliveries: number;
  subtotal: number;
  platformFee: number;
  tax: number;
  total: number;
  status: string;
}

interface InvoiceTableProps {
  invoices: Invoice[];
}

const statusColor: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
  refunded: "bg-gray-100 text-gray-700",
};

export function InvoiceTable({ invoices }: InvoiceTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>期間</TableHead>
          <TableHead>案件</TableHead>
          <TableHead>ドライバー</TableHead>
          <TableHead className="text-right">配送数</TableHead>
          <TableHead className="text-right">小計</TableHead>
          <TableHead className="text-right">手数料</TableHead>
          <TableHead className="text-right">合計</TableHead>
          <TableHead>ステータス</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="text-sm">
              {inv.periodStart} 〜 {inv.periodEnd}
            </TableCell>
            <TableCell className="text-sm font-medium">
              {inv.jobTitle}
            </TableCell>
            <TableCell className="text-sm">{inv.driverName}</TableCell>
            <TableCell className="text-right text-sm">
              {inv.totalDeliveries}回
            </TableCell>
            <TableCell className="text-right text-sm">
              ¥{inv.subtotal.toLocaleString()}
            </TableCell>
            <TableCell className="text-right text-sm">
              ¥{inv.platformFee.toLocaleString()}
            </TableCell>
            <TableCell className="text-right text-sm font-medium">
              ¥{inv.total.toLocaleString()}
            </TableCell>
            <TableCell>
              <Badge
                variant="secondary"
                className={statusColor[inv.status] || ""}
              >
                {PAYMENT_STATUS[inv.status as keyof typeof PAYMENT_STATUS]}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
