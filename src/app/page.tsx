import { HomePage } from "@/components/home-page";
import { getGroceryItems } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const items = await getGroceryItems(100);

  return <HomePage items={items} />;
}
