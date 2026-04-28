"use client";

import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ForeverMark } from "./ForeverMark";

export function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const isBiz = pathname.startsWith("/business");

  return (
    <footer
      className={clsx(
        "border-t mt-24",
        isBiz
          ? "border-biz-border bg-biz-depth text-biz-ink-soft"
          : "border-[rgba(28,23,20,0.08)] bg-linen text-ink-soft"
      )}
    >
      <div className="container-page py-12 grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <ForeverMark variant={isBiz ? "business" : "parent"} size="sm" />
          <p className="mt-4 text-sm max-w-xs">
            Home insurance built around school communities. Every policy funds your school PTA.
          </p>
          <p className="mt-4 text-xs">
            Forever is a concept brand. This site is an investor demo. Not a regulated product.
          </p>
        </div>
        <div>
          <p className="eyebrow eyebrow-soft">For parents</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>How Forever works</li>
            <li>Find your school PTA</li>
            <li>Refer another parent</li>
            <li>Help before crisis</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow eyebrow-soft">For insurers &amp; partners</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>Investor pack</li>
            <li>The 60% COR thesis</li>
            <li>MGA capacity</li>
            <li>hugo@aioptimist.org</li>
          </ul>
        </div>
      </div>
      <div
        className={clsx(
          "border-t py-5",
          isBiz ? "border-biz-border" : "border-[rgba(28,23,20,0.06)]"
        )}
      >
        <div className="container-page flex flex-wrap items-center justify-between gap-3 text-xs">
          <span>&copy; {new Date().getFullYear()} Forever. A concept by AI Optimist.</span>
          <span>Forever together.</span>
        </div>
      </div>
    </footer>
  );
}
