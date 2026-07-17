"use client";

import {
  CATEGORY_LABELS,
  type CategoryFilter,
} from "@/src/data/meals";

const FILTERS: CategoryFilter[] = ["all", "washoku", "yoshoku", "chuka"];

type CategoryTabsProps = {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
  disabled?: boolean;
};

export default function CategoryTabs({
  value,
  onChange,
  disabled = false,
}: CategoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="カテゴリー"
      className="flex w-full gap-2 overflow-x-auto pb-1"
    >
      {FILTERS.map((filter) => {
        const selected = value === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={disabled}
            onClick={() => onChange(filter)}
            className={[
              "min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition",
              selected
                ? "bg-orange-500 text-white shadow-sm"
                : "bg-white/80 text-stone-700 ring-1 ring-stone-200 hover:bg-orange-50",
              disabled ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            {CATEGORY_LABELS[filter]}
          </button>
        );
      })}
    </div>
  );
}
