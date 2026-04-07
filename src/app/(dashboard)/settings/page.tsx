"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { mockCurrentUser } from "@/lib/mock-data";

export default function SettingsPage() {
  const profile = mockCurrentUser;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">設定</h1>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">企業情報</TabsTrigger>
          <TabsTrigger value="notifications">通知設定</TabsTrigger>
          <TabsTrigger value="account">アカウント</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">プロフィール編集</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("プロフィールを更新しました（テストモード）");
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="name">氏名（担当者名）</Label>
                  <Input
                    id="name"
                    name="name"
                    defaultValue={profile.name}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyName">法人名</Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    defaultValue={profile.company_name || ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">電話番号</Label>
                  <Input
                    id="phone"
                    name="phone"
                    defaultValue={profile.phone}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>メールアドレス</Label>
                  <Input value={profile.email} disabled />
                  <p className="text-xs text-gray-500">
                    メールアドレスは変更できません
                  </p>
                </div>
                <Button type="submit">保存</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">通知設定</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">新規応募通知</p>
                  <p className="text-xs text-gray-500">
                    ドライバーが案件に応募した時
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">配送完了通知</p>
                  <p className="text-xs text-gray-500">配送が完了した時</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">請求通知</p>
                  <p className="text-xs text-gray-500">
                    新しい請求が発生した時
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">メッセージ通知</p>
                  <p className="text-xs text-gray-500">
                    新しいメッセージを受信した時
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">パスワード変更</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success(
                    "パスワードを更新しました（テストモード）"
                  );
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="newPassword">新しいパスワード</Label>
                  <Input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">
                    新しいパスワード（確認）
                  </Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                  />
                </div>
                <Button type="submit">パスワードを変更</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
