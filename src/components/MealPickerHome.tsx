"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import CategoryTabs from "@/src/components/CategoryTabs";
import FavoriteButton from "@/src/components/FavoriteButton";
import MealResult from "@/src/components/MealResult";
import PickButton from "@/src/components/PickButton";
import type { CategoryFilter, Meal } from "@/src/data/meals";
import { useFavorites } from "@/src/hooks/useFavorites";
import { filterMeals, pickMeal } from "@/src/lib/pickMeal";

const SPIN_DURATION_MS = 500;
const SPIN_TICK_MS = 50;

export default function MealPickerHome() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [meal, setMeal] = useState<Meal | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinningName, setSpinningName] = useState<string | null>(null);
  const spinTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { isFavorite, toggleFavorite } = useFavorites();

  const clearSpinTimer = useCallback(() => {
    if (spinTimerRef.current) {
      clearInterval(spinTimerRef.current);
      spinTimerRef.current = null;
    }
  }, []);

  const runPick = useCallback(() => {
    if (isSpinning) return;

    const pool = filterMeals(category);
    const next = pickMeal(category, meal?.id);
    setIsSpinning(true);
    setSpinningName(pool[0]?.name ?? "…");

    clearSpinTimer();
    spinTimerRef.current = setInterval(() => {
      const tick = pool[Math.floor(Math.random() * pool.length)];
      if (tick) setSpinningName(tick.name);
    }, SPIN_TICK_MS);

    window.setTimeout(() => {
      clearSpinTimer();
      setMeal(next);
      setSpinningName(null);
      setIsSpinning(false);
    }, SPIN_DURATION_MS);
  }, [category, clearSpinTimer, isSpinning, meal?.id]);

  const handleCategoryChange = (value: CategoryFilter) => {
    if (isSpinning) return;
    setCategory(value);
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
      <header className="mb-5 text-center">
        <p className="text-sm font-semibold tracking-wide text-orange-600">
          ランダム献立メーカー
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-stone-800">
          Meal Picker
        </h1>
      </header>

      <CategoryTabs
        value={category}
        onChange={handleCategoryChange}
        disabled={isSpinning}
      />

      <MealResult
        meal={meal}
        spinningName={spinningName}
        isSpinning={isSpinning}
      />

      <div className="mt-auto space-y-3 pt-6">
        {!meal ? (
          <PickButton
            label="今日のご飯を決める"
            onClick={runPick}
            disabled={isSpinning}
          />
        ) : (
          <div className="flex gap-3">
            <div className="flex-1">
              <PickButton
                label="別の献立にする"
                onClick={runPick}
                disabled={isSpinning}
                variant="secondary"
              />
            </div>
            <FavoriteButton
              isFavorite={isFavorite(meal.id)}
              onToggle={() => toggleFavorite(meal.id)}
              disabled={isSpinning}
            />
          </div>
        )}

        <Link
          href="/favorites"
          className="flex min-h-12 items-center justify-center text-sm font-semibold text-stone-600 underline-offset-4 hover:text-orange-600 hover:underline"
        >
          お気に入り一覧を見る
        </Link>
      </div>
    </div>
  );
}
