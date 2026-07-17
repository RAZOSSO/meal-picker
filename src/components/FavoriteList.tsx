"use client";

import Link from "next/link";
import { CATEGORY_LABELS, type Meal } from "@/src/data/meals";

type FavoriteListProps = {
  meals: Meal[];
  onRemove: (id: string) => void;
};

export default function FavoriteList({ meals, onRemove }: FavoriteListProps) {
  if (meals.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="text-5xl" aria-hidden>
          🤍
        </p>
        <p className="mt-4 text-lg font-semibold text-stone-700">
          まだお気に入りがありません
        </p>
        <p className="mt-2 text-sm text-stone-500">
          抽選結果の ♡ を押すと、ここに保存されます
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-2xl bg-orange-500 px-6 font-bold text-white shadow-md shadow-orange-200"
        >
          抽選画面へ
        </Link>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {meals.map((meal) => (
        <li
          key={meal.id}
          className="flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-sm ring-1 ring-orange-100"
        >
          <span className="text-3xl" aria-hidden>
            {meal.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold text-stone-800">{meal.name}</p>
            <p className="text-xs font-medium text-orange-600">
              {CATEGORY_LABELS[meal.category]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRemove(meal.id)}
            className="min-h-11 shrink-0 rounded-xl px-3 text-sm font-semibold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50"
            aria-label={`${meal.name}をお気に入りから解除`}
          >
            解除
          </button>
        </li>
      ))}
    </ul>
  );
}
