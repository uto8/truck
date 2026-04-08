import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Truck, Shield, Snowflake } from "lucide-react";
import { VEHICLE_TYPES, LICENSE_TYPES } from "@/lib/constants";
import type { User, DriverProfile } from "@/lib/types/database.types";

interface DriverCardProps {
  driver: User;
  profile?: DriverProfile | null;
  activeJobCount: number;
  completedDeliveries: number;
}

export function DriverCard({
  driver,
  profile,
  activeJobCount,
  completedDeliveries,
}: DriverCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border p-4">
      <Avatar className="h-12 w-12">
        <AvatarFallback>{driver.name.slice(0, 2)}</AvatarFallback>
      </Avatar>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="font-medium">{driver.name}</p>
          {driver.is_verified && (
            <Shield className="h-4 w-4 text-green-600" />
          )}
        </div>

        <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
          {driver.rating_count > 0 && (
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
              {driver.rating_avg} ({driver.rating_count}件)
            </span>
          )}
          {profile && (
            <>
              <span className="flex items-center gap-1">
                <Truck className="h-3.5 w-3.5" />
                {VEHICLE_TYPES[profile.vehicle_type as keyof typeof VEHICLE_TYPES]}車
              </span>
              <span>
                {LICENSE_TYPES[profile.license_type as keyof typeof LICENSE_TYPES]}免許
              </span>
              {profile.has_refrigeration && (
                <span className="flex items-center gap-1">
                  <Snowflake className="h-3.5 w-3.5 text-[#0081e8]" />
                  冷蔵冷凍
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <div className="text-right text-sm">
        <div>
          <span className="text-gray-500">稼働案件: </span>
          <span className="font-medium">{activeJobCount}</span>
        </div>
        <div>
          <span className="text-gray-500">完了配送: </span>
          <span className="font-medium">{completedDeliveries}</span>
        </div>
      </div>
    </div>
  );
}
