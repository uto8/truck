import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DriverCard } from "@/components/drivers/driver-card";
import type { User, DriverProfile } from "@/lib/types/database.types";

export default async function DriversPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 契約中/承認済みのマッチングからドライバーを取得
  const { data: matches } = await supabase
    .from("matches")
    .select(
      "id, status, driver_id, jobs!inner(shipper_id), users!inner(*), driver_profiles:driver_profiles!left(*)"
    )
    .eq("jobs.shipper_id", user!.id)
    .in("status", ["approved", "active"]);

  // ドライバーごとに集約
  const driverMap = new Map<
    string,
    {
      driver: User;
      profile: DriverProfile | null;
      activeJobCount: number;
      matchIds: string[];
    }
  >();

  (matches || []).forEach((m: Record<string, unknown>) => {
    const driverId = m.driver_id as string;
    const driver = m.users as unknown as User;
    const profiles = m.driver_profiles;
    const profile = Array.isArray(profiles) ? profiles[0] : profiles;

    if (!driverMap.has(driverId)) {
      driverMap.set(driverId, {
        driver,
        profile: profile as DriverProfile | null,
        activeJobCount: 0,
        matchIds: [],
      });
    }
    const entry = driverMap.get(driverId)!;
    entry.activeJobCount++;
    entry.matchIds.push(m.id as string);
  });

  // 各ドライバーの完了配送数を取得
  const driverEntries = Array.from(driverMap.entries());
  const allMatchIds = driverEntries.flatMap(([, e]) => e.matchIds);

  let deliveryCounts: Record<string, number> = {};
  if (allMatchIds.length > 0) {
    const { data: deliveries } = await supabase
      .from("deliveries")
      .select("match_id")
      .in("match_id", allMatchIds)
      .eq("status", "completed");

    (deliveries || []).forEach((d: Record<string, unknown>) => {
      const matchId = d.match_id as string;
      deliveryCounts[matchId] = (deliveryCounts[matchId] || 0) + 1;
    });
  }

  const drivers = driverEntries.map(([driverId, entry]) => {
    const completedDeliveries = entry.matchIds.reduce(
      (sum, mid) => sum + (deliveryCounts[mid] || 0),
      0
    );
    return { ...entry, driverId, completedDeliveries };
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">ドライバー管理</h1>

      {drivers.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-gray-500">
              契約中のドライバーはまだいません
            </p>
            <p className="text-sm text-gray-400 mt-1">
              案件を公開してドライバーからの応募を待ちましょう
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {drivers.map((d) => (
            <DriverCard
              key={d.driverId}
              driver={d.driver}
              profile={d.profile}
              activeJobCount={d.activeJobCount}
              completedDeliveries={d.completedDeliveries}
            />
          ))}
        </div>
      )}
    </div>
  );
}
