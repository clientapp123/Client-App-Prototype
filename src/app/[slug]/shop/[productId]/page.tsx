import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Sparkles } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";
import { CheckoutPanel } from "@/components/patient/CheckoutPanel";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string; productId: string }>;
}) {
  const { slug, productId } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();
  const product = merchant.products.find((p) => p.id === productId);
  if (!product) notFound();
  const featuredMembership =
    merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0];
  const memberSavingPercent = 15;
  const memberSaving = product.price * (memberSavingPercent / 100);

  return (
    <>
      <TopBar back={`/${merchant.slug}/shop`} eyebrow={product.category} title="Treatment" />
      <div className="flex flex-col gap-6 pb-8">
        <div
          className="mx-5 mt-2 rounded-[28px] aspect-[4/5] relative overflow-hidden"
          style={{
            background: `linear-gradient(160deg, ${merchant.branding.brandColor}25 0%, ${merchant.branding.brandColor}55 100%)`,
          }}
        >
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
          ) : (
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(70% 50% at 30% 0%, white, transparent 70%)`,
              }}
            />
          )}
          <span className="absolute bottom-5 left-5 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            {product.category}
          </span>
          {product.durationMinutes ? (
            <span className="absolute bottom-5 right-5 inline-flex items-center gap-1 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              <Clock className="size-3" /> {product.durationMinutes} min
            </span>
          ) : null}
        </div>

        <div className="px-5 flex flex-col gap-3">
          <h1 className="font-display text-[34px] leading-[0.98] tracking-[-0.03em]">
            {product.name}
          </h1>
          <p className="font-figures text-[28px] leading-none">
            {formatCurrency(product.price, merchant.business.currency)}
          </p>
          <p className="text-[15px] leading-[1.6] text-[var(--text-soft)] mt-2">
            {product.description}
          </p>
        </div>

        <div className="px-5 grid grid-cols-2 gap-3">
          <Link
            href={`/${merchant.slug}/booking?service=${product.id}`}
            className="h-12 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center text-[14px] font-semibold tracking-tight"
          >
            Book this
          </Link>
          <CheckoutPanel
            product={product}
            currency={merchant.business.currency}
            stripeKey={merchant.payments.stripePublishableKey}
            brandColor={merchant.branding.brandColor}
          />
        </div>

        <div className="px-5 grid gap-3">
          <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
            <p
              className="label mb-1.5"
              style={{ color: merchant.branding.brandColor }}
            >
              You&apos;ll earn
            </p>
            <p className="text-[14px]">
              <span className="font-figures text-[20px] mr-1">
                {formatCurrency(product.price * merchant.rewards.earnRate, merchant.business.currency)}
              </span>
              <span className="text-[var(--text-muted)]">
                in {merchant.branding.cashName}
              </span>
            </p>
          </div>

          {featuredMembership ? (
            <Link
              href={`/${merchant.slug}/memberships#${featuredMembership.id}`}
              className="relative block rounded-2xl p-5 overflow-hidden text-[var(--brand-fg)] active:scale-[0.99] transition"
              style={{ background: merchant.branding.brandColor }}
            >
              <div
                className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none"
                style={{ background: "radial-gradient(circle at 100% 0%, white, transparent 70%)" }}
              />
              <div className="relative flex items-start gap-3">
                <div className="size-9 rounded-full bg-white/15 backdrop-blur flex items-center justify-center shrink-0">
                  <Sparkles className="size-4" strokeWidth={1.8} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="label opacity-75 mb-1.5">
                    Members save {memberSavingPercent}%
                  </p>
                  <p className="text-[14px] font-semibold leading-snug mb-0.5">
                    Save{" "}
                    <span className="font-figures text-[16px]">
                      {formatCurrency(memberSaving, merchant.business.currency)}
                    </span>{" "}
                    with {featuredMembership.name}
                  </p>
                  <p className="text-[12px] opacity-80">
                    From {formatCurrency(featuredMembership.price, merchant.business.currency)}/{featuredMembership.cadence}
                  </p>
                </div>
                <span className="text-[12px] font-semibold px-3 py-1.5 rounded-full bg-white/15 backdrop-blur shrink-0 tracking-tight">
                  Join
                </span>
              </div>
            </Link>
          ) : null}
        </div>
      </div>
    </>
  );
}
