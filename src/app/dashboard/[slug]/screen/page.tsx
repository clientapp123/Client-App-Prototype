import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getMerchant } from "@/data/merchants";
import { PhoneFrame } from "@/components/preview/PhoneFrame";

export default async function ScreenPreview({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ path?: string }>;
}) {
  const { slug } = await params;
  const { path = "" } = await searchParams;
  const merchant = getMerchant(slug);
  if (!merchant) notFound();
  const fullPath = `/${slug}${path}`;

  return (
    <div className="min-h-dvh bg-neutral-100">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <Link
            href={`/dashboard/${slug}`}
            className="size-9 rounded-lg flex items-center justify-center hover:bg-neutral-100"
          >
            <ArrowLeft className="size-4" />
          </Link>
          <div>
            <p className="font-semibold leading-tight">{merchant.name}</p>
            <p className="text-xs text-neutral-500 font-mono">{fullPath}</p>
          </div>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-12 flex justify-center">
        <PhoneFrame src={fullPath} label={fullPath} />
      </main>
    </div>
  );
}
