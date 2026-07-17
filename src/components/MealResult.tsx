"use client";

import type { Meal } from "@/src/data/meals";
import { CATEGORY_LABELS } from "@/src/data/meals";

type MealResultProps = {
  meal: Meal | null;
  spinningName: string | null;
  isSpinning: boolean;
};

export default function MealResult({
  meal,
  spinningName,
  isSpinning,
}: MealResultProps) {
  if (!meal && !isSpinning) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <p className="text-6xl" aria-hidden>
          🍽️
        </p>
        <p className="mt-4 text-lg font-semibold text-stone-700">
          今日のご飯、決めよう
        </p>
        <p className="mt-2 max-w-xs text-sm text-stone-500">
          下のボタンを押すと、ランダムに献立を提案します
        </p>
      </div>
    );
  }

  const displayName = isSpinning ? spinningName ?? "…" : meal!.name;
  const displayEmoji = isSpinning ? "🎲" : meal!.emoji;

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      <div
        className={[
          "flex w-full max-w-sm flex-col items-center rounded-3xl bg-white/90 px-6 py-10 shadow-lg shadow-orange-100/80 ring-1 ring-orange-100",
          isSpinning ? "animate-pulse" : "animate-[result-pop_0.35s_ease-out]",
        ].join(" ")}
      >
        <span className="text-7xl leading-none" aria-hidden>
          {displayEmoji}
        </span>
        <p
          className={[
            "mt-6 min-h-[2.5rem] text-2xl font-extrabold tracking-tight text-stone-800",
            isSpinning ? "text-orange-500" : "",
          ].join(" ")}
          aria-live="polite"
        >
          {displayName}
        </p>
        {!isSpinning && meal && (
          <p className="mt-2 text-sm font-medium text-orange-600">
            {CATEGORY_LABELS[meal.category]}
          </p>
        )}
        {isSpinning && (
          <p className="mt-3 text-sm text-stone-400">抽選中…</p>
        )}
      </div>
    </div>
  );
}
