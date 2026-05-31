"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { addDays, format, isSameDay } from "date-fns";
import { Check, Clock, Sparkles } from "lucide-react";
import type { Product, Membership } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

type Stage = "service" | "date" | "time" | "confirm" | "done";

const SLOTS = ["9:30", "10:00", "10:30", "11:30", "13:00", "14:00", "15:30", "16:00", "17:00"];

export function NativeBooking({
  products,
  brandColor,
  preselectedServiceId,
  featuredMembership,
  currency,
  merchantSlug,
}: {
  products: Product[];
  brandColor: string;
  preselectedServiceId?: string;
  featuredMembership?: Membership;
  currency: string;
  merchantSlug: string;
}) {
  const initial = preselectedServiceId ?? products[0]?.id;
  const [serviceId, setServiceId] = useState(initial);
  const [date, setDate] = useState<Date>(addDays(new Date(), 1));
  const [time, setTime] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>(initial ? "date" : "service");

  const service = useMemo(() => products.find((p) => p.id === serviceId), [products, serviceId]);
  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(new Date(), i + 1)), []);

  if (stage === "done") {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-3xl bg-white border border-[var(--border)] p-8 flex flex-col items-center text-center gap-3">
          <div className="size-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-2xl">
            ✓
          </div>
          <h2 className="text-xl font-semibold tracking-tight">You&apos;re booked in</h2>
          <p className="text-sm text-[var(--text-muted)] max-w-xs">
            {service?.name} on {format(date, "EEEE d MMM")} at {time}. Confirmation + calendar invite sent.
          </p>
          <div className="rounded-2xl bg-[var(--bg)] w-full p-4 mt-2 text-left">
            <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">Reminder</p>
            <p className="text-sm">
              We&apos;ll send you a friendly nudge 24h and 1h before your appointment.
            </p>
          </div>
          <button
            onClick={() => {
              setStage("service");
              setTime(null);
            }}
            className="text-sm text-[var(--text-muted)] underline mt-2"
          >
            Book another
          </button>
        </div>

        {featuredMembership ? (
          <Link
            href={`/${merchantSlug}/memberships#${featuredMembership.id}`}
            className="rounded-3xl p-5 text-[var(--brand-fg)] flex flex-col gap-3 active:scale-[0.99] transition"
            style={{ background: brandColor }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="size-4" />
              <p className="text-[10px] uppercase tracking-wider font-semibold opacity-85">
                Save on your next visit
              </p>
            </div>
            <p className="text-base font-semibold leading-snug">
              {service ? `Coming back regularly? ${featuredMembership.name} saves you 15% on this and every treatment.` : `Save 15% on every treatment with ${featuredMembership.name}.`}
            </p>
            <div className="flex items-end justify-between mt-1">
              <p className="text-2xl font-semibold tracking-tight">
                {formatCurrency(featuredMembership.price, currency)}
                <span className="text-xs font-normal opacity-75">/{featuredMembership.cadence}</span>
              </p>
              <span className="text-sm font-semibold px-4 py-2 rounded-full bg-white text-[var(--brand)]">
                See plan
              </span>
            </div>
          </Link>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Service select */}
      <section className="rounded-2xl bg-white border border-[var(--border)] p-4">
        <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-3">
          1 · Treatment
        </p>
        {service && stage !== "service" ? (
          <button
            onClick={() => setStage("service")}
            className="w-full flex items-center justify-between text-left"
          >
            <div>
              <p className="font-medium">{service.name}</p>
              <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5 mt-0.5">
                <Clock className="size-3" /> {service.durationMinutes ?? 30} min
              </p>
            </div>
            <span className="text-sm text-[var(--text-muted)] underline">change</span>
          </button>
        ) : (
          <div className="flex flex-col gap-1.5 max-h-72 overflow-y-auto">
            {products.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setServiceId(p.id);
                  setStage("date");
                }}
                className={cn(
                  "text-left p-3 rounded-xl border transition",
                  serviceId === p.id
                    ? "border-[var(--brand)] bg-[var(--brand)]/5"
                    : "border-[var(--border)] hover:border-black/20"
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{p.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{p.category}</p>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">{p.durationMinutes ?? 30} min</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Date select */}
      {stage !== "service" ? (
        <section className="rounded-2xl bg-white border border-[var(--border)] p-4">
          <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-3">
            2 · Date
          </p>
          <div className="flex gap-2 overflow-x-auto -mx-4 px-4 pb-1">
            {days.map((d) => {
              const isActive = isSameDay(d, date);
              return (
                <button
                  key={d.toISOString()}
                  onClick={() => {
                    setDate(d);
                    setStage("time");
                    setTime(null);
                  }}
                  className={cn(
                    "shrink-0 flex flex-col items-center gap-0.5 w-14 h-16 rounded-xl border transition",
                    isActive
                      ? "text-[var(--brand-fg)]"
                      : "border-[var(--border)] text-[var(--text)]"
                  )}
                  style={isActive ? { background: brandColor, borderColor: brandColor } : undefined}
                >
                  <span className="text-[10px] uppercase tracking-wider opacity-80">
                    {format(d, "EEE")}
                  </span>
                  <span className="text-lg font-semibold tracking-tight">{format(d, "d")}</span>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Time select */}
      {stage === "time" || stage === "confirm" ? (
        <section className="rounded-2xl bg-white border border-[var(--border)] p-4">
          <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-3">
            3 · Time
          </p>
          <div className="grid grid-cols-3 gap-2">
            {SLOTS.map((slot) => {
              const isActive = time === slot;
              return (
                <button
                  key={slot}
                  onClick={() => {
                    setTime(slot);
                    setStage("confirm");
                  }}
                  className={cn(
                    "h-11 rounded-xl border text-sm font-medium transition",
                    isActive
                      ? "text-[var(--brand-fg)]"
                      : "border-[var(--border)] text-[var(--text)]"
                  )}
                  style={isActive ? { background: brandColor, borderColor: brandColor } : undefined}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Confirm */}
      {stage === "confirm" && service && time ? (
        <section className="rounded-2xl bg-white border border-[var(--border)] p-4 flex flex-col gap-3">
          <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">
            Confirm
          </p>
          <div className="flex items-start gap-3">
            <Check
              className="size-4 mt-0.5 shrink-0"
              style={{ color: brandColor }}
              strokeWidth={2.4}
            />
            <div className="text-sm">
              <p className="font-medium">{service.name}</p>
              <p className="text-[var(--text-muted)]">
                {format(date, "EEEE d MMMM")} · {time} · {service.durationMinutes ?? 30} min
              </p>
            </div>
          </div>
          <button
            onClick={() => setStage("done")}
            className="h-12 rounded-xl text-[var(--brand-fg)] text-sm font-semibold mt-1"
            style={{ background: brandColor }}
          >
            Confirm booking
          </button>
        </section>
      ) : null}
    </div>
  );
}
