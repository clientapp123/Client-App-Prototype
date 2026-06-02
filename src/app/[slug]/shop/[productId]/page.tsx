import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Lock, Sparkles, Stethoscope } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";
import { CheckoutPanel } from "@/components/patient/CheckoutPanel";
import { getCurrentClient } from "@/lib/auth";
import {
  flattenCatalogProduct,
  getPublicProductView,
  isEligibleForProduct,
} from "@/lib/catalog";
import type { Merchant, Product } from "@/lib/types";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string; productId: string }>;
}) {
  const { slug, productId } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);

  // Prefer the rich catalog product so we can run TGA-compliant gating;
  // fall back to the legacy flat product list for non-catalog entries.
  const catalogProduct = merchant.catalogProducts?.find((p) => p.id === productId);

  if (catalogProduct) {
    const isEligible = isEligibleForProduct(client, catalogProduct);
    const view = getPublicProductView(catalogProduct, isEligible);

    if (view.requiresConsult) {
      return (
        <>
          <TopBar
            back={`/${merchant.slug}/shop`}
            eyebrow="Consultation"
            title={view.displayName}
          />
          <div className="flex flex-col gap-6 pb-10">
            <div
              className="mx-5 mt-2 rounded-[28px] aspect-[4/5] relative overflow-hidden flex items-center justify-center"
              style={{
                background: `linear-gradient(160deg, var(--surface), color-mix(in srgb, ${merchant.branding.brandColor} 12%, var(--surface)))`,
              }}
            >
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  background: `radial-gradient(60% 50% at 50% 0%, ${merchant.branding.brandColor}55, transparent 70%)`,
                }}
              />
              <div
                className="relative flex flex-col items-center gap-4"
                style={{ color: merchant.branding.brandColor }}
              >
                <span className="size-16 rounded-full bg-white/85 backdrop-blur flex items-center justify-center">
                  <Stethoscope className="size-7" strokeWidth={1.4} />
                </span>
                <span className="inline-flex items-center gap-1.5 label tracking-tight">
                  <Lock className="size-3" strokeWidth={1.8} />
                  Consult required
                </span>
              </div>
            </div>

            <div className="px-5 flex flex-col gap-3">
              <h1 className="font-display text-[34px] leading-[0.98] tracking-[-0.03em]">
                {view.displayName}
              </h1>
              <p className="text-[15px] leading-[1.6] text-[var(--text-soft)] mt-1">
                Our medical team will review your concerns and recommend a tailored
                treatment plan during your consultation.
              </p>
            </div>

            <div className="px-5">
              <Link
                href={`/${merchant.slug}/booking?service=consult&class=${catalogProduct.productClass}`}
                className="h-12 rounded-2xl flex items-center justify-center text-[14px] font-semibold tracking-tight text-[var(--brand-fg)]"
                style={{ background: merchant.branding.brandColor }}
              >
                Book consultation
              </Link>
            </div>

            <div className="px-5">
              <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
                <p
                  className="label mb-1.5"
                  style={{ color: merchant.branding.brandColor }}
                >
                  Why a consult first?
                </p>
                <p className="text-[13px] leading-[1.6] text-[var(--text-soft)]">
                  This treatment requires a clinical consultation. Brand names,
                  pricing, and treatment options are discussed in person.
                </p>
              </div>
            </div>

            {!client ? (
              <div className="px-5">
                <Link
                  href={`/${merchant.slug}/login`}
                  className="block text-center text-[13px] text-[var(--text-muted)] underline-offset-4 hover:underline"
                >
                  Already an existing patient? Sign in
                </Link>
              </div>
            ) : null}
          </div>
        </>
      );
    }

    // Eligible or non-prescription — render the full clinical detail using the
    // rich product flattened to the legacy display shape (cheapest variation).
    const product = flattenCatalogProduct(catalogProduct);
    return (
      <FullProductDetail
        merchant={merchant}
        product={product}
        durationMinutes={catalogProduct.durationMinutes}
      />
    );
  }

  // Legacy fallback for products not in the catalog (none today, but safe).
  const legacyProduct = merchant.products.find((p) => p.id === productId);
  if (!legacyProduct) notFound();
  return (
    <FullProductDetail
      merchant={merchant}
      product={legacyProduct}
      durationMinutes={legacyProduct.durationMinutes}
    />
  );
}

function FullProductDetail({
  merchant,
  product,
  durationMinutes,
}: {
  merchant: Merchant;
  product: Product;
  durationMinutes?: number;
}) {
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
          {durationMinutes ? (
            <span className="absolute bottom-5 right-5 inline-flex items-center gap-1 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              <Clock className="size-3" /> {durationMinutes} min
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
            product={{ ...product, durationMinutes }}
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
