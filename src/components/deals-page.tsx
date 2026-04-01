"use client";

import { useState } from "react";
import { Bolt, Percent } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { stores } from "@/lib/constants";
import { formatCurrency, getSavingsAmount, hasSpecial } from "@/lib/utils";
import type { GroceryItem, StoreName } from "@/lib/types";

type DealTab = "all" | "savings" | StoreName;

export function DealsPage({
  items,
  initialTab = "all",
}: {
  items: GroceryItem[];
  initialTab?: DealTab;
}) {
  const [activeTab, setActiveTab] = useState<DealTab>(initialTab);

  const specials = items.filter((item) => hasSpecial(item));
  const dealItems =
    activeTab === "savings"
      ? [...specials].sort(
          (left, right) => getSavingsAmount(right) - getSavingsAmount(left),
        )
      : activeTab !== "all"
        ? specials.filter((item) => hasSpecial(item, activeTab))
        : [...specials].sort(
            (left, right) => getSavingsAmount(right) - getSavingsAmount(left),
          );

  const tabs: DealTab[] = ["all", "savings", ...stores];

  return (
    <div className="space-y-8">
      <section className="rounded-[2.4rem] border border-white/70 bg-white p-6 shadow-xl shadow-slate-100/80">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-amber-700">Deals</p>
            <h1 className="mt-2 font-[family:var(--font-heading)] text-3xl font-semibold text-slate-950">
              Today&apos;s specials and biggest savings
            </h1>
            <p className="mt-2 max-w-2xl text-slate-500">
              Jump between all specials, biggest savings, or a single store to see where the sharpest discounts are landing.
            </p>
          </div>

          <div className="rounded-[1.8rem] bg-amber-50 p-4 text-amber-950">
            <p className="text-sm font-medium">Best saving right now</p>
            <p className="mt-2 text-3xl font-bold">
              {formatCurrency(dealItems.length > 0 ? getSavingsAmount(dealItems[0]) : 0)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab === "all" ? "All" : tab === "savings" ? "Biggest Savings" : tab}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-[2rem] border border-white/70 bg-white p-5 shadow-lg shadow-slate-100/80">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Bolt className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm text-slate-500">Specials tracked</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">{dealItems.length}</p>
        </article>
        <article className="rounded-[2rem] border border-white/70 bg-white p-5 shadow-lg shadow-slate-100/80">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <Percent className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm text-slate-500">Average saving spread</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">
            {formatCurrency(
              dealItems.length === 0
                ? 0
                : dealItems.reduce((sum, item) => sum + getSavingsAmount(item), 0) /
                    dealItems.length,
            )}
          </p>
        </article>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {dealItems.map((item) => (
          <ProductCard key={item.id} item={item} featured />
        ))}
      </section>
    </div>
  );
}
