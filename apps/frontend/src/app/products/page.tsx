import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Product } from "@/types";

export const metadata: Metadata = { title: "Products" };

const PRODUCTS: Product[] = [
  { id: "1", name: "AirPods Pro (2nd Gen)", description: "Active noise cancellation.", price: 249, originalPrice: 299, imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80", category: "Audio", rating: 4.9, reviewCount: 2841, inStock: true, tags: [] },
  { id: "2", name: "MacBook Pro 14″ M3", description: "Apple M3 chip.", price: 1999, imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", category: "Laptops", rating: 4.8, reviewCount: 1203, inStock: true, tags: [] },
  { id: "3", name: "Sony WH-1000XM5", description: "Industry-leading noise cancellation.", price: 349, originalPrice: 399, imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", category: "Audio", rating: 4.7, reviewCount: 3102, inStock: true, tags: [] },
  { id: "4", name: "iPad Pro 12.9″ M2", description: "M2 chip, Liquid Retina XDR.", price: 1099, imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80", category: "Tablets", rating: 4.8, reviewCount: 876, inStock: false, tags: [] },
  { id: "5", name: "Samsung 4K Monitor 32″", description: "4K UHD, 144Hz, HDR600.", price: 699, imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80", category: "Monitors", rating: 4.6, reviewCount: 542, inStock: true, tags: [] },
  { id: "6", name: "Logitech MX Master 3S", description: "8K DPI, near-silent clicks.", price: 99, originalPrice: 119, imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80", category: "Accessories", rating: 4.8, reviewCount: 4201, inStock: true, tags: [] },
  { id: "7", name: "Apple Watch Ultra 2", description: "49mm titanium, precision GPS.", price: 799, imageUrl: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80", category: "Wearables", rating: 4.9, reviewCount: 1087, inStock: true, tags: [] },
  { id: "8", name: "Keychron Q1 Pro", description: "75% wireless mechanical keyboard.", price: 199, imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80", category: "Accessories", rating: 4.7, reviewCount: 763, inStock: true, tags: [] },
];

const CATEGORIES = ["All", "Audio", "Laptops", "Tablets", "Monitors", "Accessories", "Wearables"];

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-24 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">All Products</h1>
        <p className="mt-1 text-surface-muted">{PRODUCTS.length} products available</p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-muted" />
          <input placeholder="Search products…" className="input pl-10" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className="shrink-0 rounded-full border border-surface-border px-4 py-1.5 text-sm text-surface-muted transition-all hover:border-brand-500 hover:text-white first:border-brand-500 first:bg-brand-500/10 first:text-brand-500"
            >
              {c}
            </button>
          ))}
          <button className="btn-ghost shrink-0 gap-1.5 py-1.5">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
