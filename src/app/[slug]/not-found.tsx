import Link from "next/link";

export default function MerchantNotFound() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">Clinic not found</h1>
      <p className="text-[var(--text-muted)] max-w-xs">
        We couldn&apos;t find a clinic with that code. Check the spelling, or ask reception for a fresh QR.
      </p>
      <Link
        href="/"
        className="mt-2 h-12 px-5 rounded-xl bg-black text-white text-sm font-medium flex items-center"
      >
        Try another code
      </Link>
    </div>
  );
}
