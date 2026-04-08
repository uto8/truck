import Link from "next/link";
import {
  Truck,
  Package,
  Shield,
  Clock,
  ArrowRight,
  CheckCircle,
  Users,
  MapPin,
  MessageSquare,
  CreditCard,
  AlertTriangle,
  TrendingUp,
  FileText,
  ChevronRight,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── ヘッダー ── */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0081e8]">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">
              定期配送マッチング
            </span>
          </Link>
          <nav className="hidden items-center gap-8 lg:flex">
            <a href="#issues" className="text-sm font-medium text-gray-600 hover:text-[#0081e8] transition-colors">
              課題
            </a>
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-[#0081e8] transition-colors">
              サービス
            </a>
            <a href="#flow" className="text-sm font-medium text-gray-600 hover:text-[#0081e8] transition-colors">
              ご利用の流れ
            </a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-[#0081e8] transition-colors">
              料金
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-bold text-[#0081e8] hover:text-[#0068bc] transition-colors"
            >
              ログイン
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0081e8] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0068bc] transition-colors"
            >
              資料請求・お問い合わせ
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* ── ヒーロー ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f0f7ff] to-white">
        <div className="mx-auto flex max-w-[1200px] items-center gap-12 px-6 py-16 md:py-24">
          {/* 左: テキスト */}
          <div className="flex-1">
            <p className="mb-4 text-sm font-bold text-[#0081e8]">
              定期配送マッチングプラットフォーム
            </p>
            <h1 className="text-3xl font-black leading-tight tracking-tight text-gray-900 md:text-[42px] md:leading-[1.3]">
              <span className="inline-block rounded bg-white px-1 py-0.5 shadow-[0_0_6px_rgba(0,0,0,0.08)]">
                2024年問題
              </span>
              にも対応
              <br />
              トラック手配の課題なら
              <br />
              <span className="text-[#0081e8]">すべてお任せください</span>
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-gray-600">
              定期配送の案件登録からドライバー選定、配送管理、請求まで。
              物流の課題をワンストップで解決します。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0081e8] px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#0068bc] transition-colors"
              >
                無料で始める
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                サービス詳細を見る
              </Link>
            </div>
          </div>
          {/* 右: ビジュアル */}
          <div className="hidden flex-1 lg:block">
            <div className="relative">
              <div className="rounded-lg bg-white p-6 shadow-[0_0_32px_rgba(0,0,0,0.08)]">
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-[#0081e8]" />
                  <span className="text-sm font-bold text-gray-900">配送ダッシュボード</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-[#f0f7ff] p-4 text-center">
                    <p className="text-2xl font-black text-[#0081e8]">24</p>
                    <p className="mt-1 text-xs text-gray-500">稼働中案件</p>
                  </div>
                  <div className="rounded-lg bg-[#f0f7ff] p-4 text-center">
                    <p className="text-2xl font-black text-[#0081e8]">156</p>
                    <p className="mt-1 text-xs text-gray-500">登録ドライバー</p>
                  </div>
                  <div className="rounded-lg bg-[#f0f7ff] p-4 text-center">
                    <p className="text-2xl font-black text-[#0081e8]">98%</p>
                    <p className="mt-1 text-xs text-gray-500">マッチング率</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {["東京→大阪 定期便", "埼玉→名古屋 週3便", "千葉→仙台 月次"].map(
                    (route) => (
                      <div
                        key={route}
                        className="flex items-center justify-between rounded-lg border border-gray-100 p-3"
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-green-400" />
                          <span className="text-xs font-medium text-gray-700">{route}</span>
                        </div>
                        <span className="rounded bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">
                          配送中
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 導入実績 ── */}
      <section className="border-y border-gray-100 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-10">
          <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-gray-400">
            導入実績
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {[
              { value: "500+", label: "登録ドライバー" },
              { value: "1,200+", label: "配送実績" },
              { value: "98%", label: "マッチング成功率" },
              { value: "50+", label: "導入企業" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <span className="text-2xl font-black text-gray-900">{stat.value}</span>
                <span className="text-sm text-gray-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 課題 ── */}
      <section id="issues" className="scroll-mt-20 bg-[#f7f7f7]">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="text-center">
            <p className="text-sm font-bold text-[#0081e8]">ISSUES</p>
            <h2 className="mt-2 text-2xl font-black text-gray-900 md:text-3xl">
              こんな課題、ありませんか？
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: AlertTriangle,
                label: "ドライバー不足",
                title: "定期配送のドライバーが見つからない",
                description:
                  "2024年問題でドライバーの確保がますます困難に。既存の手配方法では安定した配送体制を維持できない。",
              },
              {
                icon: Clock,
                label: "業務の非効率",
                title: "手配・管理に時間がかかりすぎる",
                description:
                  "電話・FAX・メールでのやりとりが多く、配車手配や進捗管理に膨大な工数がかかっている。",
              },
              {
                icon: CreditCard,
                label: "コスト最適化",
                title: "配送コストが適正かわからない",
                description:
                  "相見積もりが取りにくく、配送料の妥当性が判断できない。コスト削減の余地があるのか不透明。",
              },
            ].map((issue) => (
              <div
                key={issue.title}
                className="relative rounded-lg bg-white p-6 shadow-[0_0_6px_rgba(0,0,0,0.08)]"
              >
                <span className="inline-block rounded bg-[#3170a3] px-3 py-1 text-xs font-bold text-white">
                  {issue.label}
                </span>
                <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0f7ff] text-[#0081e8]">
                  <issue.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-gray-900">
                  {issue.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {issue.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0081e8] bg-white px-6 py-3">
              <TrendingUp className="h-5 w-5 text-[#0081e8]" />
              <span className="text-sm font-bold text-gray-900">
                これらの課題を
                <span className="text-[#0081e8]">ワンストップで解決</span>
                します
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── サービス ── */}
      <section id="services" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="text-center">
            <p className="text-sm font-bold text-[#0081e8]">SERVICES</p>
            <h2 className="mt-2 text-2xl font-black text-gray-900 md:text-3xl">
              定期配送に特化した4つの機能
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-gray-500">
              荷主とドライバー双方の業務効率化を支援する、物流プラットフォームです
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: MapPin,
                title: "スマートマッチング",
                description:
                  "配送エリア・車両タイプ・スケジュールなどの複合条件で、最適なドライバーを自動提案。手配工数を大幅に削減します。",
                color: "bg-[#0081e8]",
              },
              {
                icon: MessageSquare,
                title: "一元管理メッセージ",
                description:
                  "案件ごとにドライバーとのやりとりを集約。電話・FAXの代わりに、条件交渉から日程調整までアプリ内で完結。",
                color: "bg-[#3170a3]",
              },
              {
                icon: Package,
                title: "配送スケジュール管理",
                description:
                  "定期配送のスケジュールをカレンダーで一元管理。配送状況をリアルタイムで把握し、トラブルを未然に防ぎます。",
                color: "bg-[#0081e8]",
              },
              {
                icon: FileText,
                title: "請求・支払い自動化",
                description:
                  "配送完了ベースで自動集計。請求書発行から支払いステータスの確認まで、経理業務の工数を削減できます。",
                color: "bg-[#3170a3]",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group flex gap-5 rounded-lg border border-gray-100 bg-white p-6 shadow-[0_0_6px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_0_16px_rgba(0,0,0,0.1)]"
              >
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-white",
                    service.color
                  )}
                >
                  <service.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {service.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#0081e8] group-hover:underline">
                    詳しく見る
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── パートナー募集バナー ── */}
      <section className="relative bg-[#0081e8]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-12">
          <div>
            <p className="text-sm font-bold text-blue-200">FOR DRIVERS</p>
            <h2 className="mt-1 text-xl font-black text-white md:text-2xl">
              ドライバーパートナー募集中
            </h2>
            <p className="mt-2 text-sm text-blue-100">
              登録無料・案件検索から応募までかんたん。安定した定期配送案件が見つかります。
            </p>
          </div>
          <Link
            href="/driver"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#0081e8] shadow-sm hover:bg-blue-50 transition-colors"
          >
            ドライバー登録
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── ご利用の流れ ── */}
      <section id="flow" className="scroll-mt-20 bg-[#f7f7f7]">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="text-center">
            <p className="text-sm font-bold text-[#0081e8]">FLOW</p>
            <h2 className="mt-2 text-2xl font-black text-gray-900 md:text-3xl">
              ご利用の流れ
            </h2>
            <p className="mt-4 text-sm text-gray-500">
              登録から配送開始まで、最短即日で始められます
            </p>
          </div>

          {/* 荷主 */}
          <div className="mt-14">
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold text-gray-900">
              <div className="h-6 w-1 rounded-full bg-[#0081e8]" />
              荷主の方
            </h3>
            <div className="grid gap-px overflow-hidden rounded-lg bg-gray-200 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "案件を登録",
                  description: "配送エリア・頻度・車両タイプなどを入力して案件を公開",
                  icon: Package,
                },
                {
                  step: "02",
                  title: "ドライバーを選定",
                  description: "応募ドライバーのプロフィール・評価を確認し承認",
                  icon: Users,
                },
                {
                  step: "03",
                  title: "配送開始・管理",
                  description: "配送状況をリアルタイム確認。完了後に評価・精算",
                  icon: Truck,
                },
              ].map((item) => (
                <div key={item.step} className="bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0081e8] text-xs font-black text-white">
                      {item.step}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0f7ff] text-[#0081e8]">
                      <item.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h4 className="mt-4 text-base font-bold text-gray-900">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ドライバー */}
          <div className="mt-12">
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold text-gray-900">
              <div className="h-6 w-1 rounded-full bg-[#3170a3]" />
              ドライバーの方
            </h3>
            <div className="grid gap-px overflow-hidden rounded-lg bg-gray-200 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "プロフィール登録",
                  description: "対応エリア・車両情報・稼働スケジュールを登録",
                  icon: Users,
                },
                {
                  step: "02",
                  title: "案件に応募",
                  description: "条件に合う案件を検索し、気になる案件に応募",
                  icon: Package,
                },
                {
                  step: "03",
                  title: "配送・報酬受取",
                  description: "承認後すぐに配送開始。完了報告で報酬が確定",
                  icon: CreditCard,
                },
              ].map((item) => (
                <div key={item.step} className="bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3170a3] text-xs font-black text-white">
                      {item.step}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef4fa] text-[#3170a3]">
                      <item.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h4 className="mt-4 text-base font-bold text-gray-900">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 料金 ── */}
      <section id="pricing" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="text-center">
            <p className="text-sm font-bold text-[#0081e8]">PRICING</p>
            <h2 className="mt-2 text-2xl font-black text-gray-900 md:text-3xl">
              シンプルな料金体系
            </h2>
            <p className="mt-4 text-sm text-gray-500">
              初期費用・月額費用なし。配送成立時のみ手数料が発生します
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-[800px] gap-6 md:grid-cols-2">
            {/* 荷主プラン */}
            <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-[0_0_6px_rgba(0,0,0,0.06)]">
              <span className="inline-block rounded bg-[#0081e8] px-3 py-1 text-xs font-bold text-white">
                荷主プラン
              </span>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-gray-900">10%</span>
                <span className="text-sm text-gray-500">/ 配送料</span>
              </div>
              <p className="mt-3 text-sm text-gray-500">
                配送成立時のみ手数料が発生
              </p>
              <div className="mt-6 border-t border-gray-100 pt-6">
                <ul className="space-y-3">
                  {[
                    "案件掲載数 無制限",
                    "ドライバー検索・閲覧",
                    "アプリ内メッセージ",
                    "配送管理ダッシュボード",
                    "請求書自動発行",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 shrink-0 text-[#0081e8]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/register"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0081e8] py-3 text-sm font-bold text-white hover:bg-[#0068bc] transition-colors"
              >
                荷主として登録
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* ドライバープラン */}
            <div className="rounded-lg border-2 border-[#0081e8] bg-white p-8 shadow-[0_0_6px_rgba(0,129,232,0.15)]">
              <div className="flex items-center gap-2">
                <span className="inline-block rounded bg-[#3170a3] px-3 py-1 text-xs font-bold text-white">
                  ドライバープラン
                </span>
                <span className="rounded bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-600">
                  おすすめ
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-gray-900">無料</span>
              </div>
              <p className="mt-3 text-sm text-gray-500">
                ドライバーの方は完全無料
              </p>
              <div className="mt-6 border-t border-gray-100 pt-6">
                <ul className="space-y-3">
                  {[
                    "案件検索・応募 無制限",
                    "プロフィール公開",
                    "アプリ内メッセージ",
                    "配送スケジュール管理",
                    "報酬・実績管理",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 shrink-0 text-[#0081e8]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/driver"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg border border-[#0081e8] py-3 text-sm font-bold text-[#0081e8] hover:bg-[#f0f7ff] transition-colors"
              >
                ドライバーとして登録
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="rounded-lg bg-white p-10 text-center shadow-[0_0_32px_rgba(0,0,0,0.06)] md:p-16">
            <h2 className="text-2xl font-black text-gray-900 md:text-3xl">
              定期配送の課題を
              <span className="text-[#0081e8]">今すぐ解決</span>
              しませんか？
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-gray-500">
              登録は無料・最短1分。まずはお気軽にお問い合わせください。
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0081e8] px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#0068bc] transition-colors"
              >
                無料で始める
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/driver"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                ドライバーの方はこちら
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── フッター ── */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0081e8]">
                  <Truck className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-gray-900">定期配送マッチング</span>
              </Link>
              <p className="mt-3 text-xs leading-relaxed text-gray-400">
                荷主とドライバーをつなぐ
                <br />
                定期配送マッチングプラットフォーム
              </p>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold text-gray-900">サービス</h4>
              <ul className="space-y-2 text-xs text-gray-500">
                <li>
                  <a href="#services" className="hover:text-[#0081e8] transition-colors">
                    スマートマッチング
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0081e8] transition-colors">
                    配送管理
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#0081e8] transition-colors">
                    請求・支払い
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold text-gray-900">ご利用案内</h4>
              <ul className="space-y-2 text-xs text-gray-500">
                <li>
                  <Link href="/login" className="hover:text-[#0081e8] transition-colors">
                    ログイン
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-[#0081e8] transition-colors">
                    荷主登録
                  </Link>
                </li>
                <li>
                  <Link href="/driver" className="hover:text-[#0081e8] transition-colors">
                    ドライバー登録
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-bold text-gray-900">その他</h4>
              <ul className="space-y-2 text-xs text-gray-500">
                <li>
                  <a href="#" className="hover:text-[#0081e8] transition-colors">
                    利用規約
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#0081e8] transition-colors">
                    プライバシーポリシー
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#0081e8] transition-colors">
                    セキュリティ
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-100 pt-8 text-center text-xs text-gray-400">
            &copy; 2024 定期配送マッチング All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
