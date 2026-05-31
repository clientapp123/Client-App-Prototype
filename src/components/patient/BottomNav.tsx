"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Sparkles, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "", icon: Home, label: "Home" },
  { href: "/shop", icon: ShoppingBag, label: "Shop" },
  { href: "/booking", icon: Calendar, label: "Book" },
  { href: "/rewards", icon: Sparkles, label: "Rewards" },
  { href: "/account", icon: User, label: "You" },
];

export function BottomNav({ slug }: { slug: string }) {
  const pathname = usePathname();
  const base = `/${slug}`;
  return (
    <nav className="sticky bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur border-t border-[var(--border)] safe-bottom">
      <ul className="grid grid-cols-5 px-2 pt-1.5 pb-1.5">
        {items.map(({ href, icon: Icon, label }) => {
          const fullHref = base + href;
          const active = href === "" ? pathname === base : pathname.startsWith(fullHref);
          return (
            <li key={href} className="flex items-center justify-center">
              <Link
                href={fullHref}
                className={cn(
                  "flex flex-col items-center gap-1 py-1.5 px-2 rounded-lg transition w-full",
                  active ? "text-[var(--brand)]" : "text-[var(--text-muted)]"
                )}
              >
                <Icon
                  className={cn("size-5", active && "stroke-[2.4]")}
                  strokeWidth={active ? 2.4 : 1.8}
                />
                <span className="text-[10px] font-medium leading-none">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
