import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Gift, Lock, Share2, QrCode, ChevronRight, Sparkles } from "lucide-react";
import { SafeImage } from "@/components/patient/SafeImage";
import { getMerchant } from "@/data/merchants";
import { formatCurrency } from "@/lib/utils";
import { getCurrentClient } from "@/lib/auth";
import { isEligibleForProduct } from "@/lib/catalog";
import type {
  CatalogProduct,
  CatalogReward,
  Client,
  Merchant,
} from "@/lib/types";

export default async function RewardsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);
  const pointsBalance = client?.pointsBalance ?? 0;
  const cashBalance = client?.cashBalanceCents
    ? formatCurrency(client.cashBalanceCents / 100, merchant.business.currency)
    : formatCurrency(0, merchant.business.currency);

  const rewards: CatalogReward[] = merchant.catalogRewards ?? [];
  const catalog: CatalogProduct[] = merchant.catalogProducts ?? [];

  const unlocked = rewards.filter((r) => pointsBalance >= r.unlocksAtPoints);
  const locked = rewards.filter((r) => pointsBalance < r.unlocksAtPoints);

  // Next unlock distance for the progress card
  const nextLocked = [...locked].sort(
    (a, b) => a.unlocksAtPoints - b.unlocksAtPoints
  )[0];
  const progress = nextLocked
    ? Math.min(1, pointsBalance / nextLocked.unlocksAtPoints)
    : 1;

  return (
    <div className="flex flex-col pb-10">
      {/* Top bar */}
      <header className="px-5 pt-5 pb-2 flex items-center justify-between safe-top">
        <Link
          href={`/${merchant.slug}`}
          className="size-10 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center"
          aria-label="Back"
        >
          <ArrowLeft className="size-4" strokeWidth={1.8} />
        </Link>
        <h1 className="text-[15px] font-semibold tracking-tight">Rewards</h1>
        <span className="size-10" />
      </header>

      {/* Points + cash hero */}
      <section className="px-5 mt-4">
        <div
          className="rounded-[24px] p-6 text-[var(--brand-fg)] relative overflow-hidden"
          style={{
            background: `linear-gradient(160deg, ${merchant.branding.brandColor} 0%, ${merchant.branding.brandColor}DD 100%)`,
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold opacity-70">
                Your points
              </p>
              <p className="text-[44px] font-semibold leading-none mt-2 tracking-tight">
                {pointsBalance.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold opacity-70">
                {merchant.branding.cashName}
              </p>
              <p className="text-[22px] font-semibold leading-none mt-2 tracking-tight">
                {cashBalance}
              </p>
            </div>
          </div>

          {nextLocked ? (
            <div className="mt-6">
              <div className="flex items-center justify-between text-[11.5px] opacity-90 mb-2">
                <span>Next unlock</span>
                <span>
                  {nextLocked.unlocksAtPoints - pointsBalance} pts to{" "}
                  <span className="font-semibold">{nextLocked.name}</span>
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="mt-6 text-[12px] opacity-90">
              All rewards unlocked. Keep visiting to redeem.
            </div>
          )}
        </div>
      </section>

      {/* Signed-out: attainable, open-loop framing (not a locked door) */}
      {!client ? (
        <section className="px-5 mt-5">
          <Link
            href={`/${merchant.slug}/login`}
            className="flex items-center gap-3 rounded-2xl px-4 py-3.5 active:scale-[0.99] transition"
            style={{
              background: "var(--blush)",
              border: `1px solid ${merchant.branding.brandColor}26`,
            }}
          >
            <span
              className="size-10 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: "var(--surface)",
                color: merchant.branding.brandColor,
              }}
            >
              <Sparkles className="size-5" strokeWidth={1.9} />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold leading-tight tracking-tight">
                Sign in — you may already have points waiting
              </p>
              <p className="text-[12px] text-[var(--text-muted)] mt-0.5 leading-snug">
                These rewards are within reach. Claim yours.
              </p>
            </div>
            <span
              className="text-[12px] font-semibold tracking-tight px-3 h-9 rounded-full flex items-center shrink-0 text-[var(--brand-fg)]"
              style={{ background: merchant.branding.brandColor }}
            >
              Sign in
            </span>
          </Link>
        </section>
      ) : null}

      {/* Unlocked rewards */}
      {unlocked.length > 0 ? (
        <section className="mt-9">
          <header className="px-5 mb-4">
            <h2 className="text-[20px] font-semibold tracking-tight">
              Unlocked, ready to redeem
            </h2>
            <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
              {unlocked.length} {unlocked.length === 1 ? "reward" : "rewards"} waiting
            </p>
          </header>
          <div className="px-5 grid grid-cols-1 gap-3">
            {unlocked.map((r) => (
              <RewardListItem
                key={r.id}
                reward={r}
                merchant={merchant}
                catalog={catalog}
                client={client}
                unlocked
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* Locked rewards */}
      {locked.length > 0 ? (
        <section className="mt-9">
          <header className="px-5 mb-4">
            <h2 className="text-[20px] font-semibold tracking-tight">
              {client ? "Almost yours" : "Within reach"}
            </h2>
            <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
              {client
                ? "A few more points and these are yours"
                : "Sign in and start earning toward these"}
            </p>
          </header>
          <div className="px-5 grid grid-cols-1 gap-3">
            {locked.map((r) => (
              <RewardListItem
                key={r.id}
                reward={r}
                merchant={merchant}
                catalog={catalog}
                client={client}
                unlocked={false}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* Need more points? */}
      <section className="px-5 mt-10">
        <header className="mb-4">
          <h2 className="text-[20px] font-semibold tracking-tight">Need more points?</h2>
          <p className="text-[12.5px] text-[var(--text-muted)] mt-1">
            Three easy ways to top up your balance
          </p>
        </header>
        <div className="flex flex-col gap-3">
          <EarnRow
            href={`/${merchant.slug}/offers`}
            icon={Share2}
            title="Refer a friend"
            body="Share your code — you both win"
            points="+100"
            brandColor={merchant.branding.brandColor}
          />
          <EarnRow
            href={merchant.business.googleReviewUrl}
            external
            iconNode={<GoogleG />}
            title="Review on Google"
            body="Tell others about your experience"
            points="+100"
            brandColor={merchant.branding.brandColor}
          />
          <EarnRow
            href={`/${merchant.slug}/scan`}
            icon={QrCode}
            title="Visit our clinic"
            body="Scan in at your next appointment"
            points="+50"
            brandColor={merchant.branding.brandColor}
          />
        </div>
      </section>

      {/* How earning works */}
      <section className="px-5 mt-10">
        <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
          <p className="text-[15px] font-semibold tracking-tight mb-3">
            How {merchant.branding.cashName} works
          </p>
          <p className="text-[13px] text-[var(--text-soft)] leading-relaxed">
            {merchant.rewards.description}
          </p>
        </div>
      </section>
    </div>
  );
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18c-.44-1.32-.69-2.73-.69-4.18s.25-2.86.69-4.18v-5.7H4.34A21.98 21.98 0 0 0 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

function EarnRow({
  href,
  external,
  icon: Icon,
  iconNode,
  title,
  body,
  points,
  brandColor,
}: {
  href: string;
  external?: boolean;
  icon?: typeof Share2;
  iconNode?: React.ReactNode;
  title: string;
  body: string;
  points: string;
  brandColor: string;
}) {
  const inner = (
    <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-4 flex items-center gap-3.5 active:scale-[0.99] transition shadow-[var(--shadow-card)]">
      <span
        className="size-11 rounded-full flex items-center justify-center shrink-0"
        style={{ background: "var(--blush)", color: brandColor }}
      >
        {iconNode ?? (Icon ? <Icon className="size-5" strokeWidth={1.8} /> : null)}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-semibold leading-tight tracking-tight">{title}</p>
        <p className="text-[12px] text-[var(--text-muted)] leading-relaxed mt-0.5">{body}</p>
      </div>
      <span
        className="font-figures text-[15px] px-3 h-8 rounded-full flex items-center shrink-0"
        style={{ background: `${brandColor}14`, color: brandColor }}
      >
        {points}
      </span>
      <ChevronRight className="size-4 text-[var(--text-muted)] shrink-0" />
    </div>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return <Link href={href}>{inner}</Link>;
}

function RewardListItem({
  reward,
  merchant,
  catalog,
  client,
  unlocked,
}: {
  reward: CatalogReward;
  merchant: Merchant;
  catalog: CatalogProduct[];
  client: Client | null;
  unlocked: boolean;
}) {
  const includedProduct = catalog.find((p) => p.id === reward.includedProductId);
  const eligibleForIncluded = includedProduct
    ? isEligibleForProduct(client, includedProduct)
    : true;
  const displayName =
    includedProduct && !eligibleForIncluded
      ? `${reward.discountPercent}% off ${includedProduct.publicDisplayName}`
      : reward.name;
  const showImage = includedProduct ? eligibleForIncluded : true;

  return (
    <article className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex items-center gap-4 p-3">
      <div
        className="size-20 rounded-xl shrink-0 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${merchant.branding.brandColor}1a 0%, ${merchant.branding.brandColor}38 100%)`,
        }}
      >
        {showImage ? (
          <SafeImage
            src={reward.cover}
            alt={displayName}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Gift
              className="size-7 opacity-60"
              strokeWidth={1.4}
              style={{ color: merchant.branding.brandColor }}
            />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-semibold leading-snug tracking-tight line-clamp-2">
          {displayName}
        </p>
        <p className="text-[11.5px] text-[var(--text-muted)] mt-1">
          {reward.convertibleToCashAud
            ? `Can convert to ${formatCurrency(reward.convertibleToCashAud, merchant.business.currency)} ${merchant.branding.cashName}`
            : `Valid for ${reward.expiresInDays} days`}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[10px] font-bold tracking-wide"
            style={{
              background: unlocked
                ? `${merchant.branding.brandColor}1a`
                : "rgba(0,0,0,0.06)",
              color: unlocked
                ? merchant.branding.brandColor
                : "var(--text-muted)",
            }}
          >
            {!unlocked ? <Lock className="size-2.5" strokeWidth={2.6} /> : null}
            {reward.unlocksAtPoints} PTS
          </span>
        </div>
      </div>
    </article>
  );
}
