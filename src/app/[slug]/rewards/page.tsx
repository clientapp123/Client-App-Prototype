import { notFound } from "next/navigation";
import { Sparkles, Check } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";

export default async function RewardsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const balance = 45;
  const totalSpend = 1240;
  const currentTier = [...merchant.rewards.tiers]
    .reverse()
    .find((t) => totalSpend >= t.threshold) ?? merchant.rewards.tiers[0];
  const nextTier = merchant.rewards.tiers.find((t) => t.threshold > totalSpend);

  return (
    <>
      <TopBar title={merchant.branding.cashName} />
      <div className="flex flex-col gap-5 pb-6">
        <section
          className="mx-5 rounded-3xl p-6 text-[var(--brand-fg)] flex flex-col gap-4"
          style={{ background: merchant.branding.brandColor }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 opacity-80" />
            <p className="text-xs uppercase tracking-wider opacity-80 font-semibold">
              {merchant.branding.cashName} balance
            </p>
          </div>
          <p className="text-4xl font-semibold tracking-tight">
            {formatCurrency(balance, merchant.business.currency)}
          </p>
          <div className="flex items-end justify-between mt-2">
            <div>
              <p className="text-xs opacity-75 mb-0.5">Current tier</p>
              <p className="text-sm font-semibold">{currentTier?.name}</p>
            </div>
            {nextTier ? (
              <div className="text-right">
                <p className="text-xs opacity-75 mb-0.5">Next tier {nextTier.name}</p>
                <p className="text-sm font-semibold">
                  {formatCurrency(nextTier.threshold - totalSpend, merchant.business.currency)} away
                </p>
              </div>
            ) : null}
          </div>
        </section>

        <section className="px-5">
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            {merchant.rewards.description}
          </p>
        </section>

        <section className="px-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
            How to redeem
          </h2>
          <ul className="flex flex-col gap-2.5 rounded-2xl bg-white border border-[var(--border)] p-4">
            {merchant.rewards.redemptionRules.map((rule) => (
              <li key={rule} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <Check
                  className="size-4 shrink-0 mt-0.5"
                  style={{ color: merchant.branding.brandColor }}
                  strokeWidth={2.4}
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="px-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
            Tiers
          </h2>
          <div className="flex flex-col gap-2">
            {merchant.rewards.tiers.map((tier) => {
              const active = currentTier?.name === tier.name;
              return (
                <div
                  key={tier.name}
                  className="rounded-2xl bg-white border border-[var(--border)] p-4 flex items-start gap-3"
                  style={active ? { borderColor: merchant.branding.brandColor } : undefined}
                >
                  <div
                    className="size-10 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                    style={{ background: merchant.branding.brandColor }}
                  >
                    {tier.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{tier.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {tier.threshold === 0
                          ? "Start here"
                          : `Spend ${formatCurrency(tier.threshold, merchant.business.currency)}+`}
                      </p>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      {tier.perks.join(" · ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
