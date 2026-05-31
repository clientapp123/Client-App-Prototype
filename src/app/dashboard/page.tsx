import Link from "next/link";
import { getAllMerchants } from "@/data/merchants";
import { ArrowUpRight, ExternalLink, Plus } from "lucide-react";

export default function DashboardHome() {
  const merchants = getAllMerchants();

  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      <header className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-[var(--text)] flex items-center justify-center text-[var(--bg)] font-display text-[17px] leading-none">
              L
            </div>
            <div>
              <p className="font-display text-[16px] leading-none tracking-tight">LeadGenAI · Clinic Apps</p>
              <p className="text-[11px] text-[var(--text-muted)] mt-1.5 label">Agency dashboard</p>
            </div>
          </div>
          <button className="h-10 px-4 rounded-xl bg-[var(--text)] text-[var(--bg)] text-[13px] font-semibold flex items-center gap-2 tracking-tight">
            <Plus className="size-4" strokeWidth={2} /> Add merchant
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
        <section>
          <div className="grid grid-cols-4 gap-3">
            <Stat label="Merchants" value={String(merchants.length)} />
            <Stat label="Active patients" value="247" />
            <Stat label="MRR" value="$3,840" trend="+12%" />
            <Stat label="Bookings · 7d" value="58" trend="+8%" />
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="label text-[var(--text-muted)] mb-1.5">Roster</p>
              <h2 className="font-display text-[28px] leading-none tracking-[-0.025em]">Your merchants</h2>
            </div>
            <p className="text-[12px] text-[var(--text-muted)] tracking-tight">Click a card to preview their app</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {merchants.map((m) => (
              <article
                key={m.slug}
                className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden hover:border-[var(--border-strong)] transition flex flex-col"
              >
                <div
                  className="h-28 flex items-end p-5 relative"
                  style={{
                    background: `linear-gradient(135deg, ${m.branding.brandColor} 0%, ${m.branding.brandColor}CC 100%)`,
                  }}
                >
                  <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(60% 50% at 100% 0%, white, transparent 70%)" }} />
                  <div className="relative flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center text-white font-display text-[17px] leading-none">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-semibold leading-tight tracking-tight">{m.name}</p>
                      <p className="text-white/80 text-[11px] tracking-tight">{m.business.address.split(",").pop()?.trim()}</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col gap-4">
                  <p className="text-[13.5px] text-[var(--text-soft)] leading-relaxed line-clamp-2">{m.tagline}</p>
                  <div className="grid grid-cols-3 gap-2">
                    <Mini label="Products" value={String(m.products.length)} />
                    <Mini label="Plans" value={String(m.memberships.length)} />
                    <Mini label="Offers" value={String(m.offers.length)} />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Link
                      href={`/dashboard/${m.slug}`}
                      className="flex-1 h-10 rounded-xl bg-[var(--text)] text-[var(--bg)] text-[13px] font-semibold flex items-center justify-center gap-1.5 tracking-tight"
                    >
                      Preview app <ArrowUpRight className="size-3.5" />
                    </Link>
                    <Link
                      href={`/${m.slug}`}
                      target="_blank"
                      className="h-10 px-3 rounded-xl border border-[var(--border-strong)] text-[13px] font-semibold flex items-center gap-1.5 tracking-tight"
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
    <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 flex flex-col gap-1">
      <p className="label text-[var(--text-muted)]">{label}</p>
      <p className="font-figures text-[30px] leading-none mt-1">{value}</p>
      {trend ? <p className="text-[11px] text-emerald-600 font-semibold mt-1 tracking-tight">{trend} this week</p> : null}
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[var(--bg)] px-3 py-2.5">
      <p className="label text-[var(--text-muted)] leading-none">{label}</p>
      <p className="font-figures text-[15px] leading-none mt-1">{value}</p>
    </div>
  );
}
