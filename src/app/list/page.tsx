import { cookies } from "next/headers";
import { ShoppingListPage } from "@/components/shopping-list-page";
import { getShoppingList } from "@/lib/data";
import { sessionCookieName } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function ListRoute() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(sessionCookieName)?.value ?? null;
  const entries = await getShoppingList(sessionId);

  return <ShoppingListPage initialEntries={entries} />;
}
