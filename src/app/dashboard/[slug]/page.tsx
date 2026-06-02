import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Home,
  Users,
  ShoppingBag,
  CreditCard,
  LayoutGrid,
  LifeBuoy,
  LogOut,
  QrCode,
  ExternalLink,
  ArrowUpRight,
  Star,
  TrendingUp,
} from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { getAllClientsForMerchant } from "@/lib/clients";
import { formatCurrency } from "@/lib/utils";

const NAV = [
  { label: "Home", icon: Home, active: true, href: "#" },
  { label: "Client Profiles", icon: Users, href: "#clients" },
  { label: "Shop Summary", icon: ShoppingBag, href: "#shop" },
  { label: "Memberships", icon: CreditCard, href: "#memberships" },
  { label: "App Builder", icon: LayoutGrid, href: "#builder" },
];

export default async function ClinicDashboard({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const clients = getAllClientsForMerchant(slug);
  const currency = merchant.business.currency;
  const brand = merchant.branding.brandColor;

  // ── Demo figures derived from real merchant data where possible ──────────
  const activeClients = clients.length || 247;
  const topMembership =
    merchant.memberships.find((m) => m.highlight) ?? merchant.memberships[0];
  const mrr = merchant.memberships.reduce((sum, m) => sum + m.price * 14, 0) || 3840;
  const netRevenue = mrr * 3 + 12450;
  const appUserLtv = 1280;
  const clientLtv = 2640;

  return (
    <div className="min-h-dvh bg-[var(--bg)] lg:flex">
      {/* ── Sidebar (desktop) ─────────────────────────────────────────── */}
      <aside className="hidden lg:flex lg:w-64 xl:w-72 shrink-0 flex-col gap-2 bg-[var(--surface)] border-r border-[var(--border)] px-5 py-6 sticky top-0 h-dvh">
        <div className="flex items-center gap-3 px-1 mb-4">
          <div
            className="size-10 rounded-xl flex items-center justify-center text-white font-display text-[18px] leading-none shrink-0"
            style={{ background: brand }}
          >
            {merchant.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="font-display text-[15px] leading-tight tracking-tight truncate">{merchant.name}</p>
            <p className="text-[11px] text-[var(--text-muted)] label mt-0.5">Clinic portal</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 h-11 px-3 rounded-xl text-[13.5px] font-semibold tracking-tight transition ${
                item.active
                  ? "text-white"
                  : "text-[var(--text-soft)] hover:bg-[var(--bg)]"
              }`}
              style={item.active ? { background: brand } : undefined}
            >
              <item.icon className="size-[18px] shrink-0" strokeWidth={1.9} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3">
          <div className="rounded-2xl p-4 bg-[var(--blush)]">
            <div
              className="size-9 rounded-full flex items-center justify-center mb-2.5"
              style={{ background: brand, color: "#fff" }}
            >
              <LifeBuoy className="size-4" strokeWidth={1.9} />
            </div>
            <p className="text-[13px] font-semibold tracking-tight">Need support?</p>
            <p className="text-[11.5px] text-[var(--text-soft)] leading-snug mt-1">
              Your LeadGenAI team is one tap away.
            </p>
            <a
              href="mailto:support@leadgenai.com.au"
              className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold tracking-tight"
              style={{ color: brand }}
            >
              Contact us <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <Link
            href="/dashboard"
            className="flex items-center gap-3 h-11 px-3 rounded-xl text-[13.5px] font-semibold tracking-tight text-[var(--text-soft)] hover:bg-[var(--bg)] transition"
          >
            <LogOut className="size-[18px] shrink-0" strokeWidth={1.9} /> Sign out
          </Link>
        </div>
      </aside>

      {/* ── Mobile top app-bar ────────────────────────────────────────── */}
      <header className="lg:hidden sticky top-0 z-30 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="px-4 h-14 flex items-center justify-between gap-3">
          <Link href="/dashboard" className="size-9 rounded-lg flex items-center justify-center hover:bg-[var(--bg)] shrink-0">
            <LogOut className="size-4 rotate-180" />
          </Link>
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="size-8 rounded-lg flex items-center justify-center text-white font-display text-[15px] leading-none shrink-0"
              style={{ background: brand }}
            >
              {merchant.name.charAt(0)}
            </div>
            <p className="font-display text-[14px] leading-none tracking-tight truncate">{merchant.name}</p>
          </div>
          <Link
            href={`/${merchant.slug}`}
            target="_blank"
            className="size-9 rounded-lg flex items-center justify-center hover:bg-[var(--bg)] shrink-0"
            aria-label="Open app"
          >
            <ExternalLink className="size-4" />
          </Link>
        </div>
      </header>

      {/* ── Main area ─────────────────────────────────────────────────── */}
      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 pb-24 lg:pb-8 flex flex-col gap-6">
        {/* Greeting + Scan QR */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-[24px] sm:text-[30px] leading-[1.1] tracking-[-0.03em] break-words">
              Hello {merchant.name} <span aria-hidden>👋</span>
            </h1>
            <p className="text-[13px] text-[var(--text-muted)] mt-2 tracking-tight">
              Here&apos;s how your clinic app is performing.
            </p>
          </div>
          <button className="h-11 px-4 rounded-full text-white text-[13px] font-semibold flex items-center gap-2 tracking-tight shrink-0 active:scale-[0.98] transition shadow-[var(--shadow-card)]" style={{ background: brand }}>
            <QrCode className="size-4" strokeWidth={2} /> Scan QR
          </button>
        </div>

        {/* Daily processing + Live activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2">
            <CardHead title="Daily Processing" chip="Last 7 days" />
            <div className="flex items-baseline gap-2 mb-4 min-w-0">
              <span className="font-figures tabular-nums text-[28px] sm:text-[32px] leading-none tracking-tight break-words">
                A$0
              </span>
              <span className="text-[12px] text-[var(--text-muted)] tracking-tight">processed this week</span>
            </div>
            <BarChartMock brand={brand} />
          </Card>
          <Card>
            <CardHead title="Live Activity Feed" />
            <div className="flex flex-col items-center justify-center text-center gap-2 py-8">
              <div
                className="size-12 rounded-full flex items-center justify-center"
                style={{ background: "var(--blush)", color: brand }}
              >
                <TrendingUp className="size-5" strokeWidth={1.8} />
              </div>
              <p className="text-[13px] font-semibold tracking-tight">No recent activities</p>
              <p className="text-[12px] text-[var(--text-muted)] leading-snug max-w-[200px]">
                Bookings and purchases will appear here in real time.
              </p>
            </div>
          </Card>
        </div>

        {/* Stats header with date chip */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-[18px] sm:text-[20px] leading-none tracking-[-0.02em]">Stats</h2>
          <span className="text-[11.5px] font-semibold tracking-tight px-3 h-8 rounded-full bg-[var(--surface)] border border-[var(--border)] inline-flex items-center text-[var(--text-soft)]">
            Last 7 days
          </span>
        </div>

        {/* Responsive stat grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard label="Net Revenue" value={formatCurrency(netRevenue, currency)} trend="+12%" brand={brand} chart />
          <StatCard label="MRR" value={formatCurrency(mrr, currency)} trend="+8%" brand={brand} chart />
          <StatCard label="Revenue Sources" value="3 streams" brand={brand}>
            <SourcesBreakdown brand={brand} />
          </StatCard>
          <StatCard label="App User LTV" value={formatCurrency(appUserLtv, currency)} brand={brand} chart />
          <StatCard label="Client LTV" value={formatCurrency(clientLtv, currency)} brand={brand} chart />
          <StatCard label="Top Clients" value={String(activeClients)} brand={brand}>
            <TopList items={clients.slice(0, 3).map((c) => c.name)} empty="No clients yet" />
          </StatCard>
          <StatCard label="Top Team Members" value="4" brand={brand}>
            <TopList items={["Dr. Lane", "Mia R.", "Priya S."]} empty="No team yet" />
          </StatCard>
          <StatCard label="App Users" value={String(activeClients)} trend="+5%" brand={brand} chart />
          <StatCard label="Referrals" value="18" trend="+3" brand={brand} chart />
          <StatCard label="Visits" value="324" trend="+22" brand={brand} chart />
          <StatCard label="Google Reviews" value="4.9" brand={brand}>
            <div className="flex items-center gap-0.5 mt-1" style={{ color: brand }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4" strokeWidth={0} fill="currentColor" />
              ))}
              <span className="text-[12px] text-[var(--text-muted)] ml-1.5 font-medium">128 reviews</span>
            </div>
          </StatCard>
          <StatCard
            label="Top Membership"
            value={topMembership?.name ?? "—"}
            brand={brand}
          >
            <p className="text-[12px] text-[var(--text-muted)] mt-1">
              {topMembership ? `${formatCurrency(topMembership.price, currency)}/${topMembership.cadence}` : "No plans"}
            </p>
          </StatCard>
        </div>
      </main>

      {/* ── Mobile bottom mini-nav ────────────────────────────────────── */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--surface)] border-t border-[var(--border)] px-2 pt-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] flex items-center justify-around">
        {NAV.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex flex-col items-center gap-1 px-1 py-1 min-w-0 flex-1"
            style={{ color: item.active ? brand : "var(--text-muted)" }}
          >
            <item.icon className="size-[19px]" strokeWidth={item.active ? 2.1 : 1.8} />
            <span className="text-[9px] font-semibold tracking-tight truncate max-w-full">
              {item.label.split(" ")[0]}
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}

// ── Building blocks ─────────────────────────────────────────────────────────
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 shadow-[var(--shadow-card)] min-w-0 ${className}`}>
      {children}
    </section>
  );
}

function CardHead({ title, chip }: { title: string; chip?: string }) {
  return (
    <div className="flex items-center justify-between gap-2 mb-4">
      <p className="text-[14px] font-semibold tracking-tight">{title}</p>
      {chip ? (
        <span className="text-[10.5px] font-semibold tracking-tight px-2.5 h-7 rounded-full bg-[var(--bg)] inline-flex items-center text-[var(--text-soft)] shrink-0">
          {chip}
        </span>
      ) : null}
    </div>
  );
}

function StatCard({
  label,
  value,
  trend,
  brand,
  chart,
  children,
}: {
  label: string;
  value: string;
  trend?: string;
  brand: string;
  chart?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 shadow-[var(--shadow-card)] min-w-0 flex flex-col gap-1">
      <p className="label text-[var(--text-muted)] truncate">{label}</p>
      <p className="font-figures tabular-nums text-[24px] sm:text-[26px] leading-none mt-1.5 tracking-tight break-words">
        {value}
      </p>
      {trend ? (
        <p className="text-[11px] text-emerald-600 font-semibold tracking-tight mt-0.5">{trend} this month</p>
      ) : null}
      {children}
      {chart ? <SparklineMock brand={brand} /> : null}
    </div>
  );
}

function BarChartMock({ brand }: { brand: string }) {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className="flex items-end justify-between gap-2 h-32 min-w-0">
      {days.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2 min-w-0">
          <div className="w-full flex items-end justify-center h-24">
            {/* Empty state: flat baseline track until live processing data arrives */}
            <div
              className="w-full max-w-[28px] h-1.5 rounded-full"
              style={{ background: `${brand}26` }}
            />
          </div>
          <span className="text-[10px] text-[var(--text-muted)] font-medium">{d}</span>
        </div>
      ))}
    </div>
  );
}

function SparklineMock({ brand }: { brand: string }) {
  const heights = [30, 50, 40, 65, 55, 80, 70];
  return (
    <div className="flex items-end gap-1 h-8 mt-3">
      {heights.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm"
          style={{ height: `${h}%`, background: `${brand}40` }}
        />
      ))}
    </div>
  );
}

function SourcesBreakdown({ brand }: { brand: string }) {
  const rows = [
    { label: "Memberships", pct: 52 },
    { label: "Treatments", pct: 33 },
    { label: "Retail", pct: 15 },
  ];
  return (
    <div className="flex flex-col gap-2.5 mt-3">
      {rows.map((r) => (
        <div key={r.label} className="min-w-0">
          <div className="flex items-center justify-between text-[11.5px] mb-1">
            <span className="text-[var(--text-soft)] truncate">{r.label}</span>
            <span className="font-figures tabular-nums text-[var(--text)]">{r.pct}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg)] overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: brand }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function TopList({ items, empty }: { items: string[]; empty: string }) {
  if (items.length === 0) {
    return <p className="text-[12px] text-[var(--text-muted)] mt-2">{empty}</p>;
  }
  return (
    <ul className="flex flex-col gap-1.5 mt-3">
      {items.map((name, i) => (
        <li key={`${name}-${i}`} className="flex items-center gap-2.5 min-w-0">
          <span className="size-6 rounded-full bg-[var(--blush)] flex items-center justify-center text-[10px] font-bold text-[var(--text-soft)] shrink-0">
            {i + 1}
          </span>
          <span className="text-[12.5px] font-medium tracking-tight truncate">{name}</span>
        </li>
      ))}
    </ul>
  );
}
