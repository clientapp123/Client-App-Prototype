import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";

const KLARNA_PINK = "#FFB3C7";

export default async function FinancingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const points = [
    "Split any treatment into 4 interest-free payments",
    "Nothing extra to pay — zero interest, zero late fees",
    `Still earn ${merchant.branding.cashName} on the full treatment value`,
    "A soft check that never affects your credit score",
  ];

  return (
    <>
      <TopBar title="Pay over time" eyebrow="Financing" back={`/${merchant.slug}`} />
      <div className="px-5 pt-4 pb-10 flex flex-col gap-7">
        {/* Klarna hero */}
        <section
          className="rounded-[28px] p-7 relative overflow-hidden"
          style={{ background: KLARNA_PINK }}
        >
          <span className="font-display text-[34px] tracking-[-0.03em] text-[#111] leading-none">
            Klarna.
          </span>
          <p className="text-[18px] font-semibold tracking-tight text-[#111] mt-5 leading-snug max-w-[90%]">
            Treat yourself today. Pay in 4. No interest, ever.
          </p>
          <p className="text-[13.5px] text-[#111]/70 mt-3 leading-relaxed max-w-[88%]">
            Spread the cost of your treatment across four fortnightly payments at checkout —
            with absolutely nothing added on top.
          </p>
        </section>

        {/* Worked example */}
        <section className="rounded-[22px] bg-[var(--surface)] border border-[var(--border)] p-6 shadow-[var(--shadow-card)]">
          <p className="label text-[var(--text-muted)] mb-3">For example</p>
          <div className="flex items-end gap-3">
            <span className="font-figures text-[40px] leading-none" style={{ color: merchant.branding.brandColor }}>
              $60
            </span>
            <span className="text-[13px] text-[var(--text-soft)] mb-1.5">
              ×4 for a <span className="font-semibold text-[var(--text)]">$240</span> Deluxe facial
            </span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {["Today", "2 wks", "4 wks", "6 wks"].map((label, i) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <div
                  className="h-1.5 w-full rounded-full"
                  style={{ background: i === 0 ? merchant.branding.brandColor : "var(--sand)" }}
                />
                <span className="text-[10px] text-[var(--text-muted)]">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="flex flex-col gap-3">
          {points.map((p) => (
            <div
              key={p}
              className="flex items-start gap-3 rounded-[18px] bg-[var(--surface)] border border-[var(--border)] p-4"
            >
              <span
                className="size-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: "var(--blush)" }}
              >
                <Check className="size-3.5" strokeWidth={2.6} style={{ color: merchant.branding.brandColor }} />
              </span>
              <p className="text-[14px] leading-relaxed text-[var(--text)]">{p}</p>
            </div>
          ))}
        </section>

        <Link
          href={`/${merchant.slug}/shop`}
          className="h-12 rounded-full flex items-center justify-center gap-2 text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
          style={{ background: merchant.branding.brandColor }}
        >
          <Sparkles className="size-4" strokeWidth={2} /> Shop treatments
        </Link>

        <p className="flex items-center justify-center gap-2 text-[11.5px] text-[var(--text-muted)]">
          <ShieldCheck className="size-3.5" strokeWidth={1.7} /> Klarna available at checkout. T&amp;Cs apply.
        </p>
      </div>
    </>
  );
}
