import { Card, CardContent } from "@/components/ui/card";
import { DriverCard } from "@/components/drivers/driver-card";
import { mockMatches, mockDeliveries } from "@/lib/mock-data";

export default function DriversPage() {
  // 契約中/承認済みのマッチングからドライバーを集約
  const activeMatches = mockMatches.filter(
    (m) => m.status === "approved" || m.status === "active"
  );

  const driverMap = new Map<
    string,
    {
      driver: (typeof activeMatches)[0]["driver"];
      profile: (typeof activeMatches)[0]["driver_profile"];
      activeJobCount: number;
      matchIds: string[];
    }
  >();

  activeMatches.forEach((m) => {
    if (!driverMap.has(m.driver_id)) {
      driverMap.set(m.driver_id, {
        driver: m.driver,
        profile: m.driver_profile,
        activeJobCount: 0,
        matchIds: [],
      });
    }
    const entry = driverMap.get(m.driver_id)!;
    entry.activeJobCount++;
    entry.matchIds.push(m.id);
  });

  const drivers = Array.from(driverMap.entries()).map(
    ([driverId, entry]) => {
      const completedDeliveries = mockDeliveries.filter(
        (d) =>
          entry.matchIds.includes(d.match_id) && d.status === "completed"
      ).length;
      return { ...entry, driverId, completedDeliveries };
    }
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">ドライバー管理</h1>

      {drivers.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-gray-500">契約中のドライバーはまだいません</p>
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
