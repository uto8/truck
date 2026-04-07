export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* 左: ブランドパネル */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 items-center justify-center p-12">
        <div className="text-white max-w-md">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2-1m8 1V6a1 1 0 011-1h3l4 4v6" />
              </svg>
            </div>
            <span className="text-2xl font-bold">配送マッチング</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            荷主とドライバーを
            <br />
            つなぐプラットフォーム
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed">
            定期配送案件の登録からドライバーの選定、
            スケジュール管理、決済までをワンストップで実現します。
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-blue-200 mt-1">登録ドライバー</p>
            </div>
            <div>
              <p className="text-3xl font-bold">98%</p>
              <p className="text-sm text-blue-200 mt-1">マッチング率</p>
            </div>
            <div>
              <p className="text-3xl font-bold">4.8</p>
              <p className="text-sm text-blue-200 mt-1">平均評価</p>
            </div>
          </div>
        </div>
      </div>

      {/* 右: フォーム */}
      <div className="flex flex-1 items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
