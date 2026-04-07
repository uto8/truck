"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "認証が必要です" };

  const name = formData.get("name") as string;
  const companyName = formData.get("companyName") as string;
  const phone = formData.get("phone") as string;

  if (!name || !phone) {
    return { error: "氏名と電話番号は必須です" };
  }

  const { error } = await supabase
    .from("users")
    .update({
      name,
      company_name: companyName || null,
      phone,
    })
    .eq("id", user.id);

  if (error) return { error: "プロフィールの更新に失敗しました" };

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function updatePassword(formData: FormData) {
  const supabase = await createClient();

  const newPassword = formData.get("newPassword") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (newPassword.length < 8) {
    return { error: "パスワードは8文字以上で入力してください" };
  }

  if (newPassword !== confirmPassword) {
    return { error: "パスワードが一致しません" };
  }

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) return { error: "パスワードの更新に失敗しました" };

  return { success: true };
}
