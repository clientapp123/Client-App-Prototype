import Link from "next/link";
import { notFound } from "next/navigation";
import { Stethoscope } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
import { SafeImage } from "@/components/patient/SafeImage";
import { genericiseTgaCopy } from "@/lib/utils";

export default async function EducationPostPage({
  params,
}: {
  params: Promise<{ slug: string; postId: string }>;
}) {
  const { slug, postId } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();
  const post = merchant.education.find((p) => p.id === postId);
  if (!post) notFound();

  return (
    <>
      <TopBar back={`/${merchant.slug}/education`} eyebrow="Journal" />
      <article className="flex flex-col gap-6 pb-10">
        <div
          className="mx-5 mt-2 rounded-[28px] aspect-[16/10] relative overflow-hidden flex items-end p-6"
          style={{
            background: `linear-gradient(135deg, ${merchant.branding.brandColor}25 0%, ${merchant.branding.brandColor}55 100%)`,
          }}
        >
          {post.image ? (
            <SafeImage
              src={post.image}
              alt={post.title}
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
          ) : null}
          <span className="relative z-10 label text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            {new Date(post.publishedAt).toLocaleDateString("en-AU", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
        <div className="px-6">
          <h1 className="font-display text-[36px] leading-[0.98] tracking-[-0.03em] mb-5">
            {genericiseTgaCopy(post.title)}
          </h1>
          <div className="prose prose-sm max-w-none text-[15px] text-[var(--text-soft)] leading-[1.7] whitespace-pre-line">
            {genericiseTgaCopy(post.body)}
          </div>
        </div>

        {/* TGA-compliant consult CTA — links to a consultation, never a named
            prescription treatment. Converts the warmed reader. */}
        <div className="px-6 mt-2">
          <div
            className="rounded-[24px] p-6 flex flex-col gap-4"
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
                Book a consultation with our medical team to discuss what&apos;s
                right for you.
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
      </article>
    </>
  );
}
