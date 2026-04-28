"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const VIEWS = [
  { label: "Parents", href: "/" },
  { label: "Insurers", href: "/business" },
  { label: "Demo", href: "/demo" },
] as const;

export function ViewSwitcher() {
  const pathname = usePathname() ?? "/";
  const isBiz = pathname.startsWith("/business");

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div
      role="tablist"
      aria-label="Switch view"
      className={clsx(
        "inline-flex items-center gap-0.5 rounded-full p-1 border transition-colors",
        isBiz
          ? "bg-biz-surface border-biz-border"
          : "bg-linen border-[rgba(28,23,20,0.10)]"
      )}
    >
      {VIEWS.map((v) => {
        const active = isActive(v.href);
        return (
          <Link
            key={v.href}
            href={v.href}
            role="tab"
            aria-selected={active}
            className={clsx(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
              active && !isBiz && "bg-clay text-white font-semibold shadow-sm",
              active && isBiz && "bg-biz-lime text-biz-depth font-semibold shadow-sm",
              !active && !isBiz && "text-ink-soft hover:text-ink",
              !active && isBiz && "text-biz-ink-soft hover:text-biz-ink"
            )}
          >
            {v.label}
          </Link>
        );
      })}
    </div>
  );
}
