import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Sparkles, Calendar, Gift } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { formatCurrency } from "@/lib/utils";

export default async function MerchantHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const featuredOffer = merchant.offers[0];
  const featuredMembership = merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0];

  return (
    <div className="flex flex-col gap-6">
      {/* Hero / branded banner */}
      <section
        className="relative px-5 pt-12 pb-8 safe-top text-[var(--brand-fg)]"
        style={{ background: merchant.branding.brandColor }}
      >
        <div className="flex items-center justify-between mb-7">
          <div className="flex items-center gap-2">
            <div className="size-9 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center font-semibold">
              {merchant.name.charAt(0)}
            </div>
            <span className="text-sm font-medium opacity-90">{merchant.name}</span>
          </div>
          <Link
            href={`/${merchant.slug}/account`}
            className="size-9 rounded-full bg-white/15 backdrop-blur flex items-center justify-center text-sm font-medium"
            aria-label="Account"
          >
            S
          </Link>
        </div>
        <p className="text-xs uppercase tracking-wider opacity-70 mb-1">Welcome back</p>
        <h1 className="text-3xl font-semibold tracking-tight leading-tight mb-1">Sety</h1>
        <p className="opacity-85 leading-relaxed">{merchant.tagline}</p>

        <div className="mt-6 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-white/10 backdrop-blur p-3 flex flex-col gap-0.5">
            <p className="text-[10px] uppercase tracking-wider opacity-70">{merchant.branding.cashName}</p>
            <p className="text-lg font-semibold">{formatCurrency(45, merchant.business.currency)}</p>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur p-3 flex flex-col gap-0.5">
            <p className="text-[10px] uppercase tracking-wider opacity-70">Tier</p>
            <p className="text-lg font-semibold">{merchant.rewards.tiers[1]?.name ?? merchant.rewards.tiers[0]?.name}</p>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur p-3 flex flex-col gap-0.5">
            <p className="text-[10px] uppercase tracking-wider opacity-70">Visits</p>
            <p className="text-lg font-semibold">7</p>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="px-5 grid grid-cols-2 gap-3 -mt-4 relative z-10">
        <Link
          href={`/${merchant.slug}/booking`}
          className="rounded-2xl bg-white p-4 flex flex-col gap-2 border border-[var(--border)] shadow-sm active:scale-[0.98] transition"
        >
          <Calendar className="size-5" style={{ color: merchant.branding.brandColor }} />
          <span className="text-sm font-semibold">Book a treatment</span>
          <span className="text-xs text-[var(--text-muted)]">Next slot tomorrow 10am</span>
        </Link>
        <Link
          href={`/${merchant.slug}/rewards`}
          className="rounded-2xl bg-white p-4 flex flex-col gap-2 border border-[var(--border)] shadow-sm active:scale-[0.98] transition"
        >
          <Sparkles className="size-5" style={{ color: merchant.branding.brandColor }} />
          <span className="text-sm font-semibold">Rewards & {merchant.branding.cashName}</span>
          <span className="text-xs text-[var(--text-muted)]">{formatCurrency(45, merchant.business.currency)} to spend</span>
        </Link>
      </section>

      {/* Featured offer */}
      {featuredOffer ? (
        <section className="px-5">
          <Link
            href={featuredOffer.ctaHref}
            className="block rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-900 to-neutral-700 text-white p-6 relative"
          >
            <Gift className="size-5 opacity-70 mb-4" />
            <p className="text-xs uppercase tracking-wider opacity-70 mb-1">Limited time</p>
            <h2 className="text-xl font-semibold tracking-tight leading-tight mb-2">{featuredOffer.title}</h2>
            <p className="text-sm opacity-85 mb-5 leading-relaxed">{featuredOffer.subtitle}</p>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-white/15 backdrop-blur px-3 py-1.5 rounded-full">
              {featuredOffer.ctaLabel}
              <ArrowUpRight className="size-3.5" />
            </span>
          </Link>
        </section>
      ) : null}

      {/* Featured products */}
      <section className="px-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold tracking-tight">Popular treatments</h2>
          <Link
            href={`/${merchant.slug}/shop`}
            className="text-sm text-[var(--text-muted)] flex items-center gap-1"
          >
            See all <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {merchant.products.slice(0, 4).map((p) => (
            <Link
              key={p.id}
              href={`/${merchant.slug}/shop/${p.id}`}
              className="rounded-2xl bg-white border border-[var(--border)] overflow-hidden flex flex-col active:scale-[0.98] transition"
            >
              <div
                className="aspect-[4/3] bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center text-2xl"
                style={{
                  background: `linear-gradient(135deg, ${merchant.branding.brandColor}15, ${merchant.branding.brandColor}30)`,
                }}
              >
                ✦
              </div>
              <div className="p-3 flex flex-col gap-0.5">
                <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{p.category}</p>
                <p className="text-sm font-medium leading-tight">{p.name}</p>
                <p className="text-sm font-semibold mt-1">{formatCurrency(p.price, merchant.business.currency)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured membership */}
      {featuredMembership ? (
        <section className="px-5">
          <Link
            href={`/${merchant.slug}/memberships`}
            className="block rounded-3xl bg-white border border-[var(--border)] p-5 active:scale-[0.99] transition"
          >
            <p
              className="text-xs uppercase tracking-wider font-semibold mb-2"
              style={{ color: merchant.branding.brandColor }}
            >
              Most popular plan
            </p>
            <h2 className="text-xl font-semibold tracking-tight mb-1">{featuredMembership.name}</h2>
            <p className="text-sm text-[var(--text-muted)] mb-4">{featuredMembership.tagline}</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-semibold tracking-tight">
                {formatCurrency(featuredMembership.price, merchant.business.currency)}
                <span className="text-sm text-[var(--text-muted)] font-normal">/{featuredMembership.cadence}</span>
              </p>
              <span
                className="text-sm font-medium px-4 py-2 rounded-full text-[var(--brand-fg)]"
                style={{ background: merchant.branding.brandColor }}
              >
                See plans
              </span>
            </div>
          </Link>
        </section>
      ) : null}

      {/* Education */}
      <section className="px-5 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold tracking-tight">From the clinic</h2>
          <Link
            href={`/${merchant.slug}/education`}
            className="text-sm text-[var(--text-muted)] flex items-center gap-1"
          >
            All articles <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          {merchant.education.slice(0, 2).map((post) => (
            <Link
              key={post.id}
              href={`/${merchant.slug}/education/${post.id}`}
              className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-[var(--border)] active:scale-[0.99] transition"
            >
              <div
                className="size-14 rounded-xl shrink-0 flex items-center justify-center text-lg"
                style={{
                  background: `linear-gradient(135deg, ${merchant.branding.brandColor}15, ${merchant.branding.brandColor}30)`,
                }}
              >
                ✎
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <p className="text-sm font-semibold leading-tight">{post.title}</p>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
