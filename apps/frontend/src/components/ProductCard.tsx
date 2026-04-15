"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { clsx } from "clsx";
import type { Product } from "@/types";

interface Props {
  product: Product;
}

/** Product card with image, rating, price, and add-to-cart action */
export function ProductCard({ product }: Props) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card transition-all hover:border-brand-500/40 hover:shadow-xl hover:shadow-brand-500/5">
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-surface">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {discount && (
          <span className="badge absolute left-3 top-3 bg-red-500/90 text-white">
            -{discount}%
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface/70 backdrop-blur-sm">
            <span className="badge border border-surface-border bg-surface-card text-surface-muted">
              Out of Stock
            </span>
          </div>
        )}
        <button className="absolute right-3 top-3 rounded-full border border-surface-border bg-surface-card/80 p-2 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:border-red-400 hover:text-red-400">
          <Heart className="h-4 w-4" />
        </button>
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-brand-500">{product.category}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-white hover:text-brand-500 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={clsx(
                  "h-3.5 w-3.5",
                  i < Math.floor(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "fill-surface-border text-surface-border"
                )}
              />
            ))}
          </div>
          <span className="text-xs text-surface-muted">({product.reviewCount.toLocaleString()})</span>
        </div>

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-surface-muted line-through">${product.originalPrice}</span>
            )}
          </div>
          <button
            disabled={!product.inStock}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white transition-all hover:bg-brand-600 active:scale-95 disabled:opacity-40"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
