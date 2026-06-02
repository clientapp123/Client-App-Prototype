import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Lock, Sparkles, Stethoscope, UserRound } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { formatCurrency } from "@/lib/utils";
import { getCurrentClient } from "@/lib/auth";
import { getPublicProductView, isEligibleForProduct, lowestPriceAud } from "@/lib/catalog";
import type { CatalogProduct } from "@/lib/types";

export default async function MerchantHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);

  const featuredOffer = merchant.offers[0];
  const featuredMembership =
    merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0];
  const catalog: CatalogProduct[] = merchant.catalogProducts ?? [];
  const popular = catalog.slice(0, 4);
  const greeting = greetingFor(new Date());

  const firstName = client?.name?.split(" ")[0] ?? "Welcome";
  const initial = client?.name?.trim()?.[0]?.toUpperCase() ?? null;
  const cashValue = client
    ? formatCurrency(client.cashBalanceCents / 100, merchant.business.currency)
    : "—";
  const tierValue = client?.tier ?? "—";
  const visitsValue = client ? String(client.visitsCount) : "—";
  const cashCta = client
    ? `${cashValue} to spend`
    : "Sign in to view your balance";

  return (
    <div className="flex flex-col">
      {/* HERO — editorial brand envelope */}
      <section
        className="relative pt-14 pb-12 px-6 safe-top text-[var(--brand-fg)] overflow-hidden"
        style={{
          background: `linear-gradient(160deg, ${merchant.branding.brandColor} 0%, ${merchant.branding.brandColor}E0 60%, ${merchant.branding.brandColor}F0 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            background: `radial-gradient(60% 50% at 100% 0%, rgba(255,255,255,0.7), transparent 70%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-30 pointer-events-none mix-blend-overlay"
          style={{
            background: `radial-gradient(40% 30% at 0% 100%, #000, transparent 70%)`,
          }}
        />

        <div className="relative flex items-center justify-between mb-12">
          <p className="text-[13px] font-medium tracking-tight opacity-90">
            {merchant.name}
          </p>
          <div className="flex items-center gap-3">
            {!client ? (
              <Link
                href={`/${merchant.slug}/login`}
                className="text-[12px] font-medium tracking-tight px-3 h-8 rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/15 flex items-center"
              >
                Sign in
              </Link>
            ) : null}
            <Link
              href={`/${merchant.slug}/account`}
              className="size-9 rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/15 flex items-center justify-center text-[13px] font-medium"
              aria-label="Account"
            >
              {initial ?? <UserRound className="size-4" strokeWidth={1.7} />}
            </Link>
          </div>
        </div>

        <div className="relative">
          <p className="label opacity-65 mb-3">{greeting}</p>
          <h1 className="font-display text-[56px] leading-[0.95] tracking-[-0.035em] mb-3">
            {firstName}
            <span className="italic font-display opacity-65">.</span>
          </h1>
          <p className="opacity-85 leading-[1.45] text-[15px] max-w-[78%]">
            {merchant.tagline}
          </p>
        </div>

        <div className="relative mt-10 flex items-end gap-7">
          <Stat label={merchant.branding.cashName} value={cashValue} />
          <span className="w-px h-12 bg-white/25" />
          <Stat label="Tier" value={tierValue} />
          <span className="w-px h-12 bg-white/25" />
          <Stat label="Visits" value={visitsValue} />
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="px-5 grid grid-cols-2 gap-2.5 -mt-6 relative z-10">
        <QuickCard
          href={`/${merchant.slug}/booking`}
          icon={<CalendarDays className="size-[18px]" strokeWidth={1.6} />}
          title="Book treatment"
          meta="Next slot tomorrow 10am"
          brandColor={merchant.branding.brandColor}
        />
        <QuickCard
          href={client ? `/${merchant.slug}/rewards` : `/${merchant.slug}/login`}
          icon={<Sparkles className="size-[18px]" strokeWidth={1.6} />}
          title={merchant.branding.cashName}
          meta={cashCta}
          brandColor={merchant.branding.brandColor}
        />
      </section>

      {/* FEATURED OFFER */}
      {featuredOffer ? (
        <section className="px-5 mt-9">
          <Link
            href={featuredOffer.ctaHref}
            className="block rounded-[28px] overflow-hidden text-white relative active:scale-[0.995] transition"
            style={{
              background:
                "linear-gradient(135deg, #1a1814 0%, #2d2823 50%, #1a1814 100%)",
            }}
          >
            <div
              className="absolute inset-0 opacity-25 mix-blend-overlay"
              style={{
                background: `radial-gradient(60% 60% at 100% 0%, ${merchant.branding.brandColor}, transparent)`,
              }}
            />
            <div className="absolute -top-10 -right-10 size-40 rounded-full opacity-15 blur-2xl"
              style={{ background: merchant.branding.brandColor }} />
            <div className="relative p-7 flex flex-col gap-5">
              <div className="flex items-start justify-between">
                <span className="label opacity-55">Limited</span>
                <span className="text-[11px] opacity-50 tracking-wide">
                  Ends {formatDate(featuredOffer.expiresAt)}
                </span>
              </div>
              <h2 className="font-display text-[32px] leading-[1.0] tracking-[-0.025em] max-w-[88%]">
                {featuredOffer.title}
              </h2>
              <p className="text-[14px] opacity-80 leading-[1.5] max-w-[85%]">
                {featuredOffer.subtitle}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium mt-1 tracking-tight">
                {featuredOffer.ctaLabel}
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </Link>
        </section>
      ) : null}

      {/* POPULAR TREATMENTS */}
      <section className="px-5 mt-11">
        <header className="flex items-end justify-between mb-5">
          <div>
            <p className="label text-[var(--text-muted)] mb-1.5">The shop</p>
            <h2 className="font-display text-[26px] tracking-[-0.025em] leading-none">
              Popular treatments
            </h2>
          </div>
          <Link
            href={`/${merchant.slug}/shop`}
            className="label flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text)] transition"
          >
            See all <ArrowUpRight className="size-3" />
          </Link>
        </header>
        <div className="grid grid-cols-2 gap-3">
          {popular.map((p, i) => {
            const isEligible = isEligibleForProduct(client, p);
            const view = getPublicProductView(p, isEligible);
            const priceLabel = view.showPrice
              ? formatCurrency(lowestPriceAud(p.pricing), merchant.business.currency)
              : "Book consult";
            return (
              <Link
                key={p.id}
                href={`/${merchant.slug}/shop/${p.id}`}
                className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col active:scale-[0.98] transition"
              >
                <div
                  className="aspect-square relative overflow-hidden"
                  style={{
                    background: view.showImage
                      ? `linear-gradient(${135 + i * 15}deg, ${merchant.branding.brandColor}1a 0%, ${merchant.branding.brandColor}3a 100%)`
                      : `linear-gradient(160deg, var(--surface), color-mix(in srgb, ${merchant.branding.brandColor} 8%, var(--surface)))`,
                  }}
                >
                  {view.showImage && p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.image}
                      alt={view.displayName}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : !view.showImage ? (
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
                      <span
                        className="absolute bottom-2.5 left-3 label tracking-tight"
                        style={{ color: merchant.branding.brandColor }}
                      >
                        Consult required
                      </span>
                    </>
                  ) : null}
                  {view.showImage ? (
                    <span className="absolute bottom-2.5 left-3 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                      {p.brand}
                    </span>
                  ) : null}
                </div>
                <div className="p-3.5 flex flex-col gap-1.5">
                  <p className="text-[13.5px] font-semibold leading-tight tracking-tight">
                    {view.displayName}
                  </p>
                  <p className="font-figures text-[19px] leading-none">
                    {priceLabel}
                    {view.showPrice && p.durationMinutes ? (
                      <span className="text-[var(--text-muted)] text-[11px] font-sans font-normal ml-1.5 tracking-normal">
                        · {p.durationMinutes}min
                      </span>
                    ) : null}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* MEMBERSHIP CENTREPIECE */}
      {featuredMembership ? (
        <section className="px-5 mt-12">
          <Link
            href={`/${merchant.slug}/memberships`}
            className="block relative rounded-[28px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] active:scale-[0.995] transition"
          >
            <div
              className="absolute top-0 right-0 w-3/5 h-full opacity-[0.08] pointer-events-none"
              style={{
                background: `radial-gradient(circle at 100% 0%, ${merchant.branding.brandColor}, transparent 70%)`,
              }}
            />
            <div className="relative p-6 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="label mb-2.5"
                    style={{ color: merchant.branding.brandColor }}
                  >
                    Most loved · Membership
                  </p>
                  <h3 className="font-display text-[34px] leading-[0.95] tracking-[-0.03em]">
                    {featuredMembership.name}
                  </h3>
                  <p className="text-[14px] text-[var(--text-soft)] mt-2 max-w-[90%]">
                    {featuredMembership.tagline}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-figures text-[38px] leading-none">
                    {formatCurrency(featuredMembership.price, merchant.business.currency)}
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)] mt-1.5 label">
                    per {featuredMembership.cadence}
                  </p>
                </div>
              </div>
              <ul className="flex flex-col gap-2.5 mt-1">
                {featuredMembership.perks.slice(0, 3).map((perk) => (
                  <li
                    key={perk}
                    className="text-[13.5px] text-[var(--text-soft)] flex items-start gap-2.5 leading-relaxed"
                  >
                    <span
                      className="size-1 rounded-full mt-2 shrink-0"
                      style={{ background: merchant.branding.brandColor }}
                    />
                    {perk}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[11px] text-[var(--text-muted)] tracking-tight">
                  {featuredMembership.perks.length} benefits
                </span>
                <span
                  className="text-[13px] font-medium px-4 py-2 rounded-full text-[var(--brand-fg)] tracking-tight"
                  style={{ background: merchant.branding.brandColor }}
                >
                  Become a member
                </span>
              </div>
            </div>
          </Link>
        </section>
      ) : null}

      {/* JOURNAL */}
      <section className="px-5 mt-12 mb-8">
        <header className="flex items-end justify-between mb-5">
          <div>
            <p className="label text-[var(--text-muted)] mb-1.5">Journal</p>
            <h2 className="font-display text-[26px] tracking-[-0.025em] leading-none">
              From the clinic
            </h2>
          </div>
          <Link
            href={`/${merchant.slug}/education`}
            className="label flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text)] transition"
          >
            All <ArrowUpRight className="size-3" />
          </Link>
        </header>
        <div className="flex flex-col gap-4">
          {merchant.education.slice(0, 2).map((post, i) => (
            <Link
              key={post.id}
              href={`/${merchant.slug}/education/${post.id}`}
              className="group block active:opacity-70 transition"
            >
              <article className="flex gap-4 items-start">
                <div
                  className="size-16 rounded-2xl shrink-0 overflow-hidden relative"
                  style={{
                    background: `linear-gradient(${135 + i * 30}deg, ${merchant.branding.brandColor}1a, ${merchant.branding.brandColor}3a)`,
                  }}
                >
                  <span className="absolute bottom-2 left-2.5 font-figures text-base text-[var(--text)] opacity-50">
                    {i + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <p className="label text-[var(--text-muted)] mb-1.5">
                    {new Date(post.publishedAt).toLocaleDateString("en-AU", {
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                  <h3 className="text-[15px] font-semibold leading-snug tracking-tight mb-1">
                    {post.title}
                  </h3>
                  <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="label opacity-65">{label}</span>
      <span className="font-figures text-[26px] leading-none">{value}</span>
    </div>
  );
}

function QuickCard({
  href,
  icon,
  title,
  meta,
  brandColor,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  meta: string;
  brandColor: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-2xl bg-[var(--surface)] p-4 flex flex-col gap-3 border border-[var(--border)] active:scale-[0.98] transition"
    >
      <span
        className="size-9 rounded-full flex items-center justify-center"
        style={{ background: `${brandColor}14`, color: brandColor }}
      >
        {icon}
      </span>
      <div>
        <p className="text-[13.5px] font-semibold leading-tight tracking-tight">{title}</p>
        <p className="text-[11px] text-[var(--text-muted)] mt-1 tracking-tight">{meta}</p>
      </div>
    </Link>
  );
}

function greetingFor(d: Date) {
  const h = d.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short" });
}
