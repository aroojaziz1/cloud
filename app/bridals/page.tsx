import { products, sortByNewest } from "../../data/products";
import ProductGrid from "../../components/QuickView/ProductGrid";

export default function BridalsPage() {
  const bridalProducts = sortByNewest(
    products.filter((p) => p.category.toLowerCase() === "bridal")
  );

  return (
    <main className="max-w-[1440px] mx-auto px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-serif tracking-[0.2em] text-center mb-12 uppercase text-[#171717]">
        Bridal Collection
      </h1>
      <ProductGrid products={bridalProducts} />
    </main>
  );
}