import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Gift,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { formatCurrency, genericiseTgaCopy } from "@/lib/utils";
import { getCurrentClient } from "@/lib/auth";
import {
  getPublicProductView,
  isEligibleForProduct,
  lowestPriceAud,
} from "@/lib/catalog";
import { BirthdayGift } from "@/components/patient/BirthdayGift";
import { CartBadge } from "@/components/patient/Cart";
import { SafeImage } from "@/components/patient/SafeImage";
import type {
  CatalogProduct,
  CatalogReward,
  Client,
  Merchant,
} from "@/lib/types";

// ── Local clinic + treatment imagery (TGA-safe) ────────────────────────────
const HERO_PHOTO = "/aesthetic/7.webp";
const KLARNA_PINK = "#FFA8CD";
// James Street, Fortitude Valley — Brisbane's premium beauty/medspa precinct
const MAP_EMBED_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=153.0285%2C-27.4625%2C153.0405%2C-27.4545&layer=mapnik&marker=-27.4585%2C153.0345";

// ── Conversion helpers ──────────────────────────────────────────────────────

/**
 * Points a member earns by booking/buying this product, used for the loyalty
 * nudge under each card. Prefers the threshold of an attached reward, else
 * derives a sensible figure from the lowest price.
 */
function pointsForProduct(
  product: CatalogProduct,
  rewards: CatalogReward[]
): number {
  const linked = rewards.find((r) => r.includedProductId === product.id);
  if (linked) return linked.unlocksAtPoints;
  const lowest = lowestPriceAud(product.pricing);
  return Math.max(50, Math.round(lowest / 10 / 10) * 10);
}

/**
 * Believable, demo "amount saved this year" derived from tier + points so the
 * anti-churn strip feels personal without inventing a transaction history.
 */
function savedThisYear(client: Client): number {
  const tierBase: Record<string, number> = {
    Bronze: 0,
    Silver: 180,
    Gold: 420,
    Platinum: 760,
  };
  const base = tierBase[client.tier] ?? 0;
  // every ~50 points roughly maps to a $10 reward redemption
  const fromPoints = Math.round((client.pointsBalance / 50) * 10);
  return base + fromPoints;
}

/** Stable "social proof" booking count for a product (demo, deterministic). */
function bookingsThisMonth(productId: string): number {
  let hash = 0;
  for (let i = 0; i < productId.length; i++) {
    hash = (hash * 31 + productId.charCodeAt(i)) % 1000;
  }
  return 80 + (hash % 220); // 80–299
}

export default async function MerchantHome({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);
  const firstName = client?.name?.split(" ")[0] ?? null;
  const cashValue = client
    ? formatCurrency(client.cashBalanceCents / 100, merchant.business.currency)
    : null;

  const catalog: CatalogProduct[] = merchant.catalogProducts ?? [];

  // Recently-viewed (demo): pick a TGA-safe, image-able subset
  const recentlyViewedIds = [
    "hydrafacial",
    "coolsculpting",
    "emsculpt-neo",
    "alma-harmony",
  ];
  const recentlyViewed = recentlyViewedIds
    .map((id) => catalog.find((p) => p.id === id))
    .filter((p): p is CatalogProduct => Boolean(p));

  const rewards: CatalogReward[] = merchant.catalogRewards ?? [];

  // AI "Recommended for you" — TGA-safe, non-prescription products the viewer
  // hasn't recently viewed. Curated, deterministic, capped at 3.
  const recommended = catalog
    .filter(
      (p) => !p.isPrescription && !recentlyViewedIds.includes(p.id)
    )
    .slice(0, 3);

  const pointsBalance = client?.pointsBalance ?? 0;
  const hasUnlockedReward = rewards.some(
    (r) => pointsBalance >= r.unlocksAtPoints
  );

  // Birthday gift mechanic — for demo, flag only the sety-demo client
  const showBirthday = client?.id === "sety-demo";

  return (
    <div className="flex flex-col">
      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      <Hero
        merchant={merchant}
        firstName={firstName}
        cashValue={cashValue}
        hasUnlockedReward={hasUnlockedReward}
      />

      {/* ── 1b. ANTI-CHURN SAVINGS STRIP (logged-in) ────────────── */}
      {client ? (
        <SavingsStrip merchant={merchant} client={client} />
      ) : null}

      {/* ── 2. BIRTHDAY GIFT ────────────────────────────────────── */}
      {showBirthday && firstName ? (
        <section className="px-5 mt-6">
          <BirthdayGift
            name={firstName}
            cashName={merchant.branding.cashName}
            brandColor={merchant.branding.brandColor}
            clinicName={merchant.name}
            voiceNoteUrl={
              merchant.slug === "pearlmedispa"
                ? "/audio/birthday-pearlmedispa.m4a"
                : undefined
            }
          />
        </section>
      ) : null}

      {/* ── 3. RECOMMENDED FOR YOU (AI / curated) ───────────────── */}
      {recommended.length > 0 ? (
        <section className="px-5 mt-9">
          <header className="flex items-end justify-between mb-1">
            <h2 className="text-[20px] font-semibold tracking-tight flex items-center gap-1.5">
              <Sparkles
                className="size-4"
                strokeWidth={2}
                style={{ color: merchant.branding.brandColor }}
              />
              Recommended for you
            </h2>
            <Link
              href={`/${merchant.slug}/shop`}
              className="text-[12px] font-medium text-[var(--text-muted)] flex items-center gap-1"
            >
              See all <ArrowUpRight className="size-3" />
            </Link>
          </header>
          <p className="text-[11.5px] text-[var(--text-muted)] mb-4">
            Personalised by our team
          </p>
          <div className="grid grid-cols-2 gap-3">
            {recommended.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                client={client}
                merchant={merchant}
                rewards={rewards}
                nudge={i % 2 === 0 ? "social" : "points"}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* ── 4. RECENTLY VIEWED ──────────────────────────────────── */}
      {recentlyViewed.length > 0 ? (
        <section className="px-5 mt-9">
          <header className="flex items-end justify-between mb-4">
            <h2 className="text-[20px] font-semibold tracking-tight">
              Recently viewed
            </h2>
            <Link
              href={`/${merchant.slug}/shop`}
              className="text-[12px] font-medium text-[var(--text-muted)] flex items-center gap-1"
            >
              See all <ArrowUpRight className="size-3" />
            </Link>
          </header>
          <div className="grid grid-cols-2 gap-3">
            {recentlyViewed.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                client={client}
                merchant={merchant}
                rewards={rewards}
                nudge={i % 2 === 0 ? "social" : "points"}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* ── 4. REWARDS SCROLLER ─────────────────────────────────── */}
      {rewards.length > 0 ? (
        <section className="mt-10">
          <header className="px-5 flex items-end justify-between mb-4">
            <div>
              <h2 className="text-[20px] font-semibold tracking-tight">
                Rewards
              </h2>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                {client
                  ? `${pointsBalance} points`
                  : "Sign in to start earning"}
              </p>
            </div>
            <Link
              href={`/${merchant.slug}/rewards`}
              className="text-[12px] font-medium text-[var(--text-muted)] flex items-center gap-1"
            >
              View all <ArrowUpRight className="size-3" />
            </Link>
          </header>
          <div className="flex gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
            {rewards.map((r) => (
              <RewardCard
                key={r.id}
                reward={r}
                merchant={merchant}
                pointsBalance={pointsBalance}
                client={client}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* ── 5. KLARNA STRIPE ────────────────────────────────────── */}
      <section className="px-5 mt-10">
        <Link
          href={`/${merchant.slug}/financing`}
          className="block rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-4 active:scale-[0.99] transition"
        >
          <div className="flex items-center gap-4">
            <span
              className="px-3 py-1.5 rounded-md font-bold text-black text-[14px] tracking-tight shrink-0"
              style={{ background: KLARNA_PINK }}
            >
              Klarna.
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold leading-tight tracking-tight">
                Split a treatment into easy monthly payments
              </p>
              <p className="text-[11.5px] text-[var(--text-muted)] mt-1 leading-snug">
                From ~$300/month instead of $3,000 upfront · no late fees
              </p>
            </div>
            <ArrowUpRight className="size-4 text-[var(--text-muted)] shrink-0" />
          </div>
        </Link>
      </section>

      {/* ── 6. EDUCATE YOURSELF ─────────────────────────────────── */}
      <section className="px-5 mt-12">
        <header className="mb-5">
          <h2 className="text-[22px] font-semibold tracking-tight">
            Educate yourself
          </h2>
          <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
            Honest, TGA-safe guides from our medical team
          </p>
        </header>
        <div className="flex flex-col gap-6">
          {merchant.education.slice(0, 3).map((post) => (
            <ArticleCard
              key={post.id}
              post={post}
              slug={merchant.slug}
              brandColor={merchant.branding.brandColor}
            />
          ))}
        </div>
      </section>

      {/* ── 7. MAP / CALL ───────────────────────────────────────── */}
      <section className="px-5 mt-12 mb-8">
        <div className="rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
          <div className="aspect-[16/10] bg-[var(--surface-2)] relative">
            <iframe
              src={MAP_EMBED_SRC}
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${merchant.name} location map`}
            />
          </div>
          <div className="p-5 flex flex-col gap-3">
            <h3
              className="text-[20px] font-semibold tracking-tight"
              style={{ color: merchant.branding.brandColor }}
            >
              {merchant.name}
            </h3>
            <div className="flex items-start gap-2.5 text-[13.5px] text-[var(--text-soft)] leading-relaxed">
              <MapPin
                className="size-4 shrink-0 mt-0.5"
                strokeWidth={1.8}
                style={{ color: merchant.branding.brandColor }}
              />
              <span>{merchant.business.address}</span>
            </div>
            <div className="flex items-start gap-2.5 text-[13.5px] text-[var(--text-soft)] leading-relaxed">
              <Clock
                className="size-4 shrink-0 mt-0.5"
                strokeWidth={1.8}
                style={{ color: merchant.branding.brandColor }}
              />
              <span>{merchant.business.openingHours}</span>
            </div>
            {/* Primary: book online — works at 11pm when the clinic is closed */}
            <Link
              href={`/${merchant.slug}/booking`}
              className="mt-2 h-12 rounded-full flex items-center justify-center gap-2 text-[14px] font-semibold text-[var(--brand-fg)] tracking-tight active:scale-[0.98] transition"
              style={{ background: merchant.branding.brandColor }}
            >
              <CalendarCheck className="size-4" strokeWidth={2} />
              Book online
            </Link>
            {/* Secondary: call or message — after-hours fallbacks */}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${merchant.business.phone.replace(/\s+/g, "")}`}
                className="h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center gap-2 text-[13px] font-semibold tracking-tight active:scale-[0.98] transition"
                style={{ color: merchant.branding.brandColor }}
              >
                <Phone className="size-4" strokeWidth={2} />
                Call
              </a>
              <a
                href={`sms:${merchant.business.phone.replace(/\s+/g, "")}`}
                className="h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center gap-2 text-[13px] font-semibold tracking-tight active:scale-[0.98] transition"
                style={{ color: merchant.branding.brandColor }}
              >
                <MessageCircle className="size-4" strokeWidth={2} />
                Message us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ───────────────────────────────────────────────────────────────
// Hero
// ───────────────────────────────────────────────────────────────
function Hero({
  merchant,
  firstName,
  cashValue,
  hasUnlockedReward,
}: {
  merchant: Merchant;
  firstName: string | null;
  cashValue: string | null;
  hasUnlockedReward: boolean;
}) {
  return (
    <section className="px-5 pt-5 safe-top">
      <div className="relative rounded-[28px] overflow-hidden bg-[var(--surface)] shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)] border border-[var(--border)]">
        {/* Photo */}
        <div className="relative aspect-[4/5]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <SafeImage
            src={HERO_PHOTO}
            alt={`${merchant.name} clinic interior`}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Soft top + bottom gradient for legibility */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 28%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.45) 100%)",
            }}
          />

          {/* Logo top-left + bag top-right */}
          <div className="absolute top-4 inset-x-4 flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="size-10 rounded-full bg-white shadow-sm flex items-center justify-center"
                aria-label={merchant.name}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2C12 7 8 8 8 12C8 15 10 17 12 17C14 17 16 15 16 12C16 8 12 7 12 2Z"
                    fill={merchant.branding.brandColor}
                  />
                  <path
                    d="M5 14C8 14 9 16 9 18C9 20 7 21 5 21C3 21 2 19.5 2 18C2 16 3 14 5 14Z"
                    fill={merchant.branding.brandColor}
                    opacity="0.6"
                  />
                  <path
                    d="M19 14C22 14 22 16 22 18C22 19.5 21 21 19 21C17 21 15 20 15 18C15 16 16 14 19 14Z"
                    fill={merchant.branding.brandColor}
                    opacity="0.6"
                  />
                </svg>
              </span>
            </div>
            <CartBadge slug={merchant.slug} brandColor={merchant.branding.brandColor} />
          </div>

          {/* Floating sticker — unlocked reward */}
          {hasUnlockedReward ? (
            <div className="absolute top-20 right-5">
              <div
                className="flex items-center gap-2 px-3.5 h-9 rounded-full bg-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.25)] rotate-[6deg]"
                style={{ color: merchant.branding.brandColor }}
              >
                <Gift className="size-4" strokeWidth={2} />
                <span className="text-[12px] font-bold tracking-tight">
                  1 reward unlocked
                </span>
              </div>
            </div>
          ) : null}

          {/* Welcome line */}
          <div className="absolute bottom-[72px] left-5 right-5 text-white">
            <h1 className="text-[26px] font-semibold leading-[1.1] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              {firstName ? `Welcome back, ${firstName}!` : `Welcome to ${merchant.name}`}
            </h1>
            <p className="text-[13px] opacity-95 mt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
              {merchant.name}
            </p>
          </div>

          {/* Bottom pill — cash balance OR sign in */}
          <div className="absolute bottom-4 left-4 right-4">
            {cashValue ? (
              <Link
                href={`/${merchant.slug}/rewards`}
                className="flex items-center justify-between h-12 px-3 rounded-full bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)] active:scale-[0.99] transition"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-8 px-3 rounded-full flex items-center text-[13px] font-bold tracking-tight"
                    style={{
                      background: `${merchant.branding.brandColor}1f`,
                      color: merchant.branding.brandColor,
                    }}
                  >
                    {cashValue}
                  </span>
                  <span className="text-[13px] font-semibold tracking-tight">
                    {merchant.branding.cashName}
                  </span>
                </div>
                <ArrowUpRight
                  className="size-4 mr-1"
                  strokeWidth={2}
                  style={{ color: merchant.branding.brandColor }}
                />
              </Link>
            ) : (
              <Link
                href={`/${merchant.slug}/login`}
                className="flex items-center justify-between gap-3 h-14 pl-3 pr-4 rounded-[20px] bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)] active:scale-[0.99] transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="size-9 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: `${merchant.branding.brandColor}1f`,
                      color: merchant.branding.brandColor,
                    }}
                  >
                    <Gift className="size-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold leading-tight tracking-tight">
                      You may have{" "}
                      <span style={{ color: merchant.branding.brandColor }}>
                        {merchant.branding.cashName}
                      </span>{" "}
                      waiting
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)] leading-tight mt-0.5">
                      Join free — get 100 points toward your first treatment
                    </p>
                  </div>
                </div>
                <span
                  className="text-[12px] font-semibold tracking-tight px-3 h-9 rounded-full flex items-center shrink-0 text-[var(--brand-fg)]"
                  style={{ background: merchant.branding.brandColor }}
                >
                  Claim
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────────
// Product card (TGA-aware)
// ───────────────────────────────────────────────────────────────
function ProductCard({
  product,
  client,
  merchant,
  rewards = [],
  nudge,
}: {
  product: CatalogProduct;
  client: Client | null;
  merchant: Merchant;
  rewards?: CatalogReward[];
  nudge?: "social" | "points";
}) {
  const eligible = isEligibleForProduct(client, product);
  const view = getPublicProductView(product, eligible);
  const lowest = lowestPriceAud(product.pricing);
  const points = pointsForProduct(product, rewards);
  const nudgeText =
    nudge === "social"
      ? `${bookingsThisMonth(product.id)} booked this month`
      : nudge === "points"
        ? `Earn ${points} points`
        : null;

  return (
    <Link
      href={`/${merchant.slug}/shop/${product.id}`}
      className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col active:scale-[0.98] transition"
    >
      <div
        className="aspect-[4/3] relative overflow-hidden"
        style={{
          background: view.showImage
            ? `linear-gradient(135deg, ${merchant.branding.brandColor}1a 0%, ${merchant.branding.brandColor}3a 100%)`
            : `linear-gradient(160deg, var(--surface), color-mix(in srgb, ${merchant.branding.brandColor} 8%, var(--surface)))`,
        }}
      >
        {view.showImage && product.image ? (
          <SafeImage
            src={product.image}
            alt={view.displayName}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <>
            <div className="absolute inset-0 flex items-center justify-center">
              <Stethoscope
                className="size-7 opacity-60"
                strokeWidth={1.4}
                style={{ color: merchant.branding.brandColor }}
              />
            </div>
            <span
              className="absolute top-2.5 right-2.5 size-6 rounded-full bg-white/85 backdrop-blur flex items-center justify-center"
              style={{ color: merchant.branding.brandColor }}
            >
              <Lock className="size-3" strokeWidth={1.8} />
            </span>
          </>
        )}
      </div>
      <div className="p-3.5 flex flex-col gap-1">
        <p className="text-[13.5px] font-semibold leading-tight tracking-tight line-clamp-1">
          {view.displayName}
        </p>
        <p className="text-[12.5px] text-[var(--text-muted)]">
          {view.showPrice
            ? `From ${formatCurrency(lowest, merchant.business.currency)}`
            : "Book consultation"}
        </p>
        {nudgeText ? (
          <p
            className="text-[11px] font-semibold tracking-tight mt-0.5 flex items-center gap-1"
            style={{ color: merchant.branding.brandColor }}
          >
            {nudge === "points" ? (
              <Gift className="size-3" strokeWidth={2.2} />
            ) : (
              <Sparkles className="size-3" strokeWidth={2.2} />
            )}
            {nudgeText}
          </p>
        ) : null}
      </div>
    </Link>
  );
}

// ───────────────────────────────────────────────────────────────
// Savings strip (anti-churn, logged-in)
// ───────────────────────────────────────────────────────────────
function SavingsStrip({
  merchant,
  client,
}: {
  merchant: Merchant;
  client: Client;
}) {
  const saved = savedThisYear(client);
  const savedLabel = formatCurrency(saved, merchant.business.currency);
  return (
    <section className="px-5 mt-5">
      <Link
        href={`/${merchant.slug}/rewards`}
        className="flex items-center gap-3 rounded-2xl px-4 py-3 active:scale-[0.99] transition"
        style={{
          background: "var(--blush)",
          border: `1px solid ${merchant.branding.brandColor}26`,
        }}
      >
        <span
          className="size-9 rounded-full flex items-center justify-center shrink-0"
          style={{
            background: "var(--surface)",
            color: merchant.branding.brandColor,
          }}
        >
          <Sparkles className="size-4" strokeWidth={2} />
        </span>
        <p className="text-[13px] leading-snug tracking-tight flex-1 min-w-0">
          You&apos;ve saved{" "}
          <span
            className="font-bold"
            style={{ color: merchant.branding.brandColor }}
          >
            {savedLabel}
          </span>{" "}
          with {merchant.branding.cashName} this year
        </p>
        <ArrowUpRight
          className="size-4 shrink-0"
          strokeWidth={2}
          style={{ color: merchant.branding.brandColor }}
        />
      </Link>
    </section>
  );
}

// ───────────────────────────────────────────────────────────────
// Reward card (horizontal scroller)
// ───────────────────────────────────────────────────────────────
function RewardCard({
  reward,
  merchant,
  pointsBalance,
  client,
}: {
  reward: CatalogReward;
  merchant: Merchant;
  pointsBalance: number;
  client: Client | null;
}) {
  const unlocked = pointsBalance >= reward.unlocksAtPoints;

  // TGA: if the reward's included product is prescription and the client
  // isn't eligible, swap the displayed name to the product's publicDisplayName.
  const includedProduct = (merchant.catalogProducts ?? []).find(
    (p) => p.id === reward.includedProductId
  );
  const eligibleForIncluded = includedProduct
    ? isEligibleForProduct(client, includedProduct)
    : true;
  const displayName =
    includedProduct && !eligibleForIncluded
      ? `${reward.discountPercent}% off ${includedProduct.publicDisplayName}`
      : reward.name;

  return (
    <article className="w-[200px] shrink-0 rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col">
      <div
        className="aspect-square relative"
        style={{
          background: `linear-gradient(135deg, ${merchant.branding.brandColor}1a 0%, ${merchant.branding.brandColor}38 100%)`,
        }}
      >
        {includedProduct && eligibleForIncluded ? (
          <SafeImage
            src={reward.cover}
            alt={displayName}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Gift
              className="size-9 opacity-60"
              strokeWidth={1.3}
              style={{ color: merchant.branding.brandColor }}
            />
          </div>
        )}
        {/* Points pill on top */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2">
          <span
            className="flex items-center gap-1.5 px-3 h-7 rounded-full bg-white shadow-sm text-[11px] font-bold tracking-wide"
            style={{ color: merchant.branding.brandColor }}
          >
            {!unlocked ? <Lock className="size-3" strokeWidth={2.4} /> : null}
            {reward.unlocksAtPoints} POINTS
          </span>
        </div>
      </div>
      <div className="p-3.5 flex flex-col gap-1.5">
        <p className="text-[13px] font-semibold leading-tight tracking-tight line-clamp-2 min-h-[32px]">
          {displayName}
        </p>
        {reward.convertibleToCashAud ? (
          <p className="text-[11px] text-[var(--text-muted)] leading-snug">
            Can convert to {formatCurrency(reward.convertibleToCashAud, merchant.business.currency)}{" "}
            {merchant.branding.cashName}
          </p>
        ) : (
          <p className="text-[11px] text-[var(--text-muted)] leading-snug">
            Valid for {reward.expiresInDays} days after unlock
          </p>
        )}
      </div>
    </article>
  );
}

// ───────────────────────────────────────────────────────────────
// Article (Educate yourself)
// ───────────────────────────────────────────────────────────────
function ArticleCard({
  post,
  slug,
  brandColor,
}: {
  post: { id: string; title: string; excerpt: string; image: string };
  slug: string;
  brandColor: string;
}) {
  return (
    <Link
      href={`/${slug}/education/${post.id}`}
      className="block rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] active:scale-[0.99] transition"
    >
      <div
        className="aspect-[16/9] relative"
        style={{
          background: `linear-gradient(135deg, ${brandColor}1a 0%, ${brandColor}3a 100%)`,
        }}
      >
        {post.image ? (
          <SafeImage
            src={post.image}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        ) : null}
      </div>
      <div className="p-5">
        <h3 className="text-[16px] font-semibold leading-snug tracking-tight">
          {genericiseTgaCopy(post.title)}
        </h3>
        <p className="text-[13px] text-[var(--text-muted)] leading-relaxed mt-2 line-clamp-3">
          {genericiseTgaCopy(post.excerpt)}
        </p>
      </div>
    </Link>
  );
}
