import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgePercent, CircleDollarSign } from "lucide-react";
import { AddToListButton } from "@/components/add-to-list-button";
import {
  formatCurrency,
  getCategoryLabel,
  getLowestPrice,
  getSavingsAmount,
  getStoreBadgeClass,
} from "@/lib/utils";
import type { GroceryItem } from "@/lib/types";

export function ProductCard({
  item,
  featured = false,
}: {
  item: GroceryItem;
  featured?: boolean;
}) {
  const bestPrice = getLowestPrice(item);
  const savings = getSavingsAmount(item);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-lg shadow-slate-100/80 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-100/70">
      <div className="relative overflow-hidden border-b border-slate-100 bg-[linear-gradient(135deg,#f6faf7,#edf6f0)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(53,162,108,0.12),transparent_35%)]" />
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-48 items-center justify-center text-slate-300">
            <CircleDollarSign className="h-14 w-14" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              {getCategoryLabel(item.category)}
            </p>
            <h3 className="mt-1 font-[family:var(--font-heading)] text-xl font-semibold text-slate-950">
              {item.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">{item.unit}</p>
          </div>

          {featured && savings > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
              <BadgePercent className="h-3.5 w-3.5" />
              Save {formatCurrency(savings)}
            </span>
          ) : null}
        </div>

        <div className="rounded-[1.6rem] bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Best price</p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <p className="text-3xl font-bold tracking-tight text-slate-950">
              {formatCurrency(bestPrice.price)}
            </p>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getStoreBadgeClass(bestPrice.store)}`}
            >
              {bestPrice.store}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {item.prices.map((price) => (
            <span
              key={`${item.id}-${price.store}`}
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getStoreBadgeClass(price.store)}`}
            >
              {price.store}: {formatCurrency(price.price)}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <Link
            href={`/product/${item.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-slate-950"
          >
            View details
            <ArrowRight className="h-4 w-4" />
          </Link>

          <AddToListButton groceryItemId={item.id} compact />
        </div>
      </div>
    </article>
  );
}
