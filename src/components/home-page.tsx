import Link from "next/link";
import {
  Apple,
  Beef,
  Candy,
  ChevronRight,
  Croissant,
  Droplets,
  Egg,
  HeartPulse,
  HomeIcon,
  Snowflake,
  Soup,
  Sparkles,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { QuickSearch } from "@/components/quick-search";
import { categoryIds, categoryMeta, stores } from "@/lib/constants";
import {
  getBestPriceHighlights,
  getFeaturedDeals,
  getLowestPrice,
} from "@/lib/utils";
import type { CategoryId, GroceryItem } from "@/lib/types";

const categoryIcons: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  fruits_vegetables: Apple,
  dairy_eggs: Egg,
  meat_seafood: Beef,
  bakery: Croissant,
  pantry: Soup,
  drinks: Droplets,
  snacks: Candy,
  frozen: Snowflake,
  household: HomeIcon,
  health_beauty: HeartPulse,
};

export function HomePage({ items }: { items: GroceryItem[] }) {
  const featuredDeals = getFeaturedDeals(items);
  const bestPrices = getBestPriceHighlights(items);
  const basketTotals = stores
    .map((store) => ({
      store,
      total: items.reduce((sum, item) => {
        const storePrice = item.prices.find((entry) => entry.store === store);
        return sum + (storePrice?.price ?? getLowestPrice(item).price);
      }, 0),
    }))
    .sort((left, right) => left.total - right.total);

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-[2.5rem] border border-white/70 bg-[linear-gradient(135deg,#eff9f2_0%,#ffffff_42%,#fff5df_100%)] shadow-2xl shadow-emerald-100/80">
        <div className="grid gap-10 px-6 py-8 md:grid-cols-[1.2fr_0.8fr] md:px-10 md:py-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Live price comparison across 4 major stores
            </div>

            <div className="space-y-4">
              <h1 className="max-w-2xl font-[family:var(--font-heading)] text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
                Find the cheapest groceries before you hit checkout.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                Compare prices across Woolworths, Coles, Aldi and IGA, spot specials fast, and build a smarter shopping list.
              </p>
            </div>

            <QuickSearch />

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>Trending:</span>
              {["milk", "bananas", "tim tams", "salmon"].map((term) => (
                <Link
                  key={term}
                  href={`/search?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-white/70 bg-white/80 px-4 py-2 font-semibold text-slate-700 transition hover:border-emerald-200 hover:text-emerald-700"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-4 rounded-[2rem] bg-slate-950 p-5 text-white shadow-xl shadow-slate-300/60">
            <div className="rounded-[1.8rem] bg-white/10 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-200">
                Cheapest basket today
              </p>
              <p className="mt-3 text-4xl font-bold text-white">
                {basketTotals[0]?.store ?? "Aldi"}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Based on the current sample basket, {basketTotals[0]?.store ?? "Aldi"} lands the lowest total with the strongest mix of specials and everyday prices.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.6rem] bg-white/8 p-4">
                <p className="text-sm text-slate-300">Tracked items</p>
                <p className="mt-2 text-3xl font-bold">{items.length}</p>
              </div>
              <div className="rounded-[1.6rem] bg-white/8 p-4">
                <p className="text-sm text-slate-300">Live specials</p>
                <p className="mt-2 text-3xl font-bold">
                  {items.filter((item) => item.prices.some((price) => price.onSpecial)).length}
                </p>
              </div>
            </div>

            <Link
              href="/deals"
              className="inline-flex items-center justify-between rounded-[1.6rem] bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-50"
            >
              Browse today&apos;s specials
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-[family:var(--font-heading)] text-2xl font-semibold text-slate-950">
              Shop by category
            </h2>
            <p className="text-slate-500">
              Jump straight into the aisle you want to compare.
            </p>
          </div>
          <Link
            href="/search"
            className="hidden items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-950 sm:inline-flex"
          >
            See all products
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {categoryIds.map((categoryId) => {
            const Icon = categoryIcons[categoryId];
            const meta = categoryMeta[categoryId];

            return (
              <Link
                key={categoryId}
                href={`/search?category=${categoryId}`}
                className={`group rounded-[2rem] border border-white/70 bg-gradient-to-br ${meta.tone} p-5 shadow-lg shadow-slate-100/80 transition hover:-translate-y-1`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-slate-900 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-[family:var(--font-heading)] text-lg font-semibold text-slate-950">
                  {meta.label}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{meta.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                  Compare now
                  <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-[family:var(--font-heading)] text-2xl font-semibold text-slate-950">
              Today&apos;s specials
            </h2>
            <p className="text-slate-500">
              Items currently marked on special across the tracked stores.
            </p>
          </div>
          <Link
            href="/deals"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            View all deals
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
          {featuredDeals.map((item) => (
            <ProductCard key={item.id} item={item} featured />
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="font-[family:var(--font-heading)] text-2xl font-semibold text-slate-950">
            Best prices right now
          </h2>
          <p className="text-slate-500">
            Low everyday prices worth locking into your list.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {bestPrices.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
