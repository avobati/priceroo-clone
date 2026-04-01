import { DealsPage } from "@/components/deals-page";
import { getGroceryItems } from "@/lib/data";
import type { StoreName } from "@/lib/types";

export const dynamic = "force-dynamic";

type DealsRouteProps = {
  searchParams: Promise<{
    tab?: string;
  }>;
};

export default async function DealsRoute({ searchParams }: DealsRouteProps) {
  const params = await searchParams;
  const items = await getGroceryItems();
  const allowedTabs = new Set(["all", "savings", "Woolworths", "Coles", "Aldi", "IGA"]);
  const tab = allowedTabs.has(params.tab ?? "") ? (params.tab as "all" | "savings" | StoreName) : "all";

  return <DealsPage items={items} initialTab={tab} />;
}
