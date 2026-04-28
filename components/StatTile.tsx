import clsx from "clsx";

interface StatTileProps {
  value: string;
  label: string;
  meta?: string;
  variant?: "light" | "dark";
  emphasis?: "clay" | "sage" | "lime" | "lavender" | "alert" | "ink";
}

const EMPHASIS: Record<NonNullable<StatTileProps["emphasis"]>, string> = {
  clay: "text-clay",
  sage: "text-sage",
  lime: "text-biz-lime",
  lavender: "text-biz-lavender",
  alert: "text-biz-alert",
  ink: "text-ink",
};

export function StatTile({
  value,
  label,
  meta,
  variant = "light",
  emphasis = "clay",
}: StatTileProps) {
  return (
    <div className={clsx(variant === "light" ? "stat-tile" : "stat-tile-dark")}>
      {meta && (
        <span
          className={clsx(
            "inline-block text-[0.6875rem] font-semibold uppercase tracking-[0.14em] mb-2",
            variant === "light" ? "text-ink-soft" : "text-biz-ink-soft"
          )}
        >
          {meta}
        </span>
      )}
      <div
        className={clsx(
          "font-display font-bold leading-none",
          EMPHASIS[emphasis]
        )}
        style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.5rem)" }}
      >
        {value}
      </div>
      <p
        className={clsx(
          "mt-2 text-sm leading-snug",
          variant === "light" ? "text-ink-soft" : "text-biz-ink-soft"
        )}
      >
        {label}
      </p>
    </div>
  );
}
