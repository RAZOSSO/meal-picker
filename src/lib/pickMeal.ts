import { MEALS, type CategoryFilter, type Meal } from "@/src/data/meals";

export function filterMeals(category: CategoryFilter): Meal[] {
  if (category === "all") return MEALS;
  return MEALS.filter((meal) => meal.category === category);
}

/** Pick a random meal, preferring a different id than `excludeId` when possible. */
export function pickMeal(
  category: CategoryFilter,
  excludeId?: string | null,
): Meal {
  const pool = filterMeals(category);
  if (pool.length === 0) {
    throw new Error("No meals available for category");
  }

  const candidates =
    excludeId && pool.length > 1
      ? pool.filter((meal) => meal.id !== excludeId)
      : pool;

  const index = Math.floor(Math.random() * candidates.length);
  return candidates[index]!;
}
