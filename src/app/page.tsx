import Link from "next/link";
import {
  Truck,
  Package,
  Shield,
  Clock,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  Zap,
  MapPin,
  MessageSquare,
  CreditCard,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* ── ヘッダー ── */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              定期配送マッチング
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              特徴
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              使い方
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              料金
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              ログイン
            </Link>
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "sm" }),
                "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
              )}
            >
              無料で始める
            </Link>
          </div>
        </div>
      </header>

      {/* ── ヒーロー ── */}
      <section className="relative overflow-hidden">
        {/* 背景デコレーション */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute top-20 -left-20 h-[400px] w-[400px] rounded-full bg-indigo-100/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-20 pt-20 md:pb-28 md:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">
              <Zap className="h-3.5 w-3.5" />
              定期配送に特化したマッチング
            </div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              荷主とドライバーを
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                最適にマッチング
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              定期配送の案件登録からドライバー選定、配送管理、請求まで。
              すべてを一つのプラットフォームで完結できます。
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 px-8 text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-600/25"
                )}
              >
                荷主として登録
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/driver"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 px-8 text-base"
                )}
              >
                ドライバーとして登録
              </Link>
            </div>
            {/* 信頼指標 */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                登録無料
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                最短即日マッチング
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                全国対応
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 実績（数字） ── */}
      <section className="border-y border-border/40 bg-muted/30">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4">
          {[
            { value: "500+", label: "登録ドライバー" },
            { value: "1,200+", label: "配送案件実績" },
            { value: "98%", label: "マッチング成功率" },
            { value: "4.8", label: "平均評価", sub: "/ 5.0" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold tracking-tight md:text-4xl">
                {stat.value}
                {stat.sub && (
                  <span className="text-base font-normal text-muted-foreground">
                    {stat.sub}
                  </span>
                )}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 特徴 ── */}
      <section id="features" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              選ばれる理由
            </h2>
            <p className="mt-4 text-muted-foreground">
              定期配送に特化した機能で、荷主とドライバー双方の業務を効率化します
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-lg hover:shadow-black/5">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">エリア×条件マッチング</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                配送エリア・車両タイプ・スケジュールなど、複合条件で最適なドライバーを自動提案。
              </p>
            </div>
            <div className="group relative rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-lg hover:shadow-black/5">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">アプリ内メッセージ</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                案件ごとにドライバーと直接やりとり。条件交渉から日程調整までスムーズに。
              </p>
            </div>
            <div className="group relative rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-lg hover:shadow-black/5">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">配送スケジュール管理</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                定期配送のスケジュールをカレンダーで一元管理。ステータスもリアルタイム把握。
              </p>
            </div>
            <div className="group relative rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-lg hover:shadow-black/5">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <CreditCard className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">請求・支払い管理</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                配送完了ベースで自動集計。請求書発行から支払いステータスまで一画面で確認。
              </p>
            </div>
            <div className="group relative rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-lg hover:shadow-black/5">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Star className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">評価・レビュー</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                配送実績に基づく評価制度で、信頼できるドライバーを安心して選定できます。
              </p>
            </div>
            <div className="group relative rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-lg hover:shadow-black/5">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">安心のサポート体制</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                トラブル発生時も運営チームが迅速に対応。保険・補償制度も完備しています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 使い方 ── */}
      <section id="how-it-works" className="scroll-mt-20 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              かんたん3ステップ
            </h2>
            <p className="mt-4 text-muted-foreground">
              登録から配送開始まで、最短即日で始められます
            </p>
          </div>

          {/* 荷主向け */}
          <div className="mt-16">
            <h3 className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-blue-600">
              荷主の方
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "案件を登録",
                  description:
                    "配送エリア・頻度・車両タイプなどを入力して案件を公開。",
                  icon: Package,
                },
                {
                  step: "02",
                  title: "ドライバーを選定",
                  description:
                    "応募があったドライバーのプロフィール・評価を確認して承認。",
                  icon: Users,
                },
                {
                  step: "03",
                  title: "配送開始",
                  description:
                    "配送状況をリアルタイムで確認。完了後に評価・請求処理。",
                  icon: Truck,
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-border/60 bg-card p-6"
                >
                  <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-0.5 text-xs font-bold text-white">
                    STEP {item.step}
                  </span>
                  <div className="mb-3 mt-2 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ドライバー向け */}
          <div className="mt-16">
            <h3 className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-indigo-600">
              ドライバーの方
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "プロフィール登録",
                  description:
                    "対応エリア・車両情報・稼働可能スケジュールを登録。",
                  icon: Users,
                },
                {
                  step: "02",
                  title: "案件に応募",
                  description:
                    "条件に合う案件を検索・閲覧し、気になる案件に応募。",
                  icon: Package,
                },
                {
                  step: "03",
                  title: "配送・報酬受取",
                  description:
                    "承認後すぐに配送開始。完了報告で報酬が確定します。",
                  icon: CreditCard,
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-border/60 bg-card p-6"
                >
                  <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-0.5 text-xs font-bold text-white">
                    STEP {item.step}
                  </span>
                  <div className="mb-3 mt-2 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 料金 ── */}
      <section id="pricing" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              シンプルな料金体系
            </h2>
            <p className="mt-4 text-muted-foreground">
              初期費用・月額費用なし。配送成立時のみ手数料が発生します
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl gap-8 md:grid-cols-2">
            {/* 荷主プラン */}
            <div className="rounded-2xl border border-border/60 bg-card p-8">
              <div className="mb-1 text-sm font-semibold text-blue-600">
                荷主プラン
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">10%</span>
                <span className="text-muted-foreground">/ 配送料</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                配送成立時のみ配送料の10%をサービス手数料としていただきます
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "案件掲載数 無制限",
                  "ドライバー検索・閲覧",
                  "アプリ内メッセージ",
                  "配送管理ダッシュボード",
                  "請求書自動発行",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className={cn(
                  buttonVariants(),
                  "mt-8 w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                )}
              >
                荷主として登録
              </Link>
            </div>

            {/* ドライバープラン */}
            <div className="rounded-2xl border-2 border-indigo-200 bg-card p-8 ring-1 ring-indigo-100">
              <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                ドライバープラン
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs">
                  人気
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">無料</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                ドライバーの方は完全無料でご利用いただけます
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "案件検索・応募 無制限",
                  "プロフィール公開",
                  "アプリ内メッセージ",
                  "配送スケジュール管理",
                  "報酬・実績管理",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/driver"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-8 w-full h-11 border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                )}
              >
                ドライバーとして登録
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center text-white md:py-24">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            定期配送の課題を解決しませんか？
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            登録は無料・最短1分。今すぐ始めて、定期配送をもっと効率的に。
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 px-8 text-base bg-white text-blue-600 hover:bg-blue-50 shadow-lg"
              )}
            >
              無料で始める
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/driver"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 px-8 text-base border-white/30 text-white hover:bg-white/10 bg-transparent"
              )}
            >
              ドライバーの方はこちら
            </Link>
          </div>
        </div>
      </section>

      {/* ── フッター ── */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600">
                  <Truck className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold">定期配送マッチング</span>
              </Link>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                荷主とドライバーをつなぐ
                <br />
                定期配送マッチングプラットフォーム
              </p>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold">サービス</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    特徴
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-foreground transition-colors">
                    使い方
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-foreground transition-colors">
                    料金
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold">アカウント</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/login" className="hover:text-foreground transition-colors">
                    ログイン
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-foreground transition-colors">
                    荷主登録
                  </Link>
                </li>
                <li>
                  <Link href="/driver" className="hover:text-foreground transition-colors">
                    ドライバー登録
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold">サポート</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    ヘルプセンター
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    利用規約
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    プライバシーポリシー
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border/40 pt-8 text-center text-xs text-muted-foreground">
            &copy; 2024 定期配送マッチング All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
