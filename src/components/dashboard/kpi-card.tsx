import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  color?: "blue" | "green" | "purple" | "orange";
  trend?: { value: number; label: string };
}

const colorMap = {
  blue: {
    bg: "bg-[#f0f7ff]",
    icon: "bg-[#f0f7ff] text-[#0081e8]",
    value: "text-[#0081e8]",
  },
  green: {
    bg: "bg-emerald-50",
    icon: "bg-emerald-100 text-emerald-600",
    value: "text-emerald-700",
  },
  purple: {
    bg: "bg-violet-50",
    icon: "bg-violet-100 text-violet-600",
    value: "text-violet-700",
  },
  orange: {
    bg: "bg-amber-50",
    icon: "bg-amber-100 text-amber-600",
    value: "text-amber-700",
  },
};

export function KpiCard({
  title,
  value,
  description,
  icon: Icon,
  color = "blue",
  trend,
}: KpiCardProps) {
  const c = colorMap[color];

  return (
    <Card className="overflow-hidden border border-gray-100 shadow-[0_0_6px_rgba(0,0,0,0.08)] hover:shadow-[0_0_16px_rgba(0,0,0,0.1)] transition-shadow">
      <CardContent className={cn("p-5", c.bg)}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className={cn("text-3xl font-bold mt-1", c.value)}>{value}</p>
            {description && (
              <p className="text-xs text-gray-500 mt-1">{description}</p>
            )}
            {trend && (
              <p
                className={cn(
                  "text-xs font-medium mt-1",
                  trend.value >= 0 ? "text-green-600" : "text-red-600"
                )}
              >
                {trend.value >= 0 ? "+" : ""}
                {trend.value}% {trend.label}
              </p>
            )}
          </div>
          <div className={cn("rounded-lg p-2.5", c.icon)}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
