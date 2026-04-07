"use client";

import { useActionState, useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { updateProfile, updatePassword } from "@/actions/settings";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import type { User } from "@/lib/types/database.types";

export default function SettingsPage() {
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single();
        setProfile(data as User | null);
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const [profileState, profileAction, profilePending] = useActionState(
    async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
      const result = await updateProfile(formData);
      if (result.success) toast.success("プロフィールを更新しました");
      return result;
    },
    null
  );

  const [passwordState, passwordAction, passwordPending] = useActionState(
    async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
      const result = await updatePassword(formData);
      if (result.success) toast.success("パスワードを更新しました");
      return result;
    },
    null
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">設定</h1>
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-200 rounded w-1/3" />
          <div className="h-64 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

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
              <form action={profileAction} className="space-y-4">
                {profileState?.error && (
                  <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                    {profileState.error}
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="name">氏名（担当者名）</Label>
                  <Input
                    id="name"
                    name="name"
                    defaultValue={profile?.name || ""}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyName">法人名</Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    defaultValue={profile?.company_name || ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">電話番号</Label>
                  <Input
                    id="phone"
                    name="phone"
                    defaultValue={profile?.phone || ""}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>メールアドレス</Label>
                  <Input value={profile?.email || ""} disabled />
                  <p className="text-xs text-gray-500">
                    メールアドレスは変更できません
                  </p>
                </div>
                <Button type="submit" disabled={profilePending}>
                  {profilePending ? "保存中..." : "保存"}
                </Button>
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
                  <p className="text-xs text-gray-500">
                    配送が完了した時
                  </p>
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
              <p className="text-xs text-gray-400">
                ※ 通知設定の保存機能はv1.1で対応予定です
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">パスワード変更</CardTitle>
            </CardHeader>
            <CardContent>
              <form action={passwordAction} className="space-y-4">
                {passwordState?.error && (
                  <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                    {passwordState.error}
                  </div>
                )}
                {passwordState?.success && (
                  <div className="rounded-md bg-green-50 p-3 text-sm text-green-600">
                    パスワードを更新しました
                  </div>
                )}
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
                <Button type="submit" disabled={passwordPending}>
                  {passwordPending ? "変更中..." : "パスワードを変更"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
