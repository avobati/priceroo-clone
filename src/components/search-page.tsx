"use client";

import { useDeferredValue, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { categoryMeta, stores } from "@/lib/constants";
import { buildSearchHref, filterItems } from "@/lib/utils";
import type { CategoryId, GroceryItem, SortMode, StoreName } from "@/lib/types";

export function SearchPage({
  items,
  initialQuery,
  initialCategory,
  initialStore,
  initialSort,
}: {
  items: GroceryItem[];
  initialQuery: string;
  initialCategory: CategoryId | "all";
  initialStore: StoreName | "all";
  initialSort: SortMode;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory);
  const [store, setStore] = useState<StoreName | "all">(initialStore);
  const [sort, setSort] = useState<SortMode>(initialSort);
  const [isPending, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);
  const router = useRouter();

  const filteredItems = filterItems(items, {
    query: deferredQuery,
    category,
    store,
    sort,
  });

  function syncUrl(next: {
    query?: string;
    category?: CategoryId | "all";
    store?: StoreName | "all";
    sort?: SortMode;
  }) {
    const nextFilters = {
      query: next.query ?? query,
      category: next.category ?? category,
      store: next.store ?? store,
      sort: next.sort ?? sort,
    };

    startTransition(() => {
      router.replace(buildSearchHref(nextFilters));
    });
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2.4rem] border border-white/70 bg-white p-6 shadow-xl shadow-slate-100/80">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-700">
              Search
            </p>
            <h1 className="mt-2 font-[family:var(--font-heading)] text-3xl font-semibold tracking-tight text-slate-950">
              Compare every tracked grocery item
            </h1>
            <p className="mt-2 max-w-2xl text-slate-500">
              Filter by category, store, or price so you can find the cheapest option fast.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            <SlidersHorizontal className="h-4 w-4" />
            {filteredItems.length} matches
          </div>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <label className="flex items-center gap-3 rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3">
            <Search className="h-5 w-5 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                const value = event.target.value;
                setQuery(value);
                syncUrl({ query: value });
              }}
              placeholder="Search by item, category, or store"
              className="min-w-0 flex-1 border-none bg-transparent outline-none placeholder:text-slate-400"
            />
          </label>

          <select
            value={category}
            onChange={(event) => {
              const nextCategory = event.target.value as CategoryId | "all";
              setCategory(nextCategory);
              syncUrl({ category: nextCategory });
            }}
            className="rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none"
          >
            <option value="all">All categories</option>
            {Object.entries(categoryMeta).map(([value, meta]) => (
              <option key={value} value={value}>
                {meta.label}
              </option>
            ))}
          </select>

          <select
            value={store}
            onChange={(event) => {
              const nextStore = event.target.value as StoreName | "all";
              setStore(nextStore);
              syncUrl({ store: nextStore });
            }}
            className="rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none"
          >
            <option value="all">All stores</option>
            {stores.map((storeName) => (
              <option key={storeName} value={storeName}>
                {storeName}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => {
              const nextSort = event.target.value as SortMode;
              setSort(nextSort);
              syncUrl({ sort: nextSort });
            }}
            className="rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none"
          >
            <option value="price_low">Price: Low to high</option>
            <option value="price_high">Price: High to low</option>
            <option value="name">Name</option>
          </select>
        </div>
      </section>

      {filteredItems.length === 0 ? (
        <section className="rounded-[2rem] border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center shadow-lg shadow-slate-100/60">
          <h2 className="font-[family:var(--font-heading)] text-2xl font-semibold text-slate-950">
            No results yet
          </h2>
          <p className="mt-2 text-slate-500">
            Try a broader term or reset one of the filters to widen the search.
          </p>
        </section>
      ) : (
        <section className="space-y-4">
          {isPending ? (
            <p className="text-sm font-semibold text-emerald-700">Refreshing results...</p>
          ) : null}
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
