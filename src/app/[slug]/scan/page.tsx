import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, QrCode, ScanLine, Sparkles } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { getCurrentClient } from "@/lib/auth";

export default async function ScanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const client = await getCurrentClient(slug);
  const firstName = client?.name?.split(" ")[0] ?? null;

  return (
    <div className="flex flex-col pb-10 min-h-full">
      {/* Top bar */}
      <header className="px-5 pt-5 pb-2 flex items-center justify-between safe-top">
        <Link
          href={`/${merchant.slug}`}
          className="size-10 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center"
          aria-label="Back"
        >
          <ArrowLeft className="size-4" strokeWidth={1.8} />
        </Link>
        <h1 className="text-[15px] font-semibold tracking-tight">Scan</h1>
        <span className="size-10" />
      </header>

      {/* Big scanner panel */}
      <section className="px-5 mt-6">
        <div
          className="rounded-[28px] p-7 text-[var(--brand-fg)] relative overflow-hidden text-center"
          style={{
            background: `linear-gradient(160deg, ${merchant.branding.brandColor} 0%, ${merchant.branding.brandColor}DD 100%)`,
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold opacity-75">
            Earn on every visit
          </p>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight mt-3">
            {firstName ? `${firstName}, show this in clinic` : "Show this in clinic"}
          </h2>
          <p className="text-[13px] opacity-90 mt-2 leading-relaxed max-w-[80%] mx-auto">
            Your reception team scans this code at checkout to credit you{" "}
            {merchant.branding.cashName} and points automatically.
          </p>

          {/* QR placeholder card */}
          <div className="mt-7 mx-auto w-[220px] h-[220px] rounded-2xl bg-white p-4 flex items-center justify-center shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]">
            <div className="w-full h-full rounded-xl bg-[var(--surface-2)] flex items-center justify-center relative">
              <QrCode
                className="size-32"
                strokeWidth={1}
                style={{ color: merchant.branding.brandColor }}
              />
              {/* Scanning line */}
              <div
                className="absolute inset-x-6 top-1/2 h-[2px] rounded-full opacity-60"
                style={{
                  background: `linear-gradient(90deg, transparent, ${merchant.branding.brandColor}, transparent)`,
                }}
              />
            </div>
          </div>

          <p className="mt-5 text-[12px] font-semibold tracking-tight opacity-90">
            {client?.id
              ? `Member ID · ${client.id.toUpperCase()}`
              : "Sign in to activate your card"}
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 mt-9">
        <h3 className="text-[18px] font-semibold tracking-tight mb-4">
          How earning works
        </h3>
        <div className="flex flex-col gap-3">
          <Step
            n={1}
            title="Book or walk in"
            body="Schedule any treatment with our team."
            brandColor={merchant.branding.brandColor}
          />
          <Step
            n={2}
            title="Show your code at checkout"
            body="The reception team scans this screen to log your visit."
            brandColor={merchant.branding.brandColor}
          />
          <Step
            n={3}
            title="Watch your balance climb"
            body={`Every visit earns 10% back in ${merchant.branding.cashName} plus reward points.`}
            brandColor={merchant.branding.brandColor}
          />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 mt-9">
        <Link
          href={`/${merchant.slug}/booking`}
          className="h-12 rounded-full flex items-center justify-center gap-2 text-[14px] font-semibold text-[var(--brand-fg)] tracking-tight active:scale-[0.98] transition"
          style={{ background: merchant.branding.brandColor }}
        >
          <Sparkles className="size-4" strokeWidth={2} />
          Book your next visit
        </Link>
        <div className="mt-3 text-[11.5px] text-[var(--text-muted)] text-center flex items-center justify-center gap-1.5">
          <ScanLine className="size-3.5" strokeWidth={1.6} /> Demo screen — production version uses a live QR
        </div>
      </section>
    </div>
  );
}

function Step({
  n,
  title,
  body,
  brandColor,
}: {
  n: number;
  title: string;
  body: string;
  brandColor: string;
}) {
  return (
    <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-4 flex items-start gap-4">
      <span
        className="size-9 rounded-full flex items-center justify-center text-[14px] font-bold shrink-0"
        style={{
          background: `${brandColor}1a`,
          color: brandColor,
        }}
      >
        {n}
      </span>
      <div className="flex-1">
        <p className="text-[14px] font-semibold leading-tight tracking-tight">
          {title}
        </p>
        <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed mt-1">
          {body}
        </p>
      </div>
    </div>
  );
}
