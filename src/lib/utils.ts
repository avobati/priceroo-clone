import { categoryMeta, storeStyles } from "@/lib/constants";
import type {
  GroceryItem,
  PricePoint,
  SearchFilters,
  SortMode,
  StoreName,
} from "@/lib/types";

const currencyFormatter = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
});

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

export function getSortedPrices(item: GroceryItem) {
  return [...item.prices].sort((left, right) => left.price - right.price);
}

export function getLowestPrice(item: GroceryItem) {
  return getSortedPrices(item)[0];
}

export function getHighestPrice(item: GroceryItem) {
  return getSortedPrices(item).at(-1) ?? getLowestPrice(item);
}

export function getSavingsAmount(item: GroceryItem) {
  const lowest = getLowestPrice(item);
  const highest = getHighestPrice(item);
  return Math.max(0, highest.price - lowest.price);
}

export function getStorePrice(item: GroceryItem, store: StoreName) {
  return item.prices.find((price) => price.store === store) ?? null;
}

export function getDisplayPrice(
  item: GroceryItem,
  storeFilter?: StoreName | "all",
) {
  if (storeFilter && storeFilter !== "all") {
    return getStorePrice(item, storeFilter) ?? getLowestPrice(item);
  }

  return getLowestPrice(item);
}

export function hasSpecial(item: GroceryItem, storeFilter?: StoreName | "all") {
  if (storeFilter && storeFilter !== "all") {
    return item.prices.some(
      (price) => price.store === storeFilter && price.onSpecial,
    );
  }

  return item.prices.some((price) => price.onSpecial);
}

export function getCategoryLabel(category: GroceryItem["category"]) {
  return categoryMeta[category].label;
}

export function getStoreBadgeClass(store: StoreName) {
  return storeStyles[store].badge;
}

export function getStorePanelClass(store: StoreName) {
  return storeStyles[store].panel;
}

export function formatUpdatedDate(dateString: string) {
  const date = new Date(dateString);

  if (Number.isNaN(date.valueOf())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en-AU", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function filterItems(items: GroceryItem[], filters: SearchFilters) {
  const query = filters.query?.trim().toLowerCase() ?? "";
  let filtered = [...items];

  if (query) {
    filtered = filtered.filter((item) => {
      return (
        item.name.toLowerCase().includes(query) ||
        getCategoryLabel(item.category).toLowerCase().includes(query) ||
        item.prices.some((price) => price.store.toLowerCase().includes(query))
      );
    });
  }

  if (filters.category && filters.category !== "all") {
    filtered = filtered.filter((item) => item.category === filters.category);
  }

  if (filters.store && filters.store !== "all") {
    filtered = filtered.filter((item) =>
      item.prices.some((price) => price.store === filters.store),
    );
  }

  return sortItems(filtered, filters.sort ?? "price_low", filters.store);
}

export function sortItems(
  items: GroceryItem[],
  sort: SortMode,
  storeFilter?: StoreName | "all",
) {
  const sorted = [...items];

  sorted.sort((left, right) => {
    if (sort === "name") {
      return left.name.localeCompare(right.name);
    }

    const leftPrice = getDisplayPrice(left, storeFilter).price;
    const rightPrice = getDisplayPrice(right, storeFilter).price;

    return sort === "price_high"
      ? rightPrice - leftPrice
      : leftPrice - rightPrice;
  });

  return sorted;
}

export function getFeaturedDeals(items: GroceryItem[]) {
  return [...items]
    .filter((item) => hasSpecial(item))
    .sort((left, right) => getSavingsAmount(right) - getSavingsAmount(left))
    .slice(0, 4);
}

export function getBestPriceHighlights(items: GroceryItem[]) {
  return [...items]
    .sort((left, right) => getLowestPrice(left).price - getLowestPrice(right).price)
    .slice(0, 6);
}

export function buildSearchHref(filters: SearchFilters) {
  const params = new URLSearchParams();

  if (filters.query) {
    params.set("q", filters.query);
  }

  if (filters.category && filters.category !== "all") {
    params.set("category", filters.category);
  }

  if (filters.store && filters.store !== "all") {
    params.set("store", filters.store);
  }

  if (filters.sort && filters.sort !== "price_low") {
    params.set("sort", filters.sort);
  }

  const queryString = params.toString();
  return queryString ? `/search?${queryString}` : "/search";
}

export function normalizePricePoint(value: unknown): PricePoint[] {
  if (!value) {
    return [];
  }

  if (typeof value === "string") {
    return normalizePricePoint(JSON.parse(value));
  }

  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((price) => {
    const point = price as {
      store: StoreName;
      price: number;
      onSpecial?: boolean;
      on_special?: boolean;
      lastUpdated?: string;
      last_updated?: string;
    };

    return {
      store: point.store,
      price: Number(point.price),
      onSpecial: Boolean(point.onSpecial ?? point.on_special),
      lastUpdated: point.lastUpdated ?? point.last_updated ?? "",
    };
  });
}
