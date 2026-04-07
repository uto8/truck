import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, UserPlus, Clock } from "lucide-react";

interface Alert {
  id: string;
  type: "new_applicant" | "upcoming_delivery" | "unpaid_invoice";
  message: string;
  href: string;
}

interface ActionAlertsProps {
  alerts: Alert[];
}

const alertConfig = {
  new_applicant: { icon: UserPlus, color: "text-blue-600" },
  upcoming_delivery: { icon: Clock, color: "text-yellow-600" },
  unpaid_invoice: { icon: AlertCircle, color: "text-red-600" },
};

export function ActionAlerts({ alerts }: ActionAlertsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">アクション</CardTitle>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            対応が必要なアクションはありません
          </p>
        ) : (
          <div className="space-y-2">
            {alerts.map((alert) => {
              const config = alertConfig[alert.type];
              const Icon = config.icon;
              return (
                <Link
                  key={alert.id}
                  href={alert.href}
                  className="flex items-center gap-3 rounded-lg border p-3 hover:bg-gray-50 transition-colors"
                >
                  <Icon className={`h-5 w-5 ${config.color}`} />
                  <span className="text-sm">{alert.message}</span>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
