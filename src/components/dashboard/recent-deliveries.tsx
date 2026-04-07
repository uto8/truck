import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  scheduled: "bg-yellow-100 text-yellow-700",
  in_progress: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  missed: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-700",
};

export function RecentDeliveries({ deliveries }: RecentDeliveriesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">最近の配送</CardTitle>
      </CardHeader>
      <CardContent>
        {deliveries.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            配送データはまだありません
          </p>
        ) : (
          <div className="space-y-3">
            {deliveries.map((delivery) => (
              <div
                key={delivery.id}
                className="flex items-center justify-between rounded-lg border p-3"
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
