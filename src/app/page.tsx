import Link from "next/link";
import { redirect } from "next/navigation";
import { getAllMerchants } from "@/data/merchants";

async function findMerchant(formData: FormData) {
  "use server";
  const code = String(formData.get("code") ?? "")
    .trim()
    .toLowerCase();
  if (!code) return;
  redirect(`/${code}`);
}

export default function Landing() {
  const merchants = getAllMerchants();
  return (
    <div className="grain min-h-dvh flex flex-col items-center justify-center px-6 py-12 bg-[var(--bg)]">
      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="size-14 rounded-2xl bg-[var(--text)] flex items-center justify-center text-[var(--bg)] font-display text-[26px] leading-none">
            C
          </div>
          <p className="label text-[var(--text-muted)]">Patient app</p>
          <h1 className="font-display text-[44px] leading-[0.95] tracking-[-0.035em] max-w-[280px]">
            Your clinic,
            <br />
            <span className="italic text-[var(--text-muted)]">in your pocket.</span>
          </h1>
          <p className="text-[14px] text-[var(--text-soft)] leading-relaxed max-w-[280px]">
            Enter your clinic&apos;s code or scan their QR to load your personalised app.
          </p>
        </div>

        <form action={findMerchant} className="w-full flex flex-col gap-2.5">
          <label htmlFor="code" className="label text-[var(--text-muted)] px-1">
            Clinic code
          </label>
          <input
            id="code"
            name="code"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="e.g. pearlmedispa"
            className="w-full h-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 text-[15px] outline-none focus:border-[var(--text)]/30 focus:ring-2 focus:ring-[var(--text)]/5 transition"
          />
          <button
            type="submit"
            className="w-full h-14 rounded-2xl bg-[var(--text)] text-[var(--bg)] text-[15px] font-semibold tracking-tight active:scale-[0.99] transition"
          >
            Open clinic
          </button>
        </form>

        <div className="w-full">
          <p className="label text-[var(--text-muted)] mb-3 px-1">Try a demo</p>
          <div className="flex flex-col gap-2">
            {merchants.map((m) => (
              <Link
                key={m.slug}
                href={`/${m.slug}`}
                className="flex items-center gap-3 px-3 py-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition"
              >
                <span
                  className="size-10 rounded-xl flex items-center justify-center text-white font-display text-[16px] leading-none"
                  style={{ background: m.branding.brandColor }}
                >
                  {m.name.charAt(0)}
                </span>
                <span className="flex flex-col text-left flex-1 min-w-0">
                  <span className="text-[14px] font-semibold tracking-tight">{m.name}</span>
                  <span className="text-[12px] text-[var(--text-muted)] leading-snug truncate">{m.tagline}</span>
                </span>
                <span className="text-[var(--text-muted)] text-[18px]">→</span>
              </Link>
            ))}
          </div>
        </div>

        <Link href="/dashboard" className="text-[12px] text-[var(--text-muted)] underline underline-offset-4 tracking-tight">
          Agency dashboard →
        </Link>
      </div>
    </div>
  );
}
