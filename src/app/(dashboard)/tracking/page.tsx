import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export default function TrackingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">配送トラッキング</h1>

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f0f7ff]">
            <MapPin className="h-8 w-8 text-[#0081e8]" />
          </div>
          <h2 className="text-lg font-semibold text-gray-700">Coming Soon</h2>
          <p className="text-sm text-gray-500 mt-2 text-center max-w-md">
            リアルタイム配送トラッキング機能はv1.1で提供予定です。
            <br />
            地図上でドライバーの現在位置や到着予定時刻を確認できるようになります。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
