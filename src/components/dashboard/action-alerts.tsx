import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, UserPlus, Clock, ChevronRight, Zap } from "lucide-react";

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
  new_applicant: {
    icon: UserPlus,
    bg: "bg-[#f0f7ff]",
    iconColor: "text-[#0081e8]",
  },
  upcoming_delivery: {
    icon: Clock,
    bg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  unpaid_invoice: {
    icon: AlertCircle,
    bg: "bg-red-50",
    iconColor: "text-red-600",
  },
};

export function ActionAlerts({ alerts }: ActionAlertsProps) {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-amber-100 p-1.5">
            <Zap className="h-4 w-4 text-amber-600" />
          </div>
          <CardTitle className="text-base">アクション</CardTitle>
          {alerts.length > 0 && (
            <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {alerts.length}
            </span>
          )}
        </div>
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
                  className="flex items-center gap-3 rounded-lg border p-3 hover:bg-gray-50 transition-colors group"
                >
                  <div
                    className={`rounded-lg p-2 ${config.bg}`}
                  >
                    <Icon className={`h-4 w-4 ${config.iconColor}`} />
                  </div>
                  <span className="text-sm flex-1">{alert.message}</span>
                  <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
