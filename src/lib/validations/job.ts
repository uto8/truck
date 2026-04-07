import { z } from "zod";

export const jobRouteSchema = z.object({
  title: z.string().min(1, "案件タイトルを入力してください"),
  description: z.string().optional(),
  originAddress: z.string().min(1, "集荷先住所を入力してください"),
  originLat: z.number().optional(),
  originLng: z.number().optional(),
  destAddress: z.string().min(1, "配送先住所を入力してください"),
  destLat: z.number().optional(),
  destLng: z.number().optional(),
  distanceKm: z.number().optional(),
});

export const jobConditionsSchema = z.object({
  vehicleType: z.enum(["light", "1t", "2t", "4t", "10t"], {
    message: "車種を選択してください",
  }),
  cargoType: z.enum(["normal", "refrigerated", "frozen", "precision"], {
    message: "荷物種別を選択してください",
  }),
});

export const jobScheduleSchema = z.object({
  frequency: z.enum(["weekly", "biweekly", "monthly"]),
  days: z.array(z.string()).min(1, "曜日を1つ以上選択してください"),
  timeSlotStart: z.string().min(1, "開始時間を入力してください"),
  timeSlotEnd: z.string().min(1, "終了時間を入力してください"),
  startDate: z.string().min(1, "開始日を入力してください"),
});

export const jobRewardSchema = z.object({
  rewardPerTrip: z.number().min(1, "報酬額を入力してください"),
  contractMonths: z.number().min(1).max(24).default(3),
});

export type JobRouteInput = z.infer<typeof jobRouteSchema>;
export type JobConditionsInput = z.infer<typeof jobConditionsSchema>;
export type JobScheduleInput = z.infer<typeof jobScheduleSchema>;
export type JobRewardInput = z.infer<typeof jobRewardSchema>;
