import clsx from "clsx";

interface ForeverMarkProps {
  variant?: "parent" | "business";
  size?: "sm" | "md";
}

export function ForeverMark({ variant = "parent", size = "md" }: ForeverMarkProps) {
  const isBiz = variant === "business";
  const wordSize = size === "sm" ? "text-xl" : "text-2xl";
  const badgeSize = size === "sm" ? "h-7 w-7" : "h-9 w-9";

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={clsx(
          "relative flex items-center justify-center rounded-full",
          badgeSize,
          isBiz ? "bg-biz-lime" : "bg-clay"
        )}
        aria-hidden
      >
        {/* Stylised house with mortarboard */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"}
          aria-hidden
        >
          <path
            d="M5 21V11l7-5 7 5v10h-5v-6h-4v6H5z"
            stroke={isBiz ? "#0D1A2E" : "white"}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M3 8.5l9-3 9 3-9 2.5-9-2.5z"
            fill={isBiz ? "#0D1A2E" : "white"}
            opacity="0.85"
          />
        </svg>
      </div>
      <span
        className={clsx(
          "font-display font-semibold tracking-tight",
          wordSize,
          isBiz ? "text-biz-ink" : "text-ink"
        )}
        style={{ fontVariationSettings: "'opsz' 144" }}
      >
        Forever
      </span>
    </div>
  );
}
