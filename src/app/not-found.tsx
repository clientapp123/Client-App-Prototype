import Link from "next/link";
import { getAllMerchants } from "@/data/merchants";

export default async function NotFound() {
  const merchants = await Promise.resolve(getAllMerchants());
  return (
    <div className="min-h-dvh flex items-center justify-center px-6 py-12 bg-[var(--bg)]">
      <div className="w-full max-w-sm flex flex-col items-center gap-8 text-center">
        <div className="size-14 rounded-2xl bg-black flex items-center justify-center text-white text-2xl font-semibold tracking-tight">
          ?
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">Clinic not found</h1>
          <p className="text-[var(--text-muted)] leading-relaxed">
            We couldn&apos;t find a clinic at that URL. Try one of the demos below, or head back to enter a code.
          </p>
        </div>
        <div className="w-full flex flex-col gap-2">
          {merchants.map((m) => (
            <Link
              key={m.slug}
              href={`/${m.slug}`}
              className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white border border-[var(--border)] hover:border-black/20 transition"
            >
              <span
                className="size-9 rounded-lg flex items-center justify-center text-white text-sm font-semibold"
                style={{ background: m.branding.brandColor }}
              >
                {m.name.charAt(0)}
              </span>
              <span className="flex flex-col text-left">
                <span className="text-sm font-medium">{m.name}</span>
                <span className="text-xs text-[var(--text-muted)]">{m.tagline}</span>
              </span>
              <span className="ml-auto text-[var(--text-muted)]">→</span>
            </Link>
          ))}
        </div>
        <Link
          href="/"
          className="text-sm text-[var(--text-muted)] underline"
        >
          Enter a clinic code →
        </Link>
      </div>
    </div>
  );
}
