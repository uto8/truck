"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Search, ClipboardList, MessageSquare, User } from "lucide-react";

const NAV_ITEMS = [
  { href: "/driver", label: "探す", icon: Search },
  { href: "/driver/my-jobs", label: "マイ案件", icon: ClipboardList },
  { href: "/driver/messages", label: "メッセージ", icon: MessageSquare },
  { href: "/driver/profile", label: "マイページ", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white/95 backdrop-blur-sm safe-area-bottom">
      <div className="mx-auto flex max-w-lg">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/driver"
              ? pathname === "/driver" || pathname.startsWith("/driver/jobs")
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors",
                isActive ? "text-[#0081e8]" : "text-gray-400"
              )}
            >
              <div
                className={cn(
                  "rounded-full p-1 transition-colors",
                  isActive && "bg-[#f0f7ff]"
                )}
              >
                <item.icon className={cn("h-5 w-5", isActive && "stroke-[2.5px]")} />
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
