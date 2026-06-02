"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, ScanLine, Gift, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = {
  href: string;
  icon: typeof Home;
  label: string;
  /** When true, render in a brand-coloured circle, larger than the others. */
  prominent?: boolean;
  /** Show a tiny dot indicator on this tab (e.g. unclaimed reward). */
  badge?: boolean;
};

const buildItems = (showRewardBadge: boolean): Item[] => [
  { href: "", icon: Home, label: "Home" },
  { href: "/shop", icon: ShoppingBag, label: "Shop" },
  { href: "/scan", icon: ScanLine, label: "Scan", prominent: true },
  { href: "/rewards", icon: Gift, label: "Rewards", badge: showRewardBadge },
  { href: "/account", icon: User, label: "Profile" },
];

export function BottomNav({
  slug,
  showRewardBadge = false,
}: {
  slug: string;
  showRewardBadge?: boolean;
}) {
  const pathname = usePathname();
  const base = `/${slug}`;
  const items = buildItems(showRewardBadge);

  return (
    <nav className="sticky bottom-0 left-0 right-0 z-30 bg-[var(--surface)]/95 backdrop-blur-xl border-t border-[var(--border)] safe-bottom">
      <ul className="grid grid-cols-5 px-2 pt-2 pb-2">
        {items.map(({ href, icon: Icon, label, prominent, badge }) => {
          const fullHref = base + href;
          const active = href === "" ? pathname === base : pathname.startsWith(fullHref);

          if (prominent) {
            return (
              <li key={href} className="flex items-center justify-center">
                <Link
                  href={fullHref}
                  className="group flex flex-col items-center gap-1 py-0.5 w-full -mt-5"
                  aria-label={label}
                >
                  <span
                    className="size-14 rounded-full flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(0,0,0,0.3)] ring-4 ring-[var(--surface)] transition text-white"
                    style={{ background: "var(--brand)" }}
                  >
                    <Icon className="size-6" strokeWidth={2} />
                  </span>
                  <span
                    className={cn(
                      "text-[10px] leading-none tracking-wide mt-1",
                      active ? "font-semibold text-[var(--brand)]" : "font-medium text-[var(--text-muted)]"
                    )}
                  >
                    {label}
                  </span>
                </Link>
              </li>
            );
          }

          return (
            <li key={href} className="flex items-center justify-center">
              <Link
                href={fullHref}
                className={cn(
                  "group flex flex-col items-center gap-1 py-1.5 px-2 rounded-lg w-full transition",
                  active ? "text-[var(--brand)]" : "text-[var(--text-muted)]"
                )}
              >
                <span className="relative h-7 px-3 rounded-full flex items-center justify-center">
                  <Icon className="size-[20px]" strokeWidth={active ? 2.2 : 1.7} />
                  {badge ? (
                    <span
                      className="absolute top-0 right-1 size-[7px] rounded-full ring-2 ring-[var(--surface)]"
                      style={{ background: "var(--brand)" }}
                    />
                  ) : null}
                </span>
                <span
                  className={cn(
                    "text-[10px] leading-none tracking-wide",
                    active ? "font-semibold text-[var(--brand)]" : "font-medium"
                  )}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
