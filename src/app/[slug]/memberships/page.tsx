import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";

export default async function MembershipsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <>
      <TopBar title="Memberships" />
      <div className="px-5 pt-2 pb-6 flex flex-col gap-3">
        <p className="text-[var(--text-muted)] leading-relaxed text-sm mb-2">
          Join a plan, save on every visit, and unlock perks built for regulars.
        </p>

        {merchant.memberships.map((m) => {
          const isHighlight = m.highlight;
          return (
            <div
              key={m.id}
              id={m.id}
              className={
                "rounded-3xl p-5 flex flex-col gap-4 " +
                (isHighlight
                  ? "text-[var(--brand-fg)]"
                  : "bg-white border border-[var(--border)]")
              }
              style={isHighlight ? { background: merchant.branding.brandColor } : undefined}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  {isHighlight ? (
                    <p className="text-[10px] uppercase tracking-wider opacity-80 font-semibold mb-1">
                      Most popular
                    </p>
                  ) : null}
                  <h2 className="text-xl font-semibold tracking-tight">{m.name}</h2>
                  <p
                    className={
                      "text-sm mt-0.5 " +
                      (isHighlight ? "opacity-85" : "text-[var(--text-muted)]")
                    }
                  >
                    {m.tagline}
                  </p>
                </div>
                <p className="text-2xl font-semibold tracking-tight whitespace-nowrap">
                  {formatCurrency(m.price, merchant.business.currency)}
                  <span className={"text-sm font-normal " + (isHighlight ? "opacity-75" : "text-[var(--text-muted)]")}>
                    /{m.cadence}
                  </span>
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {m.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="size-4 shrink-0 mt-0.5" strokeWidth={2.4} />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <button
                className={
                  "h-12 rounded-xl text-sm font-semibold mt-1 " +
                  (isHighlight
                    ? "bg-white text-[var(--brand)]"
                    : "text-[var(--brand-fg)]")
                }
                style={
                  isHighlight
                    ? undefined
                    : { background: merchant.branding.brandColor }
                }
              >
                Start {m.name}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
