import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";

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
      <TopBar back={`/${merchant.slug}/education`} />
      <article className="flex flex-col gap-5 pb-8">
        <div
          className="mx-5 rounded-3xl aspect-[16/10] flex items-center justify-center text-5xl"
          style={{
            background: `linear-gradient(135deg, ${merchant.branding.brandColor}20, ${merchant.branding.brandColor}40)`,
          }}
        >
          ✎
        </div>
        <div className="px-5">
          <p className="text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
            {new Date(post.publishedAt).toLocaleDateString("en-AU", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight leading-tight mb-4">{post.title}</h1>
          <div className="prose prose-sm max-w-none text-[var(--text)] leading-relaxed whitespace-pre-line">
            {post.body}
          </div>
        </div>
      </article>
    </>
  );
}
