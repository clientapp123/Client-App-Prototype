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
      <TopBar title="You" />
      <div className="flex flex-col gap-5 pb-6">
        <section className="px-5 flex items-center gap-4">
          <div
            className="size-16 rounded-full flex items-center justify-center text-2xl font-semibold text-[var(--brand-fg)]"
            style={{ background: merchant.branding.brandColor }}
          >
            S
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Sety</h1>
            <p className="text-sm text-[var(--text-muted)]">sety@leadgenai.com.au</p>
          </div>
        </section>

        <section className="px-5 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-white border border-[var(--border)] p-3 flex flex-col gap-0.5">
            <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {merchant.branding.cashName}
            </p>
            <p className="text-base font-semibold">{formatCurrency(45, merchant.business.currency)}</p>
          </div>
          <div className="rounded-2xl bg-white border border-[var(--border)] p-3 flex flex-col gap-0.5">
            <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Visits</p>
            <p className="text-base font-semibold">7</p>
          </div>
          <div className="rounded-2xl bg-white border border-[var(--border)] p-3 flex flex-col gap-0.5">
            <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Member since</p>
            <p className="text-base font-semibold">Jan &apos;25</p>
          </div>
        </section>

        <section className="px-5">
          <ul className="rounded-2xl bg-white border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
            <AccountRow href={`/${merchant.slug}/account/orders`} label="Past treatments" hint="12" />
            <AccountRow href={`/${merchant.slug}/account/bookings`} label="Upcoming bookings" hint="1" />
            <AccountRow href={`/${merchant.slug}/account/memberships`} label="My membership" hint="Glow" />
            <AccountRow href={`/${merchant.slug}/account/payment`} label="Payment methods" />
            <AccountRow href={`/${merchant.slug}/account/notifications`} label="Notifications" />
          </ul>
        </section>

        <section className="px-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 px-1">
            Refer & earn
          </h2>
          <Link
            href={`/${merchant.slug}/offers`}
            className="block rounded-2xl bg-white border border-[var(--border)] p-4 flex items-start gap-3 active:scale-[0.99] transition"
          >
            <div
              className="size-10 rounded-full flex items-center justify-center text-[var(--brand-fg)] shrink-0"
              style={{ background: merchant.branding.brandColor }}
            >
              <Share2 className="size-4" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">Give $50, get $50</p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Share your code. They get $50 off their first treatment. You get $50 in {merchant.branding.cashName}.
              </p>
            </div>
          </Link>
        </section>

        <section className="px-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 px-1">
            About {merchant.name}
          </h2>
          <div className="rounded-2xl bg-white border border-[var(--border)] divide-y divide-[var(--border)]">
            <div className="p-4 flex items-start gap-3">
              <MapPin className="size-4 text-[var(--text-muted)] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm">{merchant.business.address}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{merchant.business.openingHours}</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <Phone className="size-4 text-[var(--text-muted)] shrink-0" />
              <p className="text-sm">{merchant.business.phone}</p>
            </div>
            <a
              href={merchant.business.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 flex items-center gap-3"
            >
              <Star className="size-4 text-[var(--text-muted)] shrink-0" />
              <p className="text-sm">Leave a Google review</p>
              <ChevronRight className="size-4 text-[var(--text-muted)] ml-auto" />
            </a>
          </div>
        </section>

        <section className="px-5">
          <button className="w-full h-12 rounded-xl border border-[var(--border)] bg-white text-sm font-medium text-[var(--text-muted)] flex items-center justify-center gap-2">
            <LogOut className="size-4" /> Sign out
          </button>
        </section>
      </div>
    </>
  );
}

function AccountRow({ href, label, hint }: { href: string; label: string; hint?: string }) {
  return (
    <li>
      <Link href={href} className="flex items-center justify-between px-4 py-3.5 active:bg-black/5 transition">
        <span className="text-sm font-medium">{label}</span>
        <span className="flex items-center gap-2 text-[var(--text-muted)] text-sm">
          {hint ? <span>{hint}</span> : null}
          <ChevronRight className="size-4" />
        </span>
      </Link>
    </li>
  );
}
