import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";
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
          className="mx-5 mt-2 rounded-[28px] aspect-[16/10] flex items-end p-6"
          style={{
            background: `linear-gradient(135deg, ${merchant.branding.brandColor}25 0%, ${merchant.branding.brandColor}55 100%)`,
          }}
        >
          <span className="label text-[var(--text)] opacity-60">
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
      </article>
    </>
  );
}
