import { signOut } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function POST(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await signOut(slug);
  redirect(`/${slug}`);
}
