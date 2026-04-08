import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck } from "lucide-react";
import { DELIVERY_STATUS } from "@/lib/constants";

interface RecentDelivery {
  id: string;
  jobTitle: string;
  driverName: string;
  scheduledDate: string;
  status: string;
}

interface RecentDeliveriesProps {
  deliveries: RecentDelivery[];
}

const statusColor: Record<string, string> = {
  scheduled: "bg-yellow-100 text-yellow-700 border-yellow-200",
  in_progress: "bg-blue-100 text-blue-700 border-blue-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  missed: "bg-red-100 text-red-700 border-red-200",
  cancelled: "bg-gray-100 text-gray-700 border-gray-200",
};

export function RecentDeliveries({ deliveries }: RecentDeliveriesProps) {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-blue-100 p-1.5">
            <Truck className="h-4 w-4 text-blue-600" />
          </div>
          <CardTitle className="text-base">最近の配送</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {deliveries.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            配送データはまだありません
          </p>
        ) : (
          <div className="space-y-2">
            {deliveries.map((delivery) => (
              <div
                key={delivery.id}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium">{delivery.jobTitle}</p>
                  <p className="text-xs text-gray-500">
                    {delivery.driverName} ・ {delivery.scheduledDate}
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className={statusColor[delivery.status] || ""}
                >
                  {DELIVERY_STATUS[delivery.status as keyof typeof DELIVERY_STATUS] || delivery.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
