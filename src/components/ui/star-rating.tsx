"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  size?: number;
  max?: number;
  disabled?: boolean;
}

export function StarRating({
  value,
  onChange,
  size = 24,
  max = 5,
  disabled = false,
}: StarRatingProps) {
  const [hover, setHover] = useState<number | null>(null);
  const displayValue = hover ?? value;

  return (
    <div
      className="inline-flex items-center gap-1"
      onMouseLeave={() => setHover(null)}
      role="radiogroup"
      aria-label="評価"
    >
      {Array.from({ length: max }, (_, i) => {
        const starValue = i + 1;
        const filled = starValue <= displayValue;
        return (
          <button
            key={starValue}
            type="button"
            disabled={disabled}
            onMouseEnter={() => !disabled && setHover(starValue)}
            onClick={() => !disabled && onChange(starValue)}
            className={cn(
              "rounded p-0.5 transition-transform",
              !disabled && "hover:scale-110 cursor-pointer",
              disabled && "cursor-not-allowed"
            )}
            aria-label={`${starValue}点`}
            aria-checked={value === starValue}
            role="radio"
          >
            <Star
              style={{ width: size, height: size }}
              className={cn(
                "transition-colors",
                filled
                  ? "text-yellow-500 fill-yellow-500"
                  : "text-gray-300"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
