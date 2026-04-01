import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { AddToListButton } from "@/components/add-to-list-button";
import {
  formatCurrency,
  formatUpdatedDate,
  getCategoryLabel,
  getLowestPrice,
  getSavingsAmount,
  getSortedPrices,
  getStoreBadgeClass,
  getStorePanelClass,
} from "@/lib/utils";
import type { GroceryItem } from "@/lib/types";

export function ProductDetailPage({ item }: { item: GroceryItem }) {
  const sortedPrices = getSortedPrices(item);
  const bestPrice = getLowestPrice(item);
  const savings = getSavingsAmount(item);

  return (
    <div className="space-y-8">
      <Link
        href="/search"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-950"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to search
      </Link>

      <section className="overflow-hidden rounded-[2.5rem] border border-white/70 bg-white shadow-xl shadow-slate-100/80">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-slate-100 bg-[linear-gradient(135deg,#eff8f1,#ffffff)] p-6 lg:border-b-0 lg:border-r">
            {item.imageUrl ? (
              <div className="relative min-h-80 overflow-hidden rounded-[2rem]">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex min-h-80 items-center justify-center rounded-[2rem] bg-slate-100 text-slate-400">
                <span className="text-lg font-semibold">No image available</span>
              </div>
            )}
          </div>

          <div className="space-y-6 p-6 lg:p-8">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-700">
                {getCategoryLabel(item.category)}
              </p>
              <h1 className="font-[family:var(--font-heading)] text-4xl font-semibold tracking-tight text-slate-950">
                {item.name}
              </h1>
              <p className="text-lg text-slate-500">{item.unit}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.8rem] bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Lowest price today</p>
                <p className="mt-2 text-4xl font-bold text-slate-950">
                  {formatCurrency(bestPrice.price)}
                </p>
                <span
                  className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getStoreBadgeClass(bestPrice.store)}`}
                >
                  {bestPrice.store}
                </span>
              </div>

              <div className="rounded-[1.8rem] bg-amber-50 p-5">
                <p className="text-sm text-amber-900/70">Potential saving</p>
                <p className="mt-2 text-4xl font-bold text-amber-950">
                  {formatCurrency(savings)}
                </p>
                <p className="mt-3 text-sm text-amber-900/70">
                  From highest to lowest listed price
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <AddToListButton groceryItemId={item.id} />
              <Link
                href="/list"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                View list
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[2.4rem] border border-white/70 bg-white p-6 shadow-xl shadow-slate-100/80">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-[family:var(--font-heading)] text-2xl font-semibold text-slate-950">
              Price comparison
            </h2>
            <p className="text-slate-500">
              Updated {formatUpdatedDate(bestPrice.lastUpdated)}
            </p>
          </div>
          <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            Best at {bestPrice.store}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {sortedPrices.map((price, index) => (
            <div
              key={`${item.id}-${price.store}`}
              className={`flex flex-col gap-4 rounded-[1.6rem] border p-4 sm:flex-row sm:items-center sm:justify-between ${getStorePanelClass(price.store)}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getStoreBadgeClass(price.store)}`}
                >
                  {price.store}
                </span>
                {price.onSpecial ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    On sale
                  </span>
                ) : null}
              </div>

              <div className="flex items-center gap-3">
                {index === 0 ? (
                  <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
                    Cheapest
                  </span>
                ) : null}
                <p className="text-2xl font-bold tracking-tight text-slate-950">
                  {formatCurrency(price.price)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
