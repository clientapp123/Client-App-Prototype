import { notFound, redirect } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { getAllClientsForMerchant } from "@/lib/clients";
import { signIn } from "@/lib/auth";
import { TopBar } from "@/components/patient/TopBar";

async function signInAction(formData: FormData) {
  "use server";
  const clientId = formData.get("clientId") as string;
  const slug = formData.get("slug") as string;
  await signIn(slug, clientId);
  redirect(`/${slug}`);
}

export default async function LoginPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  const clients = getAllClientsForMerchant(slug);

  return (
    <>
      <TopBar back={`/${slug}`} eyebrow="Sign in" title="Patient access" />
      <div className="px-5 pt-6 pb-10 flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <h1 className="font-display text-[32px] leading-[0.98] tracking-[-0.03em]">
            Choose a patient
          </h1>
          <p className="text-[14px] leading-[1.55] text-[var(--text-soft)] max-w-[92%]">
            Demo mode — pick which patient to sign in as. Real Supabase
            magic-link auth comes later.
          </p>
        </header>

        <div
          className="rounded-2xl p-4 flex items-start gap-3"
          style={{
            background: `color-mix(in srgb, ${merchant.branding.brandColor} 8%, var(--surface))`,
            border: `1px solid color-mix(in srgb, ${merchant.branding.brandColor} 22%, transparent)`,
          }}
        >
          <span
            className="size-9 rounded-full flex items-center justify-center shrink-0"
            style={{
              background: `color-mix(in srgb, ${merchant.branding.brandColor} 18%, transparent)`,
              color: merchant.branding.brandColor,
            }}
          >
            <ShieldCheck className="size-4" strokeWidth={1.7} />
          </span>
          <p className="text-[12.5px] leading-[1.55] text-[var(--text-soft)]">
            Sessions live in a per-merchant cookie. Signing in as a different
            patient here won&apos;t affect any other clinic on this device.
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {clients.map((c) => {
            const eligibilityCount = c.eligibilities.length;
            return (
              <li key={c.id}>
                <form action={signInAction}>
                  <input type="hidden" name="clientId" value={c.id} />
                  <input type="hidden" name="slug" value={slug} />
                  <button
                    type="submit"
                    className="group w-full text-left rounded-2xl bg-[var(--surface)] border border-[var(--border)] px-4 py-4 flex items-center gap-4 active:scale-[0.99] transition hover:border-[var(--border-strong)]"
                  >
                    <span
                      className="size-12 rounded-full flex items-center justify-center text-[16px] font-semibold tracking-tight shrink-0 text-[var(--brand-fg)]"
                      style={{ background: merchant.branding.brandColor }}
                    >
                      {c.name.trim()[0]?.toUpperCase() ?? "?"}
                    </span>
                    <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-display text-[18px] leading-none tracking-[-0.02em]">
                          {c.name}
                        </p>
                        <span
                          className="text-[10.5px] font-semibold tracking-tight px-2 py-0.5 rounded-full"
                          style={{
                            background: `color-mix(in srgb, ${merchant.branding.brandColor} 14%, transparent)`,
                            color: merchant.branding.brandColor,
                          }}
                        >
                          {c.tier}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[11.5px] text-[var(--text-muted)] tracking-tight">
                        <span>
                          <span className="font-figures text-[13px] text-[var(--text)] mr-1">
                            {c.pointsBalance.toLocaleString()}
                          </span>
                          points
                        </span>
                        <span className="size-0.5 rounded-full bg-[var(--text-muted)]/40" />
                        <span>
                          Eligibility for{" "}
                          <span className="font-figures text-[13px] text-[var(--text)] mr-0.5">
                            {eligibilityCount}
                          </span>
                          treatment class{eligibilityCount === 1 ? "" : "es"}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 text-[var(--text-muted)] shrink-0 group-hover:translate-x-0.5 transition"
                      strokeWidth={1.7}
                    />
                  </button>
                </form>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
