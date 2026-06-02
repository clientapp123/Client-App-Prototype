import Link from "next/link";
import { notFound } from "next/navigation";
import { Stethoscope } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { genericiseTgaCopy } from "@/lib/utils";

export default async function EducationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <>
      <TopBar title="From the clinic" eyebrow="Journal" />
      <div className="px-5 pt-6 pb-8 flex flex-col gap-6">
        <header>
          <h2 className="font-display text-[32px] leading-[0.95] tracking-[-0.03em]">
            Read.
            <br />
            <span className="italic text-[var(--text-muted)]">Learn.</span>
          </h2>
        </header>

        <div className="flex flex-col gap-4">
          {merchant.education.map((post, i) => (
            <Link
              key={post.id}
              href={`/${merchant.slug}/education/${post.id}`}
              className="block rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden active:scale-[0.99] transition"
            >
              <div
                className="aspect-[16/9] flex items-end p-5"
                style={{
                  background: `linear-gradient(${135 + i * 25}deg, ${merchant.branding.brandColor}1a 0%, ${merchant.branding.brandColor}3a 100%)`,
                }}
              >
                <span className="font-figures text-[22px] text-[var(--text)] opacity-50 leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-5 flex flex-col gap-2">
                <p className="label text-[var(--text-muted)]">
                  {new Date(post.publishedAt).toLocaleDateString("en-AU", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <h3 className="font-display text-[20px] leading-snug tracking-[-0.02em]">{genericiseTgaCopy(post.title)}</h3>
                <p className="text-[13.5px] text-[var(--text-muted)] leading-relaxed line-clamp-2">{genericiseTgaCopy(post.excerpt)}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* TGA-compliant consult CTA — never names a prescription treatment */}
        <div
          className="rounded-[24px] p-6 flex flex-col gap-4 mt-2"
          style={{
            background: `linear-gradient(160deg, ${merchant.branding.brandColor}14 0%, ${merchant.branding.brandColor}28 100%)`,
            border: `1px solid ${merchant.branding.brandColor}26`,
          }}
        >
          <span
            className="size-11 rounded-full flex items-center justify-center"
            style={{
              background: "var(--surface)",
              color: merchant.branding.brandColor,
            }}
          >
            <Stethoscope className="size-5" strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-[17px] font-semibold tracking-tight leading-snug">
              Want tailored advice?
            </p>
            <p className="text-[13.5px] text-[var(--text-soft)] leading-relaxed mt-1.5">
              Book a consultation with our medical team to talk through your
              goals.
            </p>
          </div>
          <Link
            href={`/${merchant.slug}/booking?service=consult`}
            className="h-12 rounded-full flex items-center justify-center text-[14px] font-semibold tracking-tight text-[var(--brand-fg)] active:scale-[0.98] transition"
            style={{ background: merchant.branding.brandColor }}
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </>
  );
}
