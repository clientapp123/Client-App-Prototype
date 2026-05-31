import { notFound } from "next/navigation";
import { Check } from "lucide-react";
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
  const progressToNext = nextTier
    ? Math.min(1, totalSpend / nextTier.threshold)
    : 1;

  return (
    <>
      <TopBar title={merchant.branding.cashName} eyebrow="Rewards" />
      <div className="flex flex-col gap-7 pb-8 pt-2">
        {/* BALANCE HERO */}
        <section
          className="mx-5 rounded-[28px] p-7 text-[var(--brand-fg)] relative overflow-hidden"
          style={{
            background: `linear-gradient(160deg, ${merchant.branding.brandColor} 0%, ${merchant.branding.brandColor}D8 100%)`,
          }}
        >
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(60% 50% at 100% 0%, white, transparent 70%)`,
            }}
          />
          <div className="relative flex flex-col gap-2">
            <p className="label opacity-65">{merchant.branding.cashName} balance</p>
            <p className="font-figures text-[64px] leading-none tracking-[-0.04em]">
              {formatCurrency(balance, merchant.business.currency)}
            </p>
          </div>

          <div className="relative mt-6 flex flex-col gap-2.5">
            <div className="flex items-end justify-between">
              <div>
                <p className="label opacity-65">Current tier</p>
                <p className="font-display text-[18px] mt-0.5 leading-none">{currentTier?.name}</p>
              </div>
              {nextTier ? (
                <div className="text-right">
                  <p className="label opacity-65">Next · {nextTier.name}</p>
                  <p className="font-figures text-[15px] mt-0.5 leading-none">
                    {formatCurrency(nextTier.threshold - totalSpend, merchant.business.currency)} away
                  </p>
                </div>
              ) : null}
            </div>
            <div className="h-1 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all"
                style={{ width: `${progressToNext * 100}%` }}
              />
            </div>
          </div>
        </section>

        <section className="px-5">
          <p className="text-[14px] text-[var(--text-soft)] leading-[1.6]">
            {merchant.rewards.description}
          </p>
        </section>

        <section className="px-5">
          <p className="label text-[var(--text-muted)] mb-3">How to redeem</p>
          <ul className="flex flex-col gap-3 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
            {merchant.rewards.redemptionRules.map((rule) => (
              <li key={rule} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-[var(--text-soft)]">
                <span
                  className="size-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: `${merchant.branding.brandColor}18` }}
                >
                  <Check
                    className="size-3"
                    strokeWidth={2.6}
                    style={{ color: merchant.branding.brandColor }}
                  />
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="px-5">
          <p className="label text-[var(--text-muted)] mb-3">Tiers</p>
          <div className="flex flex-col gap-2.5">
            {merchant.rewards.tiers.map((tier) => {
              const active = currentTier?.name === tier.name;
              return (
                <div
                  key={tier.name}
                  className="rounded-2xl bg-[var(--surface)] border p-5 flex items-start gap-4 transition"
                  style={{
                    borderColor: active
                      ? merchant.branding.brandColor
                      : "var(--border)",
                    boxShadow: active
                      ? `0 0 0 3px ${merchant.branding.brandColor}1a`
                      : "none",
                  }}
                >
                  <div
                    className="size-10 rounded-full flex items-center justify-center text-white text-[13px] font-semibold shrink-0"
                    style={{ background: merchant.branding.brandColor }}
                  >
                    {tier.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-display text-[18px] leading-none">{tier.name}</p>
                      <p className="text-[11px] text-[var(--text-muted)] label">
                        {tier.threshold === 0
                          ? "Start here"
                          : `${formatCurrency(tier.threshold, merchant.business.currency)}+ spent`}
                      </p>
                    </div>
                    <p className="text-[12.5px] text-[var(--text-muted)] mt-1.5 leading-relaxed">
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
