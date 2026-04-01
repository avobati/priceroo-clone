import { SearchPage } from "@/components/search-page";
import { getGroceryItems } from "@/lib/data";
import type { CategoryId, SortMode, StoreName } from "@/lib/types";

export const dynamic = "force-dynamic";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    store?: string;
    sort?: string;
  }>;
};

export default async function SearchRoute({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const items = await getGroceryItems();

  return (
    <SearchPage
      items={items}
      initialQuery={params.q ?? ""}
      initialCategory={(params.category as CategoryId | "all") ?? "all"}
      initialStore={(params.store as StoreName | "all") ?? "all"}
      initialSort={(params.sort as SortMode) ?? "price_low"}
    />
  );
}
