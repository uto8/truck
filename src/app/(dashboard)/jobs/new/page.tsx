"use client";

import { useState, useTransition } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { StepRoute } from "@/components/jobs/job-form/step-route";
import { StepConditions } from "@/components/jobs/job-form/step-conditions";
import { StepSchedule } from "@/components/jobs/job-form/step-schedule";
import { StepReward } from "@/components/jobs/job-form/step-reward";
import { StepConfirm } from "@/components/jobs/job-form/step-confirm";
import { createJob } from "@/actions/jobs";
import { toast } from "sonner";

const STEPS = ["ルート", "条件", "スケジュール", "報酬", "確認"];

export default function NewJobPage() {
  const [step, setStep] = useState(0);
  const [pending, startTransition] = useTransition();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    originAddress: "",
    destAddress: "",
    vehicleType: "",
    cargoType: "",
    frequency: "weekly",
    days: [] as string[],
    timeSlotStart: "",
    timeSlotEnd: "",
    startDate: "",
    rewardPerTrip: 0,
    contractMonths: 3,
  });

  const update = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleSubmit = () => {
    startTransition(async () => {
      const result = await createJob({
        title: formData.title,
        description: formData.description || undefined,
        originAddress: formData.originAddress,
        destAddress: formData.destAddress,
        vehicleType: formData.vehicleType,
        cargoType: formData.cargoType,
        schedule: {
          frequency: formData.frequency,
          days: formData.days,
          time_slot: {
            start: formData.timeSlotStart,
            end: formData.timeSlotEnd,
          },
          start_date: formData.startDate,
        },
        rewardPerTrip: formData.rewardPerTrip,
        contractMonths: formData.contractMonths,
      });
      if (result?.error) {
        toast.error(result.error);
      }
    });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">新規案件作成</h1>

      {/* ステップインジケーター */}
      <div className="flex items-center gap-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                i <= step
                  ? "bg-[#0081e8] text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {i + 1}
            </div>
            <span
              className={`text-sm hidden sm:inline ${
                i <= step ? "text-[#0081e8] font-medium" : "text-gray-400"
              }`}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={`h-0.5 w-4 sm:w-8 ${
                  i < step ? "bg-[#0081e8]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          {step === 0 && (
            <StepRoute
              data={formData}
              onChange={update}
              onNext={() => setStep(1)}
            />
          )}
          {step === 1 && (
            <StepConditions
              data={formData}
              onChange={update}
              onNext={() => setStep(2)}
              onBack={() => setStep(0)}
            />
          )}
          {step === 2 && (
            <StepSchedule
              data={formData}
              onChange={update}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepReward
              data={formData}
              onChange={update}
              onNext={() => setStep(4)}
              onBack={() => setStep(2)}
            />
          )}
          {step === 4 && (
            <StepConfirm
              data={formData}
              onSubmit={handleSubmit}
              onBack={() => setStep(3)}
              pending={pending}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
