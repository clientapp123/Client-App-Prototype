import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { PhoneFrame } from "@/components/preview/PhoneFrame";

const PREVIEW_ROUTES = [
  { label: "Home", path: "" },
  { label: "Shop", path: "/shop" },
  { label: "Memberships", path: "/memberships" },
  { label: "Rewards", path: "/rewards" },
  { label: "Offers", path: "/offers" },
  { label: "Booking", path: "/booking" },
  { label: "Education", path: "/education" },
  { label: "Account", path: "/account" },
];

export default async function MerchantPreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <div className="min-h-dvh bg-neutral-100">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="size-9 rounded-lg flex items-center justify-center hover:bg-neutral-100"
              aria-label="Back"
            >
              <ArrowLeft className="size-4" />
            </Link>
            <div
              className="size-9 rounded-lg flex items-center justify-center text-white font-semibold"
              style={{ background: merchant.branding.brandColor }}
            >
              {merchant.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold leading-tight">{merchant.name}</p>
              <p className="text-xs text-neutral-500">
                app.leadgenai.com.au/{merchant.slug}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/${merchant.slug}`}
              target="_blank"
              className="h-9 px-3 rounded-lg border border-neutral-200 text-sm font-medium flex items-center gap-1.5"
            >
              <ExternalLink className="size-3.5" /> Open in tab
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-[auto_1fr] gap-10 items-start">
          <PhoneFrame src={`/${merchant.slug}`} label={`${merchant.name} · Home`} />
          <div className="flex flex-col gap-6">
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                Brand
              </h2>
              <div className="rounded-2xl bg-white border border-neutral-200 p-5 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="size-12 rounded-xl"
                    style={{ background: merchant.branding.brandColor }}
                  />
                  <div>
                    <p className="text-sm font-medium">Brand color</p>
                    <p className="text-xs text-neutral-500 font-mono">{merchant.branding.brandColor}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <Field label="Cash name" value={merchant.branding.cashName} />
                  <Field label="Currency" value={merchant.business.currency} />
                  <Field label="Timezone" value={merchant.business.timezone} />
                  <Field label="Booking" value={merchant.booking.provider} />
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                Jump to screen
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {PREVIEW_ROUTES.map((r) => (
                  <Link
                    key={r.path}
                    href={`/dashboard/${merchant.slug}/screen?path=${encodeURIComponent(r.path)}`}
                    className="rounded-lg bg-white border border-neutral-200 px-3 py-2.5 text-sm font-medium hover:border-neutral-300 transition"
                  >
                    {r.label}
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                Inventory
              </h2>
              <div className="grid grid-cols-3 gap-2">
                <Stat label="Products" value={String(merchant.products.length)} />
                <Stat label="Memberships" value={String(merchant.memberships.length)} />
                <Stat label="Active offers" value={String(merchant.offers.length)} />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-neutral-500 mb-0.5">{label}</p>
      <p className="font-medium truncate">{value}</p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white border border-neutral-200 p-4">
      <p className="text-xs text-neutral-500 uppercase tracking-wider">{label}</p>
      <p className="text-xl font-semibold tracking-tight mt-1">{value}</p>
    </div>
  );
}
