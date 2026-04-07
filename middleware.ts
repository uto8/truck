import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// テストモード: 認証バイパス
// 本番時は以下に切り替え:
// import { updateSession } from "@/lib/supabase/middleware";
// export async function middleware(request: NextRequest) {
//   return await updateSession(request);
// }

export async function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
