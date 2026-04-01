import Link from "next/link";
import { ProductDetailPage } from "@/components/product-detail-page";
import { getGroceryItemById } from "@/lib/data";

export const dynamic = "force-dynamic";

type ProductRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductRoute({ params }: ProductRouteProps) {
  const { id } = await params;
  const item = await getGroceryItemById(id);

  if (!item) {
    return (
      <section className="rounded-[2.5rem] border border-dashed border-slate-300 bg-white/75 px-6 py-16 text-center shadow-xl shadow-slate-100/80">
        <h1 className="font-[family:var(--font-heading)] text-3xl font-semibold text-slate-950">
          Product not found
        </h1>
        <p className="mt-3 text-slate-500">
          This grocery item could not be loaded from the current catalog.
        </p>
        <Link
          href="/search"
          className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Back to search
        </Link>
      </section>
    );
  }

  return <ProductDetailPage item={item} />;
}
