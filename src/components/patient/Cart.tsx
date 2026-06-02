"use client";

/**
 * Client-side cart backed by localStorage, scoped per merchant slug.
 *
 * TGA: only non-prescription / eligible products are ever passed in here.
 * The "Add to cart" button is rendered exclusively on product detail pages
 * where the viewer has already passed the gating check, so prescription
 * items can never be added from the public tier.
 */

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Check,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { SafeImage } from "@/components/patient/SafeImage";

export type CartItem = {
  id: string;
  name: string;
  category: string;
  priceAud: number;
  image?: string;
  qty: number;
};

function storageKey(slug: string) {
  return `clinic_cart_${slug}`;
}

function readCart(slug: string): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(storageKey(slug));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

function writeCart(slug: string, items: CartItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(slug), JSON.stringify(items));
  // Notify same-tab listeners (BottomNav badge, cart page) of the change.
  window.dispatchEvent(new CustomEvent("clinic-cart-change", { detail: { slug } }));
}

/** Shared hook: live cart state for a merchant. */
export function useCart(slug: string) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(readCart(slug));
    const sync = () => setItems(readCart(slug));
    window.addEventListener("clinic-cart-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("clinic-cart-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, [slug]);

  const add = useCallback(
    (item: Omit<CartItem, "qty">, qty = 1) => {
      const current = readCart(slug);
      const existing = current.find((i) => i.id === item.id);
      const next = existing
        ? current.map((i) => (i.id === item.id ? { ...i, qty: i.qty + qty } : i))
        : [...current, { ...item, qty }];
      writeCart(slug, next);
    },
    [slug]
  );

  const setQty = useCallback(
    (id: string, qty: number) => {
      const current = readCart(slug);
      const next =
        qty <= 0
          ? current.filter((i) => i.id !== id)
          : current.map((i) => (i.id === id ? { ...i, qty } : i));
      writeCart(slug, next);
    },
    [slug]
  );

  const remove = useCallback(
    (id: string) => setQty(id, 0),
    [setQty]
  );

  const clear = useCallback(() => writeCart(slug, []), [slug]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.priceAud * i.qty, 0);

  return { items, add, setQty, remove, clear, count, subtotal };
}

// ── Add-to-cart button (product detail) ─────────────────────────────────────
export function AddToCartButton({
  slug,
  item,
  brandColor,
}: {
  slug: string;
  item: Omit<CartItem, "qty">;
  brandColor: string;
}) {
  const { add } = useCart(slug);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(item, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button
      onClick={handleAdd}
      className="h-12 rounded-full flex items-center justify-center gap-2 text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition w-full"
      style={{ background: brandColor }}
    >
      {added ? (
        <>
          <Check className="size-4" strokeWidth={2.4} /> Added
        </>
      ) : (
        <>
          <ShoppingBag className="size-4" strokeWidth={2} /> Add to cart
        </>
      )}
    </button>
  );
}

// ── Cart contents (cart page body) ──────────────────────────────────────────
export function CartContents({
  slug,
  currency,
  cashName,
  brandColor,
  earnRate,
}: {
  slug: string;
  currency: string;
  cashName: string;
  brandColor: string;
  earnRate: number;
}) {
  const { items, setQty, remove, count, subtotal } = useCart(slug);
  const earn = subtotal * earnRate;

  if (count === 0) {
    return (
      <div className="px-5 pt-20 flex flex-col items-center text-center gap-4">
        <div
          className="size-20 rounded-full flex items-center justify-center"
          style={{ background: "var(--blush)", color: brandColor }}
        >
          <ShoppingBag className="size-8" strokeWidth={1.5} />
        </div>
        <div>
          <p className="font-display text-[22px] tracking-[-0.02em]">Your bag is empty</p>
          <p className="text-[13.5px] text-[var(--text-soft)] mt-2 leading-relaxed max-w-[260px]">
            Browse our treatments and skincare to start building your routine.
          </p>
        </div>
        <Link
          href={`/${slug}/shop`}
          className="mt-2 h-12 px-7 rounded-full flex items-center justify-center text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
          style={{ background: brandColor }}
        >
          Explore treatments
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-2 pb-8 flex flex-col gap-3 px-5">
      {items.map((it) => (
        <article
          key={it.id}
          className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-3 flex items-center gap-3.5 shadow-[var(--shadow-card)]"
        >
          <div
            className="size-[64px] rounded-2xl shrink-0 overflow-hidden relative"
            style={{ background: "var(--sand)" }}
          >
            {it.image ? (
              <SafeImage
                src={it.image}
                alt={it.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : null}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[14px] font-semibold leading-tight tracking-tight line-clamp-1">
              {it.name}
            </p>
            <p className="text-[11.5px] text-[var(--text-muted)] mt-0.5">{it.category}</p>
            <p className="font-figures text-[15px] mt-1.5">
              {formatCurrency(it.priceAud, currency)}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <button
              onClick={() => remove(it.id)}
              className="text-[var(--text-muted)] active:scale-90 transition"
              aria-label="Remove"
            >
              <Trash2 className="size-4" strokeWidth={1.7} />
            </button>
            <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-1 h-8">
              <button
                onClick={() => setQty(it.id, it.qty - 1)}
                className="size-6 rounded-full flex items-center justify-center active:scale-90 transition"
                aria-label="Decrease"
              >
                <Minus className="size-3.5" strokeWidth={2} />
              </button>
              <span className="font-figures text-[13px] w-5 text-center">{it.qty}</span>
              <button
                onClick={() => setQty(it.id, it.qty + 1)}
                className="size-6 rounded-full flex items-center justify-center active:scale-90 transition"
                style={{ color: brandColor }}
                aria-label="Increase"
              >
                <Plus className="size-3.5" strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </article>
      ))}

      <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5 mt-2 flex flex-col gap-3 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between text-[13.5px]">
          <span className="text-[var(--text-soft)]">Subtotal</span>
          <span className="font-figures text-[16px]">{formatCurrency(subtotal, currency)}</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="text-[var(--text-muted)]">You&apos;ll earn</span>
          <span style={{ color: brandColor }} className="font-semibold tracking-tight">
            {formatCurrency(earn, currency)} {cashName}
          </span>
        </div>
      </div>

      {/* Sticky checkout bar — sits above the bottom nav */}
      <div className="sticky bottom-0 z-20 -mx-5 mt-2 bg-[var(--surface)] border-t border-[var(--border)] px-5 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)]">
        <Link
          href={`/${slug}/checkout`}
          className="h-14 rounded-full flex items-center justify-between px-6 text-[15px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
          style={{ background: brandColor }}
        >
          <span>Checkout</span>
          <span className="font-figures">{formatCurrency(subtotal, currency)}</span>
        </Link>
      </div>
    </div>
  );
}

// ── Cart icon badge (used in top bars) ──────────────────────────────────────
export function CartBadge({ slug, brandColor }: { slug: string; brandColor: string }) {
  const { count } = useCart(slug);
  return (
    <Link
      href={`/${slug}/cart`}
      className="relative size-10 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center active:scale-95 transition"
      aria-label="Cart"
    >
      <ShoppingBag className="size-4" strokeWidth={1.8} style={{ color: brandColor }} />
      {count > 0 ? (
        <span
          className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-[var(--bg)]"
          style={{ background: brandColor }}
        >
          {count}
        </span>
      ) : null}
    </Link>
  );
}
