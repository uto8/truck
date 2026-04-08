"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import {
  LayoutDashboard,
  Package,
  Truck,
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

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 border-r bg-white lg:flex lg:flex-col">
      {/* ブランドヘッダー */}
      <div className="flex h-16 items-center gap-2.5 border-b px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0081e8]">
          <Truck className="h-4 w-4 text-white" />
        </div>
        <span className="text-lg font-bold text-gray-900">
          配送マッチング
        </span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-[#f0f7ff] text-[#0081e8] font-bold"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              {Icon && (
                <Icon
                  className={cn(
                    "h-5 w-5",
                    isActive ? "text-[#0081e8]" : "text-gray-400"
                  )}
                />
              )}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* フッター */}
      <div className="border-t p-4">
        <div className="rounded-lg bg-gray-50 p-3 text-center">
          <p className="text-xs text-gray-500">荷主管理画面</p>
          <p className="text-xs text-gray-400 mt-0.5">v1.0</p>
        </div>
      </div>
    </aside>
  );
}
