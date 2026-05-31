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
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 py-12 bg-[var(--bg)]">
      <div className="w-full max-w-sm flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="size-14 rounded-2xl bg-black flex items-center justify-center text-white text-2xl font-semibold tracking-tight">
            C
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Your clinic, in your pocket.</h1>
          <p className="text-[var(--text-muted)] leading-relaxed">
            Enter your clinic&apos;s code or scan their QR to load your personalised app.
          </p>
        </div>

        <form action={findMerchant} className="w-full flex flex-col gap-3">
          <label htmlFor="code" className="text-sm font-medium">
            Clinic code
          </label>
          <input
            id="code"
            name="code"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="e.g. pearlmedispa"
            className="w-full h-14 rounded-xl border border-[var(--border)] bg-white px-4 text-base outline-none focus:border-black/40 focus:ring-2 focus:ring-black/5"
          />
          <button
            type="submit"
            className="w-full h-14 rounded-xl bg-black text-white text-base font-medium active:scale-[0.99] transition"
          >
            Open clinic
          </button>
        </form>

        <div className="w-full">
          <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
            Try a demo
          </p>
          <div className="flex flex-col gap-2">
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
        </div>

        <Link href="/dashboard" className="text-sm text-[var(--text-muted)] underline">
          Agency dashboard →
        </Link>
      </div>
    </div>
  );
}
