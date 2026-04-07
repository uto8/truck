"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JobCardDriver } from "@/components/driver/job-card-driver";
import { Search, SlidersHorizontal } from "lucide-react";
import {
  mockOpenJobs,
  mockShippers,
  mockCurrentDriver,
  mockDriverMatches,
} from "@/lib/mock-data";
import { VEHICLE_TYPES, CARGO_TYPES } from "@/lib/constants";

export default function DriverHomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [vehicleFilter, setVehicleFilter] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // 既に応募済みの案件IDを除外
  const appliedJobIds = new Set(mockDriverMatches.map((m) => m.job_id));

  const filteredJobs = mockOpenJobs.filter((job) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (
        !job.title.toLowerCase().includes(q) &&
        !job.origin_address.toLowerCase().includes(q) &&
        !job.dest_address.toLowerCase().includes(q)
      )
        return false;
    }
    if (vehicleFilter && job.vehicle_type !== vehicleFilter) return false;
    return true;
  });

  const getShipper = (shipperId: string) =>
    mockShippers.find((s) => s.id === shipperId);

  return (
    <div>
      {/* ヘッダー */}
      <div className="sticky top-0 z-40">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 pt-4 pb-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-blue-100 text-xs">こんにちは、{mockCurrentDriver.name}さん</p>
              <h1 className="text-xl font-bold text-white">案件を探す</h1>
            </div>
            <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-sm font-bold text-white">
                {mockCurrentDriver.name.slice(0, 1)}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-300" />
              <Input
                placeholder="エリア・キーワードで検索"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-blue-200 focus:bg-white focus:text-gray-900 focus:placeholder:text-gray-400 transition-colors"
              />
            </div>
            <Button
              variant={showFilters ? "secondary" : "ghost"}
              size="icon"
              className={showFilters ? "" : "bg-white/10 border-white/20 text-white hover:bg-white/20"}
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {showFilters && (
          <div className="bg-white border-b px-4 py-3 space-y-2">
            <p className="text-xs font-medium text-gray-500">車種で絞り込み</p>
            <div className="flex gap-2 flex-wrap">
              <Badge
                variant={vehicleFilter === null ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setVehicleFilter(null)}
              >
                すべて
              </Badge>
              {Object.entries(VEHICLE_TYPES).map(([key, label]) => (
                <Badge
                  key={key}
                  variant={vehicleFilter === key ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() =>
                    setVehicleFilter(vehicleFilter === key ? null : key)
                  }
                >
                  {label}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 案件一覧 */}
      <div className="p-4 space-y-3">
        <p className="text-sm text-gray-500">
          {filteredJobs.length}件の案件が見つかりました
        </p>
        {filteredJobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
            <p className="text-gray-500">条件に合う案件がありません</p>
            <p className="text-sm text-gray-400 mt-1">
              フィルターを変更してお試しください
            </p>
          </div>
        ) : (
          filteredJobs.map((job) => {
            const isApplied = appliedJobIds.has(job.id);
            return (
              <div key={job.id} className="relative">
                {isApplied && (
                  <div className="absolute top-2 right-2 z-10">
                    <Badge className="bg-yellow-500 text-white">応募済み</Badge>
                  </div>
                )}
                <JobCardDriver
                  job={job}
                  shipper={getShipper(job.shipper_id)}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
