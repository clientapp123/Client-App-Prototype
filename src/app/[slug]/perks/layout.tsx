import { TopBar } from "@/components/patient/TopBar";
import { SubTabs } from "@/components/patient/SubTabs";

export default async function PerksLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const base = `/${slug}/perks`;

  return (
    <>
      <TopBar title="Perks" eyebrow="Rewards, offers & plans" />
      <SubTabs
        base={base}
        tabs={[
          { segment: "cash", label: "Cash" },
          { segment: "offers", label: "Offers" },
          { segment: "plans", label: "Plans" },
        ]}
      />
      {children}
    </>
  );
}
