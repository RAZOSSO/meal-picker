"use client";

import Link from "next/link";
import FavoriteList from "@/src/components/FavoriteList";
import { getMealById } from "@/src/data/meals";
import { useFavorites } from "@/src/hooks/useFavorites";

export default function FavoritesPage() {
  const { favoriteIds, removeFavorite } = useFavorites();

  const meals = favoriteIds
    .map((id) => getMealById(id))
    .filter((meal): meal is NonNullable<typeof meal> => Boolean(meal));

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
      <header className="mb-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-orange-600 hover:underline"
        >
          ← トップへ戻る
        </Link>
        <h1 className="mt-3 text-2xl font-extrabold text-stone-800">
          お気に入り一覧
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          {meals.length > 0
            ? `${meals.length}件保存中`
            : "保存した献立がここに表示されます"}
        </p>
      </header>

      <div className="flex flex-1 flex-col">
        <FavoriteList meals={meals} onRemove={removeFavorite} />
      </div>
    </div>
  );
}
