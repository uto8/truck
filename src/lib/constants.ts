// ユーザーロール
export const USER_ROLES = {
  shipper: "荷主",
  driver: "ドライバー",
  admin: "管理者",
} as const;

export const USER_STATUS = {
  active: "有効",
  suspended: "停止中",
  withdrawn: "退会済み",
} as const;

// 免許種別
export const LICENSE_TYPES = {
  ordinary: "普通",
  medium: "中型",
  large: "大型",
  large_special: "大型特殊",
} as const;

// 車両種別
export const VEHICLE_TYPES = {
  light: "軽",
  "1t": "1t",
  "2t": "2t",
  "4t": "4t",
  "10t": "10t",
} as const;

// 荷物種別
export const CARGO_TYPES = {
  normal: "常温",
  refrigerated: "冷蔵",
  frozen: "冷凍",
  precision: "精密",
} as const;

// 案件ステータス
export const JOB_STATUS = {
  draft: "下書き",
  open: "募集中",
  matched: "マッチ済み",
  closed: "終了",
} as const;

export const JOB_STATUS_COLOR: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700",
  open: "bg-green-100 text-green-700",
  matched: "bg-blue-100 text-blue-700",
  closed: "bg-red-100 text-red-700",
};

// マッチングステータス
export const MATCH_STATUS = {
  applied: "応募中",
  approved: "承認済み",
  active: "稼働中",
  ended: "終了",
  cancelled: "キャンセル",
} as const;

// 配送ステータス
export const DELIVERY_STATUS = {
  scheduled: "予定",
  in_progress: "配送中",
  completed: "完了",
  missed: "未実施",
  cancelled: "キャンセル",
} as const;

// 決済ステータス
export const PAYMENT_STATUS = {
  pending: "未払い",
  paid: "支払い済み",
  failed: "失敗",
  refunded: "返金済み",
} as const;

// 通知タイプ
export const NOTIFICATION_TYPES = {
  new_job: "新着案件",
  match_applied: "応募あり",
  match_approved: "承認",
  delivery_reminder: "配送リマインダー",
  review_request: "評価依頼",
  payment: "決済",
} as const;

// 曜日
export const WEEKDAYS = {
  mon: "月",
  tue: "火",
  wed: "水",
  thu: "木",
  fri: "金",
  sat: "土",
  sun: "日",
} as const;

// サイドバーナビゲーション
export const NAV_ITEMS = [
  { href: "/dashboard", label: "ダッシュボード", icon: "LayoutDashboard" },
  { href: "/jobs", label: "案件管理", icon: "Package" },
  { href: "/drivers", label: "ドライバー管理", icon: "Truck" },
  { href: "/tracking", label: "配送トラッキング", icon: "MapPin" },
  { href: "/billing", label: "請求・支払い", icon: "CreditCard" },
  { href: "/messages", label: "メッセージ", icon: "MessageSquare" },
  { href: "/settings", label: "設定", icon: "Settings" },
] as const;
