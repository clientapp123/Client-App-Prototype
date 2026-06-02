import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin, Phone, Star, LogOut, Share2 } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { formatCurrency } from "@/lib/utils";

export default async function AccountPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <>
      <TopBar title="Profile" eyebrow="Account" />
      <div className="flex flex-col gap-7 pb-8 pt-2">
        <section className="px-5 flex items-center gap-4">
          <div
            className="size-16 rounded-full flex items-center justify-center font-display text-[24px] text-[var(--brand-fg)] shrink-0"
            style={{ background: merchant.branding.brandColor }}
          >
            S
          </div>
          <div>
            <h1 className="font-display text-[26px] leading-none tracking-[-0.02em]">Sety</h1>
            <p className="text-[13px] text-[var(--text-muted)] mt-1">sety@leadgenai.com.au</p>
          </div>
        </section>

        <section className="px-5">
          <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] grid grid-cols-3 divide-x divide-[var(--border)] overflow-hidden">
            <MiniStat
              label={merchant.branding.cashName}
              value={formatCurrency(45, merchant.business.currency)}
            />
            <MiniStat label="Visits" value="7" />
            <MiniStat label="Member since" value="Jan &apos;25" />
          </div>
        </section>

        <section className="px-5">
          <ul className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
            <AccountRow href={`/${merchant.slug}/account/orders`} label="Past treatments" hint="12" />
            <AccountRow href={`/${merchant.slug}/account/bookings`} label="Upcoming bookings" hint="1" />
            <AccountRow href={`/${merchant.slug}/account/memberships`} label="My membership" hint="Glow" />
            <AccountRow href={`/${merchant.slug}/account/payment`} label="Payment methods" />
            <AccountRow href={`/${merchant.slug}/account/notifications`} label="Notifications" />
          </ul>
        </section>

        <section className="px-5">
          <p className="label text-[var(--text-muted)] mb-3 px-1">Share the love</p>
          <Link
            href={`/${merchant.slug}/offers`}
            className="block rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 active:scale-[0.99] transition"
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
                  Share your code. They get $50 off their first treatment. You get $50 in {merchant.branding.cashName}.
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
            <div className="p-5 flex items-center gap-3">
              <Phone className="size-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.8} />
              <p className="text-[13.5px]">{merchant.business.phone}</p>
            </div>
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
              className="w-full h-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[13px] font-semibold text-[var(--text-muted)] flex items-center justify-center gap-2 tracking-tight"
            >
              <LogOut className="size-4" strokeWidth={1.8} /> Sign out
            </button>
          </form>
        </section>
      </div>
    </>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 flex flex-col gap-1">
      <p className="label text-[var(--text-muted)] leading-none">{label}</p>
      <p className="font-figures text-[18px] leading-none">{value}</p>
    </div>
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
