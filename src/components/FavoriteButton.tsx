"use client";

type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggle: () => void;
  disabled?: boolean;
};

export default function FavoriteButton({
  isFavorite,
  onToggle,
  disabled = false,
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "お気に入りを解除" : "お気に入りに追加"}
      className={[
        "flex min-h-14 min-w-14 items-center justify-center rounded-2xl text-2xl transition active:scale-[0.96]",
        isFavorite
          ? "bg-rose-500 text-white shadow-md shadow-rose-200"
          : "bg-white text-rose-500 ring-2 ring-rose-200 hover:bg-rose-50",
        disabled ? "cursor-not-allowed opacity-60" : "",
      ].join(" ")}
    >
      {isFavorite ? "♥" : "♡"}
    </button>
  );
}
