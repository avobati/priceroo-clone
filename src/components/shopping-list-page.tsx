"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import { showToast } from "@/lib/toast";
import { cn, formatCurrency, getHighestPrice, getLowestPrice } from "@/lib/utils";
import type { ShoppingListEntry } from "@/lib/types";

export function ShoppingListPage({
  initialEntries,
}: {
  initialEntries: ShoppingListEntry[];
}) {
  const [entries, setEntries] = useState(initialEntries);
  const [isPending, startTransition] = useTransition();

  const summary = entries.reduce(
    (accumulator, entry) => {
      const cheapest = getLowestPrice(entry.groceryItem).price * entry.quantity;
      const dearest = getHighestPrice(entry.groceryItem).price * entry.quantity;

      return {
        estimatedTotal: accumulator.estimatedTotal + cheapest,
        possibleOverspend: accumulator.possibleOverspend + (dearest - cheapest),
        itemCount: accumulator.itemCount + entry.quantity,
      };
    },
    { estimatedTotal: 0, possibleOverspend: 0, itemCount: 0 },
  );

  function updateEntry(
    entryId: string,
    updates: Partial<Pick<ShoppingListEntry, "quantity" | "completed">>,
  ) {
    startTransition(() => {
      void (async () => {
        try {
          const response = await fetch(`/api/shopping-list/${entryId}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updates),
          });

          if (!response.ok) {
            throw new Error("Unable to update entry");
          }

          setEntries((current) =>
            current.map((entry) =>
              entry.id === entryId ? { ...entry, ...updates } : entry,
            ),
          );
        } catch {
          showToast("Could not update shopping list");
        }
      })();
    });
  }

  function removeEntry(entryId: string) {
    startTransition(() => {
      void (async () => {
        try {
          const response = await fetch(`/api/shopping-list/${entryId}`, {
            method: "DELETE",
          });

          if (!response.ok) {
            throw new Error("Unable to remove entry");
          }

          setEntries((current) => current.filter((entry) => entry.id !== entryId));
          showToast("Removed from shopping list");
        } catch {
          showToast("Could not remove item");
        }
      })();
    });
  }

  function clearCompleted() {
    const completedEntries = entries.filter((entry) => entry.completed);

    if (completedEntries.length === 0) {
      showToast("No completed items to clear");
      return;
    }

    startTransition(() => {
      void (async () => {
        try {
          await Promise.all(
            completedEntries.map((entry) =>
              fetch(`/api/shopping-list/${entry.id}`, {
                method: "DELETE",
              }),
            ),
          );

          setEntries((current) => current.filter((entry) => !entry.completed));
          showToast("Cleared completed items");
        } catch {
          showToast("Could not clear completed items");
        }
      })();
    });
  }

  if (entries.length === 0) {
    return (
      <section className="rounded-[2.5rem] border border-dashed border-slate-300 bg-white/75 px-6 py-16 text-center shadow-xl shadow-slate-100/80">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <ShoppingBasket className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-[family:var(--font-heading)] text-3xl font-semibold text-slate-950">
          Your shopping list is empty
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-500">
          Add products from search results or product pages and we&apos;ll keep the cheapest basket in view.
        </p>
        <Link
          href="/search"
          className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-[2.4rem] border border-white/70 bg-white p-6 shadow-xl shadow-slate-100/80">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-700">Shopping list</p>
          <h1 className="mt-2 font-[family:var(--font-heading)] text-3xl font-semibold text-slate-950">
            Build the cheapest basket before you head out
          </h1>
          <p className="mt-2 text-slate-500">
            Adjust quantities, tick off what you&apos;ve grabbed, and keep an eye on the current cheapest total.
          </p>
        </div>

        <aside className="rounded-[2.4rem] border border-emerald-100 bg-[linear-gradient(135deg,#eff9f2,#ffffff)] p-6 shadow-xl shadow-emerald-100/70">
          <p className="text-sm text-slate-500">Estimated cheapest total</p>
          <p className="mt-2 text-4xl font-bold text-slate-950">
            {formatCurrency(summary.estimatedTotal)}
          </p>
          <p className="mt-3 text-sm text-slate-500">
            {summary.itemCount} units across {entries.length} items
          </p>
          <p className="mt-4 rounded-2xl bg-white/90 px-4 py-3 text-sm text-slate-600">
            Potential overspend avoided:{" "}
            <span className="font-semibold text-emerald-700">
              {formatCurrency(summary.possibleOverspend)}
            </span>
          </p>
          <button
            type="button"
            onClick={clearCompleted}
            className="mt-4 w-full rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
          >
            Clear completed
          </button>
        </aside>
      </section>

      <section className="space-y-4">
        {entries.map((entry) => {
          const bestPrice = getLowestPrice(entry.groceryItem);

          return (
            <article
              key={entry.id}
              className={cn(
                "rounded-[2rem] border border-white/70 bg-white p-5 shadow-lg shadow-slate-100/80 transition",
                entry.completed && "opacity-70",
              )}
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      updateEntry(entry.id, { completed: !entry.completed })
                    }
                    className={cn(
                      "mt-1 h-6 w-6 rounded-full border-2 transition",
                      entry.completed
                        ? "border-emerald-600 bg-emerald-600"
                        : "border-slate-300 bg-white",
                    )}
                    aria-label={`Mark ${entry.groceryItem.name} as ${
                      entry.completed ? "not completed" : "completed"
                    }`}
                  />

                  <div className="min-w-0">
                    <p
                      className={cn(
                        "font-[family:var(--font-heading)] text-2xl font-semibold text-slate-950",
                        entry.completed && "line-through",
                      )}
                    >
                      {entry.groceryItem.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Best at {bestPrice.store} for {formatCurrency(bestPrice.price)} per{" "}
                      {entry.groceryItem.unit}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="inline-flex items-center gap-3 rounded-full bg-slate-100 px-3 py-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateEntry(entry.id, {
                          quantity: Math.max(1, entry.quantity - 1),
                        })
                      }
                      className="rounded-full bg-white p-2 text-slate-700 shadow-sm transition hover:text-slate-950"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold text-slate-950">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateEntry(entry.id, { quantity: entry.quantity + 1 })
                      }
                      className="rounded-full bg-white p-2 text-slate-700 shadow-sm transition hover:text-slate-950"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="min-w-24 text-right text-lg font-bold text-slate-950">
                    {formatCurrency(bestPrice.price * entry.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeEntry(entry.id)}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 p-3 text-slate-500 transition hover:border-rose-200 hover:text-rose-600"
                    aria-label={`Remove ${entry.groceryItem.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {isPending ? (
        <p className="text-sm font-semibold text-emerald-700">Saving changes...</p>
      ) : null}
    </div>
  );
}
