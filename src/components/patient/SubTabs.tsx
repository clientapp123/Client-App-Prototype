"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { cn } from "@/lib/utils";

type Tab = { segment: string; label: string };

/**
 * Segmented sub-navigation for "page within page" hubs.
 * Highlights the active child route segment.
 */
export function SubTabs({ base, tabs }: { base: string; tabs: Tab[] }) {
  const active = useSelectedLayoutSegment();
  return (
    <div className="px-5 pt-3 pb-1 sticky top-14 z-10 bg-[var(--bg)]/85 backdrop-blur-xl">
      <div
        className="grid gap-1 p-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)]"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
      >
        {tabs.map((t) => {
          const isActive = active === t.segment;
          return (
            <Link
              key={t.segment}
              href={`${base}/${t.segment}`}
              className={cn(
                "h-9 rounded-xl flex items-center justify-center text-[13px] tracking-tight transition",
                isActive
                  ? "bg-[var(--brand)] text-[var(--brand-fg)] font-semibold shadow-sm"
                  : "text-[var(--text-muted)] font-medium"
              )}
            >
              {t.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
