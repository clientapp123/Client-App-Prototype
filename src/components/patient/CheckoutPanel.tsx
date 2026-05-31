"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, CreditCard } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function CheckoutPanel({
  product,
  currency,
  stripeKey,
  brandColor,
}: {
  product: Product;
  currency: string;
  stripeKey: string;
  brandColor: string;
}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "processing" | "succeeded">("idle");

  async function fakePay() {
    setStatus("processing");
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("succeeded");
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          className="h-12 rounded-xl text-sm font-medium text-[var(--brand-fg)]"
          style={{ background: brandColor }}
        >
          Buy now
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl p-5 pb-8 safe-bottom flex flex-col gap-5 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-lg font-semibold tracking-tight">Checkout</Dialog.Title>
            <Dialog.Close className="size-9 rounded-full bg-black/5 flex items-center justify-center">
              <X className="size-4" />
            </Dialog.Close>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-[var(--bg)]">
            <div
              className="size-12 rounded-xl flex items-center justify-center text-lg"
              style={{ background: `linear-gradient(135deg, ${brandColor}20, ${brandColor}40)` }}
            >
              ✦
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-tight">{product.name}</p>
              <p className="text-xs text-[var(--text-muted)]">{product.category}</p>
            </div>
            <p className="text-sm font-semibold">{formatCurrency(product.price, currency)}</p>
          </div>

          {status === "succeeded" ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <div className="size-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-2xl">
                ✓
              </div>
              <p className="text-lg font-semibold">Payment confirmed</p>
              <p className="text-sm text-[var(--text-muted)] text-center max-w-xs">
                Receipt sent. We&apos;ll see you soon — check your bookings tab to schedule.
              </p>
              <Dialog.Close className="mt-2 h-12 px-6 rounded-xl bg-black text-white text-sm font-medium">
                Done
              </Dialog.Close>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3">
                <label className="text-sm font-medium">Card details</label>
                <div className="h-12 rounded-xl border border-[var(--border)] bg-white px-4 flex items-center gap-3 text-sm text-[var(--text-muted)]">
                  <CreditCard className="size-4" />
                  4242 4242 4242 4242 · 12/29 · 123
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Test mode · powered by Stripe ({stripeKey.slice(0, 10)}...)
                </p>
              </div>

              <button
                onClick={fakePay}
                disabled={status === "processing"}
                className="h-14 rounded-xl text-base font-semibold text-[var(--brand-fg)] disabled:opacity-60"
                style={{ background: brandColor }}
              >
                {status === "processing"
                  ? "Processing..."
                  : `Pay ${formatCurrency(product.price, currency)}`}
              </button>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
