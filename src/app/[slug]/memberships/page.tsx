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
      <TopBar title="Memberships" eyebrow="Plans" />
      <div className="px-6 pt-6 pb-8 flex flex-col gap-8">
        <section>
          <h2 className="font-display text-[28px] leading-[1.05] tracking-tight mb-3">
            Join. Save more.
            <br />
            <span className="text-[var(--text-muted)] italic">Visit often.</span>
          </h2>
          <p className="text-[15px] text-[var(--text-soft)] leading-relaxed max-w-[90%]">
            A monthly plan that pays itself back from the first treatment — and turns
            regulars into family.
          </p>
        </section>

        <div className="flex flex-col gap-3.5">
          {merchant.memberships.map((m) => {
            const isHighlight = !!m.highlight;
            return (
              <article
                key={m.id}
                id={m.id}
                className={
                  "rounded-[28px] p-6 flex flex-col gap-6 relative overflow-hidden " +
                  (isHighlight
                    ? "text-[var(--brand-fg)]"
                    : "bg-[var(--surface)] border border-[var(--border)]")
                }
                style={
                  isHighlight
                    ? {
                        background: `linear-gradient(135deg, ${merchant.branding.brandColor} 0%, ${merchant.branding.brandColor}DD 100%)`,
                      }
                    : undefined
                }
              >
                {isHighlight ? (
                  <div
                    className="absolute inset-0 opacity-[0.08] pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 100% 0%, white, transparent 60%)",
                    }}
                  />
                ) : null}

                <header className="relative flex items-start justify-between gap-4">
                  <div>
                    {isHighlight ? (
                      <p className="label opacity-75 mb-2">Most loved</p>
                    ) : (
                      <p className="label text-[var(--text-muted)] mb-2">Plan</p>
                    )}
                    <h3 className="font-display text-[26px] leading-none tracking-tight">
                      {m.name}
                    </h3>
                    <p
                      className={
                        "text-sm mt-1.5 " +
                        (isHighlight ? "opacity-85" : "text-[var(--text-soft)]")
                      }
                    >
                      {m.tagline}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-[34px] leading-none tracking-tight">
                      {formatCurrency(m.price, merchant.business.currency)}
                    </p>
                    <p
                      className={
                        "text-[11px] mt-1 label " +
                        (isHighlight ? "opacity-70" : "text-[var(--text-muted)]")
                      }
                    >
                      per {m.cadence}
                    </p>
                  </div>
                </header>

                <ul className="relative flex flex-col gap-3">
                  {m.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-3 text-[14px] leading-relaxed"
                    >
                      <span
                        className={
                          "size-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 " +
                          (isHighlight
                            ? "bg-white/15"
                            : "")
                        }
                        style={
                          isHighlight
                            ? undefined
                            : { background: `${merchant.branding.brandColor}18` }
                        }
                      >
                        <Check
                          className="size-3"
                          strokeWidth={2.6}
                          style={
                            isHighlight
                              ? undefined
                              : { color: merchant.branding.brandColor }
                          }
                        />
                      </span>
                      <span className={isHighlight ? "" : "text-[var(--text)]"}>
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={
                    "relative h-12 rounded-2xl text-[14px] font-medium tracking-tight mt-1 " +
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
              </article>
            );
          })}
        </div>

        <section className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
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
