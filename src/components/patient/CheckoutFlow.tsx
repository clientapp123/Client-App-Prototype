"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, Check, ShieldCheck, Sparkles } from "lucide-react";
import { useCart } from "@/components/patient/Cart";
import { SafeImage } from "@/components/patient/SafeImage";
import { formatCurrency } from "@/lib/utils";

const KLARNA_PINK = "#FFB3C7";

export function CheckoutFlow({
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
  const { items, subtotal, count, clear } = useCart(slug);
  const [status, setStatus] = useState<"idle" | "processing" | "succeeded">("idle");
  const [method, setMethod] = useState<"card" | "klarna">("card");
  const earn = subtotal * earnRate;

  async function pay() {
    setStatus("processing");
    await new Promise((r) => setTimeout(r, 1400));
    clear();
    setStatus("succeeded");
  }

  if (status === "succeeded") {
    return (
      <div className="px-5 pt-16 flex flex-col items-center text-center gap-5">
        <div
          className="size-20 rounded-full flex items-center justify-center text-white"
          style={{ background: brandColor }}
        >
          <Check className="size-9" strokeWidth={2.4} />
        </div>
        <div>
          <p className="font-display text-[26px] tracking-[-0.02em]">Payment confirmed (demo)</p>
          <p className="text-[14px] text-[var(--text-soft)] mt-2 leading-relaxed max-w-[280px] mx-auto">
            Receipt on its way. You earned{" "}
            <span className="font-semibold" style={{ color: brandColor }}>
              {formatCurrency(earn, currency)} {cashName}
            </span>{" "}
            on this order.
          </p>
        </div>
        <div className="flex flex-col gap-3 w-full mt-3">
          <Link
            href={`/${slug}/rewards`}
            className="h-12 rounded-full flex items-center justify-center gap-2 text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
            style={{ background: brandColor }}
          >
            <Sparkles className="size-4" strokeWidth={2} /> View my rewards
          </Link>
          <Link
            href={`/${slug}/shop`}
            className="h-12 rounded-full flex items-center justify-center text-[14px] font-semibold tracking-tight bg-[var(--surface)] border border-[var(--border)] active:scale-[0.98] transition"
          >
            Keep shopping
          </Link>
        </div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="px-5 pt-20 flex flex-col items-center text-center gap-4">
        <p className="font-display text-[22px] tracking-[-0.02em]">Nothing to check out</p>
        <Link
          href={`/${slug}/shop`}
          className="h-12 px-7 rounded-full flex items-center justify-center text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
          style={{ background: brandColor }}
        >
          Browse treatments
        </Link>
      </div>
    );
  }

  return (
    <div className="px-5 pt-2 pb-8 flex flex-col gap-6">
      {/* Order summary */}
      <section>
        <p className="label text-[var(--text-muted)] mb-3">Order summary</p>
        <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden shadow-[var(--shadow-card)]">
          {items.map((it) => (
            <div key={it.id} className="p-4 flex items-center gap-3">
              <div
                className="size-12 rounded-xl shrink-0 overflow-hidden relative"
                style={{ background: "var(--sand)" }}
              >
                {it.image ? (
                  <SafeImage src={it.image} alt={it.name} className="absolute inset-0 w-full h-full object-cover" />
                ) : null}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-semibold leading-tight tracking-tight line-clamp-1">
                  {it.name}
                </p>
                <p className="text-[11.5px] text-[var(--text-muted)] mt-0.5">Qty {it.qty}</p>
              </div>
              <p className="font-figures text-[14px]">
                {formatCurrency(it.priceAud * it.qty, currency)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment method */}
      <section>
        <p className="label text-[var(--text-muted)] mb-3">Payment method</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setMethod("card")}
            className="h-12 rounded-full flex items-center justify-center gap-2 text-[13px] font-semibold tracking-tight border transition active:scale-[0.98]"
            style={{
              borderColor: method === "card" ? brandColor : "var(--border)",
              background: method === "card" ? "var(--blush)" : "var(--surface)",
              color: method === "card" ? brandColor : "var(--text-soft)",
            }}
          >
            <CreditCard className="size-4" strokeWidth={1.9} /> Card
          </button>
          <button
            onClick={() => setMethod("klarna")}
            className="h-12 rounded-full flex items-center justify-center gap-2 text-[13px] font-semibold tracking-tight border transition active:scale-[0.98]"
            style={{
              borderColor: method === "klarna" ? "#111" : "var(--border)",
              background: method === "klarna" ? KLARNA_PINK : "var(--surface)",
              color: "#111",
            }}
          >
            Klarna
          </button>
        </div>
        {method === "card" ? (
          <div className="mt-3 h-12 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 flex items-center gap-3 text-[13px] text-[var(--text-muted)]">
            <CreditCard className="size-4" strokeWidth={1.8} />
            4242 4242 4242 4242 · 12/29 · 123
          </div>
        ) : (
          <p className="mt-3 text-[12.5px] text-[var(--text-soft)] leading-relaxed px-1">
            4 interest-free payments of{" "}
            <span className="font-semibold">{formatCurrency(subtotal / 4, currency)}</span>. No late fees.
          </p>
        )}
      </section>

      {/* Totals */}
      <section className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5 flex flex-col gap-2.5 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between text-[13.5px]">
          <span className="text-[var(--text-soft)]">Subtotal</span>
          <span className="font-figures text-[16px]">{formatCurrency(subtotal, currency)}</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="text-[var(--text-muted)]">Rewards earned</span>
          <span style={{ color: brandColor }} className="font-semibold tracking-tight">
            +{formatCurrency(earn, currency)} {cashName}
          </span>
        </div>
      </section>

      <p className="flex items-center gap-2 text-[11.5px] text-[var(--text-muted)] justify-center">
        <ShieldCheck className="size-3.5" strokeWidth={1.7} /> Demo checkout — no real payment is processed.
      </p>

      {/* Sticky pay bar — sits above the bottom nav, always tappable */}
      <div className="sticky bottom-0 z-20 -mx-5 mt-2 bg-[var(--surface)] border-t border-[var(--border)] px-5 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)]">
        <button
          onClick={pay}
          disabled={status === "processing"}
          className="h-14 w-full rounded-full flex items-center justify-center gap-2 text-[15px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition disabled:opacity-70"
          style={{ background: brandColor }}
        >
          {status === "processing"
            ? "Processing…"
            : `Pay ${formatCurrency(subtotal, currency)}`}
        </button>
      </div>
    </div>
  );
}
