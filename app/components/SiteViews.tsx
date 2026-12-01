"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const formatViews = new Intl.NumberFormat("en");

async function recordView(): Promise<number | null> {
  try {
    const response = await fetch("/api/views", { method: "POST" });
    if (!response.ok) return null;

    const { views } = await response.json();
    return Number.isSafeInteger(views) && views > 0 ? views : null;
  } catch {
    return null;
  }
}

export default function SiteViews() {
  const pathname = usePathname();
  const [views, setViews] = useState<number | null>();
  const latestRequest = useRef<{ pathname: string; result: Promise<number | null> } | null>(null);

  useEffect(() => {
    if (latestRequest.current?.pathname !== pathname) {
      latestRequest.current = { pathname, result: recordView() };
    }

    let active = true;
    void latestRequest.current.result.then((count) => {
      if (active) setViews(count);
    });

    return () => { active = false; };
  }, [pathname]);

  return (
    <p className="bits-site-views" role="status">
      {views === undefined ? "Site views —" : views === null ? "Site views unavailable" : (
        <><strong>{formatViews.format(views)}</strong> site {views === 1 ? "view" : "views"}</>
      )}
    </p>
  );
}
