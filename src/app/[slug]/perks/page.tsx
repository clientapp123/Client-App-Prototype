import { redirect } from "next/navigation";

export default async function PerksIndex({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/${slug}/perks/cash`);
}
