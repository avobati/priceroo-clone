import { getSql, hasDatabaseUrl } from "@/lib/db";
import { seedGroceryItems } from "@/lib/seed-data";
import { normalizePricePoint } from "@/lib/utils";
import type { CategoryId, GroceryItem, ShoppingListEntry } from "@/lib/types";

type GroceryRow = {
  id: string;
  name: string;
  unit: string;
  category: CategoryId;
  prices: unknown;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};

type ShoppingListRow = {
  entry_id: string;
  quantity: number;
  completed: boolean;
  created_at: string;
  grocery_item_id: string;
  name: string;
  unit: string;
  category: CategoryId;
  prices: unknown;
  image_url: string | null;
  item_created_at: string;
  item_updated_at: string;
};

function mapGroceryRow(row: GroceryRow): GroceryItem {
  return {
    id: row.id,
    name: row.name,
    unit: row.unit,
    category: row.category,
    prices: normalizePricePoint(row.prices),
    imageUrl: row.image_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapShoppingRow(row: ShoppingListRow): ShoppingListEntry {
  return {
    id: row.entry_id,
    groceryItemId: row.grocery_item_id,
    quantity: row.quantity,
    completed: row.completed,
    createdAt: row.created_at,
    groceryItem: {
      id: row.grocery_item_id,
      name: row.name,
      unit: row.unit,
      category: row.category,
      prices: normalizePricePoint(row.prices),
      imageUrl: row.image_url,
      createdAt: row.item_created_at,
      updatedAt: row.item_updated_at,
    },
  };
}

export async function getGroceryItems(limit?: number) {
  if (!hasDatabaseUrl()) {
    return typeof limit === "number" ? seedGroceryItems.slice(0, limit) : seedGroceryItems;
  }

  const sql = getSql();

  if (!sql) {
    return seedGroceryItems;
  }

  const rows = (await sql`
    SELECT id, name, unit, category, prices, image_url, created_at, updated_at
    FROM grocery_items
    ORDER BY name ASC
  `) as GroceryRow[];

  const items = rows.map(mapGroceryRow);
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

export async function getGroceryItemById(id: string) {
  if (!hasDatabaseUrl()) {
    return seedGroceryItems.find((item) => item.id === id) ?? null;
  }

  const sql = getSql();

  if (!sql) {
    return null;
  }

  const rows = (await sql`
    SELECT id, name, unit, category, prices, image_url, created_at, updated_at
    FROM grocery_items
    WHERE id = ${id}
    LIMIT 1
  `) as GroceryRow[];

  const row = rows[0];
  return row ? mapGroceryRow(row) : null;
}

export async function getShoppingList(sessionId: string | null) {
  if (!sessionId || !hasDatabaseUrl()) {
    return [];
  }

  const sql = getSql();

  if (!sql) {
    return [];
  }

  const rows = (await sql`
    SELECT
      entries.id AS entry_id,
      entries.quantity,
      entries.completed,
      entries.created_at,
      items.id AS grocery_item_id,
      items.name,
      items.unit,
      items.category,
      items.prices,
      items.image_url,
      items.created_at AS item_created_at,
      items.updated_at AS item_updated_at
    FROM shopping_list_entries entries
    INNER JOIN grocery_items items ON items.id = entries.grocery_item_id
    WHERE entries.session_id = ${sessionId}
    ORDER BY entries.created_at DESC
  `) as ShoppingListRow[];

  return rows.map(mapShoppingRow);
}
