// ドライバー能力評価（5軸）
// score は 0〜5 の小数1桁で表現する

export type RatingAxisKey =
  | "punctuality" // 時間遵守
  | "handling" // 荷扱い
  | "manner" // マナー
  | "communication" // コミュニケーション
  | "safety"; // 安全運転

export interface RatingAxis {
  key: RatingAxisKey;
  label: string;
  value: number; // 0〜5
}

export interface DriverRating {
  driver_id: string;
  axes: RatingAxis[];
  overall: number; // 平均スコア
  sample_size: number; // 集計対象の配送数
}

const buildAxes = (values: Record<RatingAxisKey, number>): RatingAxis[] => [
  { key: "punctuality", label: "時間遵守", value: values.punctuality },
  { key: "handling", label: "荷扱い", value: values.handling },
  { key: "manner", label: "マナー", value: values.manner },
  { key: "communication", label: "コミュニケーション", value: values.communication },
  { key: "safety", label: "安全運転", value: values.safety },
];

const withOverall = (
  driver_id: string,
  values: Record<RatingAxisKey, number>,
  sample_size: number,
): DriverRating => {
  const axes = buildAxes(values);
  const overall =
    Math.round((axes.reduce((sum, a) => sum + a.value, 0) / axes.length) * 10) / 10;
  return { driver_id, axes, overall, sample_size };
};

export const mockDriverRatings: Record<string, DriverRating> = {
  "user-driver-001": withOverall(
    "user-driver-001",
    { punctuality: 4.9, handling: 4.7, manner: 4.8, communication: 4.6, safety: 5.0 },
    45,
  ),
  "user-driver-002": withOverall(
    "user-driver-002",
    { punctuality: 4.5, handling: 4.8, manner: 4.7, communication: 4.4, safety: 4.6 },
    30,
  ),
  "user-driver-003": withOverall(
    "user-driver-003",
    { punctuality: 4.0, handling: 4.3, manner: 4.5, communication: 4.1, safety: 4.2 },
    8,
  ),
};

export const getDriverRating = (driver_id: string): DriverRating | null =>
  mockDriverRatings[driver_id] ?? null;
