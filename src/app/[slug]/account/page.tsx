import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  MapPin,
  Phone,
  Star,
  LogOut,
  Share2,
  Crown,
  ArrowRight,
} from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";
import { getCurrentClient } from "@/lib/auth";

export default async function AccountPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);

  // ── Signed-out: premium sign-in CTA ─────────────────────────────
  if (!client) {
    return (
      <>
        <TopBar title="Profile" eyebrow="Account" />
        <div className="px-5 pt-16 flex flex-col items-center text-center gap-5">
          <div
            className="size-20 rounded-full flex items-center justify-center"
            style={{ background: "var(--blush)", color: merchant.branding.brandColor }}
          >
            <Star className="size-8" strokeWidth={1.6} />
          </div>
          <div>
            <p className="font-display text-[24px] tracking-[-0.02em]">Sign in to your account</p>
            <p className="text-[14px] text-[var(--text-soft)] mt-2 leading-relaxed max-w-[280px]">
              Track your {merchant.branding.cashName}, rewards, bookings and member perks in one place.
            </p>
          </div>
          <Link
            href={`/${merchant.slug}/login`}
            className="mt-2 h-12 px-8 rounded-full flex items-center justify-center gap-2 text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
            style={{ background: merchant.branding.brandColor }}
          >
            Sign in <ArrowRight className="size-4" strokeWidth={2} />
          </Link>
        </div>
      </>
    );
  }

  const isGold = client.tier === "Gold" || client.tier === "Platinum";
  const cash = formatCurrency(client.cashBalanceCents / 100, merchant.business.currency);

  return (
    <>
      <TopBar title="Profile" eyebrow="Account" />
      <div className="flex flex-col gap-7 pb-8 pt-2">
        <section className="px-5 flex items-center gap-4">
          <div
            className="size-16 rounded-full flex items-center justify-center font-display text-[24px] text-[var(--brand-fg)] shrink-0"
            style={{ background: merchant.branding.brandColor }}
          >
            {client.name.trim()[0]?.toUpperCase() ?? "?"}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-[26px] leading-none tracking-[-0.02em]">{client.name}</h1>
              <span
                className="text-[10.5px] font-semibold tracking-tight px-2.5 h-6 rounded-full flex items-center gap-1"
                style={
                  isGold
                    ? { background: "var(--gold)", color: "#2A1F26" }
                    : { background: "var(--blush)", color: merchant.branding.brandColor }
                }
              >
                {isGold ? <Crown className="size-3" strokeWidth={2.2} /> : null}
                {client.tier}
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] mt-1.5 truncate">{client.email}</p>
          </div>
        </section>

        <section className="px-5 grid grid-cols-2 gap-3">
          <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5 shadow-[var(--shadow-card)]">
            <p className="label text-[var(--text-muted)] leading-none">Points</p>
            <p className="font-figures text-[26px] leading-none mt-2" style={{ color: merchant.branding.brandColor }}>
              {client.pointsBalance.toLocaleString()}
            </p>
          </div>
          <div className="rounded-[20px] bg-[var(--surface)] border border-[var(--border)] p-5 shadow-[var(--shadow-card)]">
            <p className="label text-[var(--text-muted)] leading-none">{merchant.branding.cashName}</p>
            <p className="font-figures text-[26px] leading-none mt-2" style={{ color: merchant.branding.brandColor }}>
              {cash}
            </p>
          </div>
        </section>

        <section className="px-5">
          <ul className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
            <AccountRow href={`/${merchant.slug}/rewards`} label="My rewards" />
            <AccountRow href={`/${merchant.slug}/memberships`} label="My membership" hint={client.tier} />
            <AccountRow href={`/${merchant.slug}/account/orders`} label="Past treatments" hint={String(client.visitsCount)} />
            <AccountRow href={`/${merchant.slug}/cart`} label="Your bag" />
            <AccountRow href={`/${merchant.slug}/financing`} label="Pay over time" />
          </ul>
        </section>

        <section className="px-5">
          <p className="label text-[var(--text-muted)] mb-3 px-1">Share the love</p>
          <Link
            href={`/${merchant.slug}/offers`}
            className="block rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 active:scale-[0.99] transition shadow-[var(--shadow-card)]"
          >
            <div className="flex items-start gap-3.5">
              <div
                className="size-10 rounded-full flex items-center justify-center text-[var(--brand-fg)] shrink-0"
                style={{ background: merchant.branding.brandColor }}
              >
                <Share2 className="size-4" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <p className="font-display text-[18px] leading-none tracking-tight">Give $50, get $50</p>
                <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed mt-1.5">
                  Share your code. They get $50 off their first treatment. You get $50 in{" "}
                  {merchant.branding.cashName}.
                </p>
              </div>
            </div>
          </Link>
        </section>

        <section className="px-5">
          <p className="label text-[var(--text-muted)] mb-3 px-1">About {merchant.name}</p>
          <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
            <div className="p-5 flex items-start gap-3">
              <MapPin className="size-4 text-[var(--text-muted)] mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-[13.5px] leading-relaxed">{merchant.business.address}</p>
                <p className="text-[12px] text-[var(--text-muted)] mt-1">{merchant.business.openingHours}</p>
              </div>
            </div>
            <a href={`tel:${merchant.business.phone.replace(/\s+/g, "")}`} className="p-5 flex items-center gap-3">
              <Phone className="size-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.8} />
              <p className="text-[13.5px]">{merchant.business.phone}</p>
            </a>
            <a
              href={merchant.business.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 flex items-center gap-3"
            >
              <Star className="size-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.8} />
              <p className="text-[13.5px]">Leave a Google review</p>
              <ChevronRight className="size-4 text-[var(--text-muted)] ml-auto" />
            </a>
          </div>
        </section>

        <section className="px-5">
          <form action={`/${merchant.slug}/logout`} method="post">
            <button
              type="submit"
              className="w-full h-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[13px] font-semibold text-[var(--text-muted)] flex items-center justify-center gap-2 tracking-tight active:scale-[0.99] transition"
            >
              <LogOut className="size-4" strokeWidth={1.8} /> Sign out
            </button>
          </form>
        </section>
      </div>
    </>
  );
}

function AccountRow({ href, label, hint }: { href: string; label: string; hint?: string }) {
  return (
    <li>
      <Link href={href} className="flex items-center justify-between px-5 py-4 active:bg-black/[0.03] transition">
        <span className="text-[14px] font-medium tracking-tight">{label}</span>
        <span className="flex items-center gap-2 text-[var(--text-muted)] text-[13px]">
          {hint ? <span>{hint}</span> : null}
          <ChevronRight className="size-4" />
        </span>
      </Link>
    </li>
  );
}
