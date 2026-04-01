export type StoreName = "Woolworths" | "Coles" | "Aldi" | "IGA";

export type CategoryId =
  | "fruits_vegetables"
  | "dairy_eggs"
  | "meat_seafood"
  | "bakery"
  | "pantry"
  | "drinks"
  | "snacks"
  | "frozen"
  | "household"
  | "health_beauty";

export interface PricePoint {
  store: StoreName;
  price: number;
  onSpecial: boolean;
  lastUpdated: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  unit: string;
  category: CategoryId;
  prices: PricePoint[];
  imageUrl: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ShoppingListEntry {
  id: string;
  groceryItemId: string;
  quantity: number;
  completed: boolean;
  createdAt: string;
  groceryItem: GroceryItem;
}

export type SortMode = "price_low" | "price_high" | "name";

export interface SearchFilters {
  query?: string;
  category?: CategoryId | "all";
  store?: StoreName | "all";
  sort?: SortMode;
}
