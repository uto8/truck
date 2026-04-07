"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Truck } from "lucide-react";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error?: string } | null, formData: FormData) => {
      return await login(formData);
    },
    null
  );

  return (
    <>
      {/* モバイルのみブランドヘッダー */}
      <div className="lg:hidden text-center mb-8">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600">
          <Truck className="h-7 w-7 text-white" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          配送マッチング
        </h1>
      </div>

      <Card className="border-none shadow-lg">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-xl">ログイン</CardTitle>
          <CardDescription>荷主アカウントでログイン</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            {state?.error && (
              <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600">
                {state.error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">メールアドレス</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="mail@example.com"
                className="h-11"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">パスワード</Label>
              <Input
                id="password"
                name="password"
                type="password"
                className="h-11"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-base"
              disabled={pending}
            >
              {pending ? "ログイン中..." : "ログイン"}
            </Button>
            <p className="text-center text-sm text-gray-500">
              アカウントをお持ちでない方は{" "}
              <Link href="/register" className="text-blue-600 font-medium hover:underline">
                新規登録
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-gray-400 mt-6">
        ドライバーの方は{" "}
        <Link href="/driver" className="text-blue-600 hover:underline">
          ドライバーアプリ
        </Link>{" "}
        をご利用ください
      </p>
    </>
  );
}
