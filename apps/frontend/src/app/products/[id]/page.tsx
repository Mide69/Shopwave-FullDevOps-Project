import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Star, ShoppingCart, Heart, Shield, Truck, RotateCcw } from "lucide-react";

export const metadata: Metadata = { title: "Product Detail" };

/** Product detail page — fetches product by ID from product-service */
export default function ProductDetailPage({ params }: { params: { id: string } }) {
  // In production this would be: const product = await api.products.get(params.id)
  const product = {
    id: params.id,
    name: "AirPods Pro (2nd Gen)",
    description:
      "The AirPods Pro feature Active Noise Cancellation for immersive sound, Adaptive Transparency to hear the world around you, and Personalized Spatial Audio with dynamic head tracking for theatre-like sound that surrounds you.",
    price: 249,
    originalPrice: 299,
    imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80",
    category: "Audio",
    rating: 4.9,
    reviewCount: 2841,
    inStock: true,
    tags: ["wireless", "noise-cancelling", "apple"],
  };

  return (
    <div className="mx-auto max-w-6xl px-6 pt-24 pb-20">
      <Link href="/products" className="mb-8 inline-flex items-center gap-2 text-sm text-surface-muted hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-surface-border bg-surface">
          <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="text-sm font-medium text-brand-500">{product.category}</span>
          <h1 className="mt-2 text-4xl font-bold leading-tight">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "fill-surface-border text-surface-border"}`} />
              ))}
            </div>
            <span className="text-sm text-surface-muted">{product.rating} · {product.reviewCount.toLocaleString()} reviews</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-bold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-surface-muted line-through">${product.originalPrice}</span>
            )}
            {product.originalPrice && (
              <span className="badge bg-red-500/10 text-red-400">
                Save ${product.originalPrice - product.price}
              </span>
            )}
          </div>

          <p className="mt-6 text-surface-muted leading-relaxed">{product.description}</p>

          <div className="mt-8 flex gap-3">
            <button className="btn-primary flex-1 justify-center py-3.5 text-base">
              <ShoppingCart className="h-5 w-5" /> Add to Cart
            </button>
            <button className="btn-ghost p-3.5">
              <Heart className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { icon: Shield, label: "2-Year Warranty" },
              { icon: Truck, label: "Free Shipping" },
              { icon: RotateCcw, label: "30-Day Returns" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-surface-border p-4 text-center">
                <Icon className="h-5 w-5 text-brand-500" />
                <span className="text-xs text-surface-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
