"use client";

type PickButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
};

export default function PickButton({
  label,
  onClick,
  disabled = false,
  variant = "primary",
}: PickButtonProps) {
  const base =
    "min-h-14 w-full rounded-2xl px-6 text-lg font-bold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

  const styles =
    variant === "primary"
      ? "bg-orange-500 text-white shadow-md shadow-orange-200 hover:bg-orange-600"
      : "bg-white text-orange-600 ring-2 ring-orange-300 hover:bg-orange-50";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles}`}
    >
      {label}
    </button>
  );
}
