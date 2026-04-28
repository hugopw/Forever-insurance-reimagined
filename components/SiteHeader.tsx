"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ForeverMark } from "./ForeverMark";
import { ViewSwitcher } from "./ViewSwitcher";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const isBiz = pathname.startsWith("/business");

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 backdrop-blur-md border-b transition-colors",
        isBiz
          ? "bg-biz-depth/85 border-biz-border"
          : "bg-parchment/80 border-[rgba(28,23,20,0.06)]"
      )}
    >
      <div className="container-page flex items-center justify-between gap-4 py-3.5">
        <Link href="/" aria-label="Forever home" className="shrink-0">
          <ForeverMark variant={isBiz ? "business" : "parent"} size="md" />
        </Link>
        <ViewSwitcher />
      </div>
    </header>
  );
}
