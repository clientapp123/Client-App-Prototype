import Link from "next/link";
import { getAllMerchants } from "@/data/merchants";
import { ArrowUpRight, ExternalLink, Plus } from "lucide-react";

export default function DashboardHome() {
  const merchants = getAllMerchants();

  return (
    <div className="min-h-dvh bg-neutral-100">
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-black flex items-center justify-center text-white text-sm font-semibold">
              L
            </div>
            <div>
              <p className="text-sm font-semibold leading-none">LeadGenAI · Clinic Apps</p>
              <p className="text-xs text-neutral-500 mt-1">Agency dashboard</p>
            </div>
          </div>
          <button className="h-10 px-4 rounded-lg bg-black text-white text-sm font-medium flex items-center gap-2">
            <Plus className="size-4" /> Add merchant
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-8">
        <section>
          <div className="grid grid-cols-4 gap-3">
            <Stat label="Total merchants" value={String(merchants.length)} />
            <Stat label="Active patients" value="247" />
            <Stat label="MRR" value="$3,840" trend="+12%" />
            <Stat label="Bookings (7d)" value="58" trend="+8%" />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">Your merchants</h2>
            <p className="text-sm text-neutral-500">Click a card to preview their app</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {merchants.map((m) => (
              <article
                key={m.slug}
                className="rounded-2xl bg-white border border-neutral-200 overflow-hidden hover:border-neutral-300 transition flex flex-col"
              >
                <div
                  className="h-24 flex items-end p-4"
                  style={{
                    background: `linear-gradient(135deg, ${m.branding.brandColor}, ${m.branding.brandColor}CC)`,
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="size-9 rounded-lg bg-white/15 backdrop-blur flex items-center justify-center text-white font-semibold">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-semibold leading-tight">{m.name}</p>
                      <p className="text-white/80 text-xs">{m.business.address.split(",").pop()?.trim()}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex flex-col gap-3">
                  <p className="text-sm text-neutral-600 leading-relaxed line-clamp-2">{m.tagline}</p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <Mini label="Products" value={String(m.products.length)} />
                    <Mini label="Plans" value={String(m.memberships.length)} />
                    <Mini label="Offers" value={String(m.offers.length)} />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Link
                      href={`/dashboard/${m.slug}`}
                      className="flex-1 h-10 rounded-lg bg-black text-white text-sm font-medium flex items-center justify-center gap-1.5"
                    >
                      Preview app <ArrowUpRight className="size-3.5" />
                    </Link>
                    <Link
                      href={`/${m.slug}`}
                      target="_blank"
                      className="h-10 px-3 rounded-lg border border-neutral-200 text-sm font-medium flex items-center gap-1.5"
                    >
                      <ExternalLink className="size-3.5" /> Open
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ label, value, trend }: { label: string; value: string; trend?: string }) {
  return (
    <div className="rounded-2xl bg-white border border-neutral-200 p-4 flex flex-col gap-1">
      <p className="text-xs text-neutral-500 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-semibold tracking-tight">{value}</p>
      {trend ? <p className="text-xs text-green-600 font-medium">{trend} this week</p> : null}
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-neutral-50 px-2.5 py-2">
      <p className="text-[10px] uppercase tracking-wider text-neutral-500">{label}</p>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}
