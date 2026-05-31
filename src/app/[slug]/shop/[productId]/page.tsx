import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Tag, Sparkles } from "lucide-react";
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
  const featuredMembership = merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0];
  const memberSavingPercent = 15;
  const memberSaving = product.price * (memberSavingPercent / 100);

  return (
    <>
      <TopBar back={`/${merchant.slug}/shop`} title={product.category} />
      <div className="flex flex-col gap-5 pb-6">
        <div
          className="mx-5 rounded-3xl aspect-[4/3] flex items-center justify-center text-5xl"
          style={{
            background: `linear-gradient(135deg, ${merchant.branding.brandColor}20, ${merchant.branding.brandColor}40)`,
          }}
        >
          ✦
        </div>

        <div className="px-5 flex flex-col gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">{product.category}</p>
            <h1 className="text-2xl font-semibold tracking-tight leading-tight">{product.name}</h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Tag className="size-4" />
              {formatCurrency(product.price, merchant.business.currency)}
            </span>
            {product.durationMinutes ? (
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {product.durationMinutes} min
              </span>
            ) : null}
          </div>
          <p className="text-[15px] leading-relaxed text-[var(--text)]">{product.description}</p>
        </div>

        <div className="px-5 grid grid-cols-2 gap-3">
          <Link
            href={`/${merchant.slug}/booking?service=${product.id}`}
            className="h-12 rounded-xl border border-[var(--border)] bg-white flex items-center justify-center text-sm font-medium"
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

        <div className="px-5">
          <div className="rounded-2xl bg-white border border-[var(--border)] p-4">
            <p
              className="text-xs uppercase tracking-wider font-semibold mb-1"
              style={{ color: merchant.branding.brandColor }}
            >
              You&apos;ll earn
            </p>
            <p className="text-base">
              <span className="font-semibold">
                {formatCurrency(product.price * merchant.rewards.earnRate, merchant.business.currency)}
              </span>{" "}
              <span className="text-[var(--text-muted)]">in {merchant.branding.cashName} with this purchase</span>
            </p>
          </div>
        </div>

        {featuredMembership ? (
          <div className="px-5">
            <Link
              href={`/${merchant.slug}/memberships#${featuredMembership.id}`}
              className="block rounded-2xl p-4 text-[var(--brand-fg)] flex items-start gap-3 active:scale-[0.99] transition"
              style={{ background: merchant.branding.brandColor }}
            >
              <div className="size-9 rounded-full bg-white/15 backdrop-blur flex items-center justify-center shrink-0">
                <Sparkles className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-wider opacity-80 font-semibold mb-0.5">
                  Members save {memberSavingPercent}%
                </p>
                <p className="text-sm font-semibold leading-snug mb-0.5">
                  Save {formatCurrency(memberSaving, merchant.business.currency)} on this with {featuredMembership.name}
                </p>
                <p className="text-xs opacity-85">
                  From {formatCurrency(featuredMembership.price, merchant.business.currency)}/{featuredMembership.cadence}
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/15 backdrop-blur shrink-0">
                Join
              </span>
            </Link>
          </div>
        ) : null}
      </div>
    </>
  );
}
