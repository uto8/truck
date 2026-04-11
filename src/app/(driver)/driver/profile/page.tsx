import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Star,
  Truck,
  Shield,
  Snowflake,
  IdCard,
  Calendar,
  MapPin,
} from "lucide-react";
import { LICENSE_TYPES, VEHICLE_TYPES } from "@/lib/constants";
import { mockCurrentDriver } from "@/lib/mock-data";
import { getDriverRating } from "@/lib/driver-ratings";
import { RatingRadarChart } from "@/components/driver/rating-radar-chart";

export default function DriverProfilePage() {
  const driver = mockCurrentDriver;
  const profile = driver.profile;
  const rating = getDriverRating(driver.id);

  return (
    <div>
      <div className="sticky top-0 z-40 bg-white border-b px-4 py-3">
        <h1 className="text-xl font-bold">マイページ</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* プロフィールカード */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-lg">
                  {driver.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold">{driver.name}</h2>
                  {driver.is_verified && (
                    <Shield className="h-4 w-4 text-green-600" />
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {driver.rating_count > 0 && (
                    <span className="flex items-center gap-1 text-sm">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-medium">
                        {driver.rating_avg}
                      </span>
                      <span className="text-gray-500">
                        ({driver.rating_count}件)
                      </span>
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-0.5">
                  {driver.email}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 能力評価（レーダーチャート） */}
        {rating && (
          <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-sm text-gray-500">
                能力評価
              </CardTitle>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold">{rating.overall.toFixed(1)}</span>
                <span className="text-gray-500">/ 5.0</span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <RatingRadarChart data={rating.axes} />
              <p className="text-center text-xs text-gray-500 mt-1">
                直近 {rating.sample_size} 件の配送評価に基づく
              </p>
            </CardContent>
          </Card>
        )}

        {/* 車両・免許情報 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">
              車両・免許情報
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-gray-400" />
                <span>車両</span>
              </div>
              <span className="text-sm font-medium">
                {VEHICLE_TYPES[profile.vehicle_type as keyof typeof VEHICLE_TYPES]}車
                {profile.vehicle_number && ` (${profile.vehicle_number})`}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <IdCard className="h-4 w-4 text-gray-400" />
                <span>免許</span>
              </div>
              <span className="text-sm font-medium">
                {LICENSE_TYPES[profile.license_type as keyof typeof LICENSE_TYPES]}免許
              </span>
            </div>

            {profile.license_expiry && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span>免許有効期限</span>
                </div>
                <span className="text-sm font-medium">
                  {profile.license_expiry}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <Snowflake className="h-4 w-4 text-gray-400" />
                <span>冷蔵冷凍車</span>
              </div>
              <Badge
                variant={profile.has_refrigeration ? "default" : "outline"}
                className="text-xs"
              >
                {profile.has_refrigeration ? "対応" : "非対応"}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-gray-400" />
                <span>任意保険</span>
              </div>
              <Badge
                variant={profile.insurance_verified ? "default" : "outline"}
                className="text-xs"
              >
                {profile.insurance_verified ? "確認済み" : "未確認"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* 活動エリア */}
        {profile.operating_area_lat && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500">
                活動エリア
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>
                  半径{profile.operating_area_radius_km}km圏内
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* アカウント情報 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">
              アカウント
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">電話番号</span>
              <span>{driver.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">登録日</span>
              <span>
                {new Date(driver.created_at).toLocaleDateString("ja-JP")}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
