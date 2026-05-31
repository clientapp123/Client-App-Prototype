import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short" });
}

export default async function OffersPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <>
      <TopBar title="Offers" eyebrow="Limited time" />
      <div className="px-5 pt-6 pb-8 flex flex-col gap-7">
        <header>
          <h2 className="font-display text-[32px] leading-[0.95] tracking-[-0.03em] mb-2">
            Worth your
            <br />
            <span className="italic">attention.</span>
          </h2>
        </header>

        <div className="flex flex-col gap-3.5">
          {merchant.offers.map((offer, i) => (
            <Link
              key={offer.id}
              href={offer.ctaHref}
              className={
                "block rounded-[28px] p-6 relative overflow-hidden active:scale-[0.995] transition " +
                (i === 0 ? "text-white" : "bg-[var(--surface)] border border-[var(--border)]")
              }
              style={
                i === 0
                  ? {
                      background: `linear-gradient(135deg, ${merchant.branding.brandColor} 0%, ${merchant.branding.brandColor}DD 100%)`,
                    }
                  : undefined
              }
            >
              {i === 0 ? (
                <div
                  className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 100% 0%, white, transparent 70%)`,
                  }}
                />
              ) : null}
              <div className="relative flex flex-col gap-5">
                <div className="flex items-start justify-between">
                  <span
                    className={
                      "label " +
                      (i === 0 ? "opacity-70" : "text-[var(--text-muted)]")
                    }
                  >
                    {i === 0 ? "Most loved" : "Offer"}
                  </span>
                  <span
                    className={
                      "text-[11px] inline-flex items-center gap-1 " +
                      (i === 0 ? "opacity-75" : "text-[var(--text-muted)]")
                    }
                  >
                    <Clock className="size-3" strokeWidth={1.8} /> Ends {formatDate(offer.expiresAt)}
                  </span>
                </div>
                <h3 className="font-display text-[30px] leading-[0.98] tracking-[-0.025em] max-w-[88%]">
                  {offer.title}
                </h3>
                <p
                  className={
                    "text-[14px] leading-[1.55] max-w-[88%] " +
                    (i === 0 ? "opacity-85" : "text-[var(--text-soft)]")
                  }
                >
                  {offer.subtitle}
                </p>
                <span
                  className={
                    "inline-flex items-center gap-1.5 text-[13px] font-medium mt-1 px-4 py-2 rounded-full self-start tracking-tight " +
                    (i === 0
                      ? "bg-white/15 backdrop-blur"
                      : "text-[var(--brand-fg)]")
                  }
                  style={
                    i === 0
                      ? undefined
                      : { background: merchant.branding.brandColor }
                  }
                >
                  {offer.ctaLabel}
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
