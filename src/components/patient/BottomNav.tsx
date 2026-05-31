"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Sparkles, CalendarDays, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "", icon: Home, label: "Home" },
  { href: "/shop", icon: ShoppingBag, label: "Shop" },
  { href: "/booking", icon: CalendarDays, label: "Book" },
  { href: "/rewards", icon: Sparkles, label: "Cash" },
  { href: "/account", icon: User, label: "You" },
];

export function BottomNav({ slug }: { slug: string }) {
  const pathname = usePathname();
  const base = `/${slug}`;
  return (
    <nav className="sticky bottom-0 left-0 right-0 z-30 bg-[var(--bg)]/90 backdrop-blur-xl border-t border-[var(--border)] safe-bottom">
      <ul className="grid grid-cols-5 px-2 pt-2 pb-2">
        {items.map(({ href, icon: Icon, label }) => {
          const fullHref = base + href;
          const active = href === "" ? pathname === base : pathname.startsWith(fullHref);
          return (
            <li key={href} className="flex items-center justify-center">
              <Link
                href={fullHref}
                className={cn(
                  "group flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg w-full transition",
                  active ? "text-[var(--brand)]" : "text-[var(--text-muted)]"
                )}
              >
                <span className={cn(
                  "h-7 px-3 rounded-full flex items-center justify-center transition",
                  active && "bg-[var(--brand)]/10"
                )}>
                  <Icon
                    className="size-[18px]"
                    strokeWidth={active ? 2.2 : 1.6}
                  />
                </span>
                <span className={cn(
                  "text-[10px] leading-none tracking-wide",
                  active ? "font-semibold text-[var(--brand)]" : "font-medium"
                )}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
