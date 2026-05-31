import Link from "next/link";
import { notFound } from "next/navigation";
import { getMerchant } from "@/data/merchants";
import { TopBar } from "@/components/patient/TopBar";

export default async function EducationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();

  return (
    <>
      <TopBar title="From the clinic" />
      <div className="px-5 pt-2 pb-6 flex flex-col gap-3">
        {merchant.education.map((post) => (
          <Link
            key={post.id}
            href={`/${merchant.slug}/education/${post.id}`}
            className="block rounded-2xl bg-white border border-[var(--border)] overflow-hidden active:scale-[0.99] transition"
          >
            <div
              className="aspect-[16/10] flex items-center justify-center text-3xl"
              style={{
                background: `linear-gradient(135deg, ${merchant.branding.brandColor}15, ${merchant.branding.brandColor}30)`,
              }}
            >
              ✎
            </div>
            <div className="p-4 flex flex-col gap-1.5">
              <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                {new Date(post.publishedAt).toLocaleDateString("en-AU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <h2 className="text-base font-semibold leading-snug">{post.title}</h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
