"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ViewBodyClass() {
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    let view: "parent" | "business" | "demo" = "parent";
    if (pathname.startsWith("/business")) view = "business";
    else if (pathname.startsWith("/demo")) view = "demo";
    document.body.dataset.view = view;
  }, [pathname]);

  return null;
}
