"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import { Truck } from "lucide-react";
import {
  LayoutDashboard,
  Package,
  MapPin,
  CreditCard,
  MessageSquare,
  Settings,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Package,
  Truck,
  MapPin,
  CreditCard,
  MessageSquare,
  Settings,
};

export function MobileSidebar() {
  const pathname = usePathname();

  return (
    <div>
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <Truck className="h-6 w-6 text-[#0081e8]" />
        <span className="text-lg font-bold">配送マッチング</span>
      </div>
      <nav className="space-y-1 p-4">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#f0f7ff] text-[#0081e8] font-bold"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              {Icon && <Icon className="h-5 w-5" />}
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
