import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Sparkles } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { formatCurrency } from "@/lib/utils";

export default async function MerchantHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const featuredOffer = merchant.offers[0];
  const featuredMembership =
    merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0];
  const popular = merchant.products.slice(0, 4);
  const greeting = greetingFor(new Date());

  return (
    <div className="flex flex-col">
      {/* HERO — editorial brand envelope */}
      <section
        className="relative pt-12 pb-10 px-6 safe-top text-[var(--brand-fg)] overflow-hidden"
        style={{
          background: `radial-gradient(120% 100% at 0% 0%, ${merchant.branding.brandColor}EE, ${merchant.branding.brandColor})`,
        }}
      >
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 80% 10%, white, transparent 60%)`,
          }} />

        <div className="relative flex items-center justify-between mb-10">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-[19px] leading-none tracking-tight">
              {merchant.name}
            </span>
          </div>
          <Link
            href={`/${merchant.slug}/account`}
            className="size-9 rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/10 flex items-center justify-center text-[13px] font-medium"
            aria-label="Account"
          >
            S
          </Link>
        </div>

        <div className="relative">
          <p className="label opacity-70 mb-2">{greeting}</p>
          <h1 className="font-display text-[44px] leading-[1.05] tracking-[-0.02em] mb-2">
            Sety<span className="opacity-50">.</span>
          </h1>
          <p className="opacity-80 leading-relaxed text-[15px] max-w-[85%]">
            {merchant.tagline}
          </p>
        </div>

        <div className="relative mt-8 flex items-end gap-6">
          <Stat
            label={merchant.branding.cashName}
            value={formatCurrency(45, merchant.business.currency)}
          />
          <span className="w-px h-10 bg-white/20" />
          <Stat label="Tier" value="Silver" />
          <span className="w-px h-10 bg-white/20" />
          <Stat label="Visits" value="7" />
        </div>
      </section>

      {/* QUICK ACTIONS — refined cards */}
      <section className="px-5 grid grid-cols-2 gap-2.5 -mt-5 relative z-10">
        <QuickCard
          href={`/${merchant.slug}/booking`}
          icon={<CalendarDays className="size-[18px]" strokeWidth={1.6} />}
          title="Book treatment"
          meta="Next slot tomorrow 10am"
          brandColor={merchant.branding.brandColor}
        />
        <QuickCard
          href={`/${merchant.slug}/rewards`}
          icon={<Sparkles className="size-[18px]" strokeWidth={1.6} />}
          title={merchant.branding.cashName}
          meta={`${formatCurrency(45, merchant.business.currency)} to spend`}
          brandColor={merchant.branding.brandColor}
        />
      </section>

      {/* FEATURED OFFER — editorial banner */}
      {featuredOffer ? (
        <section className="px-5 mt-8">
          <Link
            href={featuredOffer.ctaHref}
            className="block rounded-[28px] overflow-hidden text-white relative active:scale-[0.995] transition"
            style={{
              background:
                "linear-gradient(135deg, #1a1814 0%, #2a261f 50%, #1a1814 100%)",
            }}
          >
            <div className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{
                background: `radial-gradient(60% 50% at 100% 0%, ${merchant.branding.brandColor}, transparent)`,
              }} />
            <div className="relative p-6 flex flex-col gap-5">
              <div className="flex items-start justify-between">
                <span className="label opacity-60">Limited offer</span>
                <span className="text-xs opacity-50">
                  Ends {formatDate(featuredOffer.expiresAt)}
                </span>
              </div>
              <h2 className="font-display text-[28px] leading-[1.05] tracking-tight max-w-[90%]">
                {featuredOffer.title}
              </h2>
              <p className="text-sm opacity-80 leading-relaxed max-w-[85%]">
                {featuredOffer.subtitle}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium mt-1">
                {featuredOffer.ctaLabel}
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </Link>
        </section>
      ) : null}

      {/* POPULAR TREATMENTS — editorial grid */}
      <section className="px-5 mt-10">
        <header className="flex items-end justify-between mb-4">
          <div>
            <p className="label text-[var(--text-muted)] mb-1">The shop</p>
            <h2 className="font-display text-[22px] tracking-tight">Popular treatments</h2>
          </div>
          <Link
            href={`/${merchant.slug}/shop`}
            className="text-xs label flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text)] transition"
          >
            See all <ArrowUpRight className="size-3" />
          </Link>
        </header>
        <div className="grid grid-cols-2 gap-3">
          {popular.map((p, i) => (
            <Link
              key={p.id}
              href={`/${merchant.slug}/shop/${p.id}`}
              className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col active:scale-[0.98] transition"
            >
              <div
                className="aspect-square relative overflow-hidden"
                style={{
                  background: `linear-gradient(${135 + i * 15}deg, ${merchant.branding.brandColor}18 0%, ${merchant.branding.brandColor}38 100%)`,
                }}
              >
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="label text-[var(--text)] opacity-50">{p.category}</span>
                </div>
              </div>
              <div className="p-3.5 flex flex-col gap-1">
                <p className="font-display text-[15px] leading-snug tracking-tight">
                  {p.name}
                </p>
                <p className="font-display text-[18px] tracking-tight">
                  {formatCurrency(p.price, merchant.business.currency)}
                  {p.durationMinutes ? (
                    <span className="text-[var(--text-muted)] text-xs font-sans ml-1.5">
                      · {p.durationMinutes}min
                    </span>
                  ) : null}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* MEMBERSHIP — editorial centerpiece */}
      {featuredMembership ? (
        <section className="px-5 mt-12">
          <Link
            href={`/${merchant.slug}/memberships`}
            className="block relative rounded-[28px] overflow-hidden border border-[var(--border)] bg-[var(--surface)] active:scale-[0.995] transition"
          >
            <div
              className="absolute top-0 right-0 w-1/2 h-full opacity-[0.06]"
              style={{
                background: `radial-gradient(circle at 100% 0%, ${merchant.branding.brandColor}, transparent 70%)`,
              }}
            />
            <div className="relative p-6 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="label mb-2"
                    style={{ color: merchant.branding.brandColor }}
                  >
                    Membership · Most loved
                  </p>
                  <h2 className="font-display text-[28px] leading-[1.05] tracking-tight">
                    {featuredMembership.name}
                  </h2>
                  <p className="text-sm text-[var(--text-soft)] mt-1.5 max-w-[85%]">
                    {featuredMembership.tagline}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-[32px] tracking-tight leading-none">
                    {formatCurrency(featuredMembership.price, merchant.business.currency)}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1">
                    per {featuredMembership.cadence}
                  </p>
                </div>
              </div>
              <ul className="flex flex-col gap-2 mt-1">
                {featuredMembership.perks.slice(0, 3).map((perk) => (
                  <li
                    key={perk}
                    className="text-sm text-[var(--text-soft)] flex items-start gap-2.5"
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
                <span className="text-xs text-[var(--text-muted)]">
                  {featuredMembership.perks.length} member benefits
                </span>
                <span
                  className="text-[13px] font-medium px-4 py-2 rounded-full text-[var(--brand-fg)]"
                  style={{ background: merchant.branding.brandColor }}
                >
                  Become a member
                </span>
              </div>
            </div>
          </Link>
        </section>
      ) : null}

      {/* EDUCATION — editorial editorial */}
      <section className="px-5 mt-12 mb-8">
        <header className="flex items-end justify-between mb-4">
          <div>
            <p className="label text-[var(--text-muted)] mb-1">Journal</p>
            <h2 className="font-display text-[22px] tracking-tight">From the clinic</h2>
          </div>
          <Link
            href={`/${merchant.slug}/education`}
            className="text-xs label flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text)] transition"
          >
            All <ArrowUpRight className="size-3" />
          </Link>
        </header>
        <div className="flex flex-col gap-3">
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
                    background: `linear-gradient(${135 + i * 30}deg, ${merchant.branding.brandColor}18, ${merchant.branding.brandColor}38)`,
                  }}
                >
                  <span className="absolute bottom-2 left-2 font-display text-base text-[var(--text)] opacity-50">
                    {i + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <p className="label text-[var(--text-muted)] mb-1">
                    {new Date(post.publishedAt).toLocaleDateString("en-AU", {
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                  <h3 className="font-display text-[17px] leading-snug tracking-tight mb-1">
                    {post.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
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
    <div className="flex flex-col gap-0.5">
      <span className="label opacity-65">{label}</span>
      <span className="font-display text-[22px] tracking-tight leading-none">{value}</span>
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
      className="rounded-2xl bg-[var(--surface)] p-4 flex flex-col gap-2 border border-[var(--border)] active:scale-[0.98] transition"
    >
      <span
        className="size-9 rounded-full flex items-center justify-center"
        style={{ background: `${brandColor}14`, color: brandColor }}
      >
        {icon}
      </span>
      <div className="mt-1.5">
        <p className="text-[14px] font-medium leading-tight">{title}</p>
        <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{meta}</p>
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
