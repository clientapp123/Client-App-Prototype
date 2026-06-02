import { notFound } from "next/navigation";
import { Check, Crown } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { getCurrentClient } from "@/lib/auth";
import { formatCurrency, genericiseTgaCopy } from "@/lib/utils";

export default async function MembershipsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);
  // Savings-to-date estimate from the client's lifetime cash earned (demo).
  const savingsToDate = client ? client.cashBalanceCents / 100 : 0;
  const lastIndex = merchant.memberships.length - 1;

  return (
    <>
      <TopBar title="Memberships" eyebrow="Plans" back={`/${merchant.slug}`} />
      <div className="px-5 pt-5 pb-10 flex flex-col gap-7">
        <section>
          <h2 className="font-display text-[30px] leading-[1.02] tracking-[-0.03em] mb-3">
            Join. Save more.
            <br />
            <span className="text-[var(--text-muted)]">Visit often.</span>
          </h2>
          <p className="text-[14.5px] text-[var(--text-soft)] leading-relaxed max-w-[92%]">
            A monthly plan that pays itself back from the first treatment — and turns
            regulars into family.
          </p>
        </section>

        {client ? (
          <section
            className="rounded-[22px] p-5 flex items-center justify-between shadow-[var(--shadow-card)]"
            style={{ background: "var(--blush)" }}
          >
            <div>
              <p className="label text-[var(--text-muted)]">Saved with us so far</p>
              <p className="font-figures text-[28px] leading-none mt-1.5" style={{ color: merchant.branding.brandColor }}>
                {formatCurrency(savingsToDate, merchant.business.currency)}
              </p>
            </div>
            <span
              className="text-[11px] font-semibold px-3 h-7 rounded-full flex items-center tracking-tight text-white"
              style={{ background: merchant.branding.brandColor }}
            >
              {client.tier} member
            </span>
          </section>
        ) : null}

        <div className="flex flex-col gap-3.5">
          {merchant.memberships.map((m, i) => {
            const isHighlight = !!m.highlight;
            const isTop = i === lastIndex;
            const accent = isTop ? "var(--gold)" : merchant.branding.brandColor;
            const filled = isHighlight || isTop;
            return (
              <article
                key={m.id}
                id={m.id}
                className={
                  "rounded-[28px] p-6 flex flex-col gap-6 relative overflow-hidden shadow-[var(--shadow-card)] " +
                  (filled ? "text-white" : "bg-[var(--surface)] border border-[var(--border)]")
                }
                style={
                  filled
                    ? {
                        background: isTop
                          ? "linear-gradient(135deg, #2A1F26 0%, #4A3340 100%)"
                          : `linear-gradient(135deg, ${merchant.branding.brandColor} 0%, ${merchant.branding.brandColor}DD 100%)`,
                      }
                    : undefined
                }
              >
                {filled ? (
                  <div
                    className="absolute inset-0 opacity-[0.1] pointer-events-none"
                    style={{ background: "radial-gradient(circle at 100% 0%, white, transparent 60%)" }}
                  />
                ) : null}

                <header className="relative flex items-start justify-between gap-4">
                  <div>
                    {isTop ? (
                      <p className="label mb-2 inline-flex items-center gap-1.5" style={{ color: "var(--gold)" }}>
                        <Crown className="size-3.5" strokeWidth={2} /> VIP tier
                      </p>
                    ) : isHighlight ? (
                      <p className="label opacity-75 mb-2">Most loved</p>
                    ) : (
                      <p className="label text-[var(--text-muted)] mb-2">Plan</p>
                    )}
                    <h3 className="font-display text-[26px] leading-none tracking-tight">{m.name}</h3>
                    <p className={"text-sm mt-1.5 " + (filled ? "opacity-85" : "text-[var(--text-soft)]")}>
                      {genericiseTgaCopy(m.tagline)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-[34px] leading-none tracking-tight">
                      {formatCurrency(m.price, merchant.business.currency)}
                    </p>
                    <p className={"text-[11px] mt-1 label " + (filled ? "opacity-70" : "text-[var(--text-muted)]")}>
                      per {m.cadence}
                    </p>
                  </div>
                </header>

                <ul className="relative flex flex-col gap-3">
                  {m.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-[14px] leading-relaxed">
                      <span
                        className={
                          "size-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 " +
                          (filled ? "bg-white/15" : "")
                        }
                        style={filled ? undefined : { background: `${accent}18` }}
                      >
                        <Check
                          className="size-3"
                          strokeWidth={2.6}
                          style={filled ? { color: isTop ? "var(--gold)" : "#fff" } : { color: accent }}
                        />
                      </span>
                      <span className={filled ? "" : "text-[var(--text)]"}>{genericiseTgaCopy(perk)}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={
                    "relative h-12 rounded-full text-[14px] font-semibold tracking-tight mt-1 active:scale-[0.98] transition " +
                    (filled ? "bg-white" : "text-[var(--brand-fg)]")
                  }
                  style={
                    filled
                      ? { color: isTop ? "#2A1F26" : merchant.branding.brandColor }
                      : { background: merchant.branding.brandColor }
                  }
                >
                  Become a member
                </button>
              </article>
            );
          })}
        </div>

        <section className="rounded-[22px] bg-[var(--surface)] border border-[var(--border)] p-5">
          <p className="label text-[var(--text-muted)] mb-2">Fine print</p>
          <p className="text-[13px] text-[var(--text-soft)] leading-relaxed">
            Cancel or pause anytime — no awkward calls. Unused monthly credits roll over for
            up to 60 days. We&apos;ll send a reminder the week before your renewal.
          </p>
        </section>
      </div>
    </>
  );
}
