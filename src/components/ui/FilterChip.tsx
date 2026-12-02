import type { ReactNode } from "react";

/** Pill-shaped toggle used for category filters. `aria-pressed` exposes its state. */
export function FilterChip({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine cursor-pointer ${
        active
          ? "bg-ink text-white shadow-sm"
          : "border border-stone-200/90 bg-surface text-stone-700 hover:border-stone-300 hover:bg-stone-50"
      }`}
    >
      {icon}
      {children}
    </button>
  );
}
