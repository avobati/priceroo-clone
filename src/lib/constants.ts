import type { CategoryId, StoreName } from "@/lib/types";

export const appName = "PriceRoo";
export const sessionCookieName = "priceroo-session";
export const stores: StoreName[] = ["Woolworths", "Coles", "Aldi", "IGA"];

export const storeStyles: Record<
  StoreName,
  { badge: string; panel: string; accent: string }
> = {
  Woolworths: {
    badge: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    panel: "border-emerald-200 bg-emerald-50/80",
    accent: "#2f9e63",
  },
  Coles: {
    badge: "bg-rose-100 text-rose-800 ring-rose-200",
    panel: "border-rose-200 bg-rose-50/80",
    accent: "#dd4e42",
  },
  Aldi: {
    badge: "bg-sky-100 text-sky-800 ring-sky-200",
    panel: "border-sky-200 bg-sky-50/80",
    accent: "#2284d5",
  },
  IGA: {
    badge: "bg-amber-100 text-amber-900 ring-amber-200",
    panel: "border-amber-200 bg-amber-50/80",
    accent: "#f08922",
  },
};

export const categoryMeta: Record<
  CategoryId,
  { label: string; blurb: string; tone: string }
> = {
  fruits_vegetables: {
    label: "Fruit & Veg",
    blurb: "Fresh market picks",
    tone: "from-lime-100 via-white to-emerald-100",
  },
  dairy_eggs: {
    label: "Dairy & Eggs",
    blurb: "Morning staples",
    tone: "from-cyan-100 via-white to-sky-100",
  },
  meat_seafood: {
    label: "Meat & Seafood",
    blurb: "Protein essentials",
    tone: "from-rose-100 via-white to-orange-100",
  },
  bakery: {
    label: "Bakery",
    blurb: "Warm daily bakes",
    tone: "from-amber-100 via-white to-orange-100",
  },
  pantry: {
    label: "Pantry",
    blurb: "Everyday basics",
    tone: "from-yellow-100 via-white to-lime-100",
  },
  drinks: {
    label: "Drinks",
    blurb: "Fridge favourites",
    tone: "from-sky-100 via-white to-cyan-100",
  },
  snacks: {
    label: "Snacks",
    blurb: "Treats and bites",
    tone: "from-pink-100 via-white to-rose-100",
  },
  frozen: {
    label: "Frozen",
    blurb: "Quick dinner helpers",
    tone: "from-indigo-100 via-white to-sky-100",
  },
  household: {
    label: "Household",
    blurb: "Home cleaning picks",
    tone: "from-slate-100 via-white to-zinc-100",
  },
  health_beauty: {
    label: "Health & Beauty",
    blurb: "Bathroom cupboard extras",
    tone: "from-fuchsia-100 via-white to-pink-100",
  },
};

export const categoryIds = Object.keys(categoryMeta) as CategoryId[];
