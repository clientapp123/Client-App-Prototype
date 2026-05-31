import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Gift, Clock } from "lucide-react";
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
      <TopBar title="Offers" />
      <div className="px-5 pt-2 pb-6 flex flex-col gap-3">
        {merchant.offers.map((offer, i) => (
          <Link
            key={offer.id}
            href={offer.ctaHref}
            className={
              "block rounded-3xl p-6 relative active:scale-[0.99] transition " +
              (i === 0 ? "text-white" : "bg-white border border-[var(--border)]")
            }
            style={
              i === 0
                ? {
                    background: `linear-gradient(135deg, ${merchant.branding.brandColor}, ${merchant.branding.brandColor}DD)`,
                  }
                : undefined
            }
          >
            <Gift className="size-5 opacity-80 mb-3" />
            <h2 className="text-xl font-semibold tracking-tight leading-tight mb-1.5">{offer.title}</h2>
            <p className={"text-sm leading-relaxed mb-4 " + (i === 0 ? "opacity-90" : "text-[var(--text-muted)]")}>
              {offer.subtitle}
            </p>
            <div className="flex items-center justify-between">
              <span
                className={
                  "inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full " +
                  (i === 0 ? "bg-white/20 backdrop-blur" : "text-[var(--brand-fg)]")
                }
                style={i === 0 ? undefined : { background: merchant.branding.brandColor }}
              >
                {offer.ctaLabel}
                <ArrowUpRight className="size-3.5" />
              </span>
              <span
                className={
                  "text-xs inline-flex items-center gap-1 " +
                  (i === 0 ? "opacity-80" : "text-[var(--text-muted)]")
                }
              >
                <Clock className="size-3" /> ends {formatDate(offer.expiresAt)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
