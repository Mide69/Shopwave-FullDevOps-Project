import Link from "next/link";
import { ArrowRight, ShoppingBag, Zap, Shield, Truck } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types";

const FEATURED: Product[] = [
  {
    id: "1",
    name: "AirPods Pro (2nd Gen)",
    description: "Active noise cancellation, Adaptive Transparency, Personalized Spatial Audio.",
    price: 249,
    originalPrice: 299,
    imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80",
    category: "Audio",
    rating: 4.9,
    reviewCount: 2841,
    inStock: true,
    tags: ["wireless", "noise-cancelling"],
  },
  {
    id: "2",
    name: "MacBook Pro 14″ M3",
    description: "Apple M3 chip, 18-hour battery, Liquid Retina XDR display.",
    price: 1999,
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    category: "Laptops",
    rating: 4.8,
    reviewCount: 1203,
    inStock: true,
    tags: ["apple", "m3"],
  },
  {
    id: "3",
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancellation with 30-hour battery life.",
    price: 349,
    originalPrice: 399,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    category: "Audio",
    rating: 4.7,
    reviewCount: 3102,
    inStock: true,
    tags: ["wireless", "sony"],
  },
  {
    id: "4",
    name: "iPad Pro 12.9″ M2",
    description: "M2 chip, Liquid Retina XDR, Apple Pencil hover, Wi-Fi 6E.",
    price: 1099,
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
    category: "Tablets",
    rating: 4.8,
    reviewCount: 876,
    inStock: false,
    tags: ["apple", "tablet"],
  },
];

const FEATURES = [
  { icon: Zap, title: "Lightning Fast", desc: "Sub-second page loads powered by edge CDN." },
  { icon: Shield, title: "Secure Checkout", desc: "PCI-DSS compliant, end-to-end encrypted." },
  { icon: Truck, title: "Free Shipping", desc: "Free 2-day delivery on orders over $50." },
  { icon: ShoppingBag, title: "Easy Returns", desc: "Hassle-free 30-day return policy." },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-hero-glow pt-24 pb-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <span className="badge mb-6 border border-brand-500/30 bg-brand-500/10 text-brand-500">
            ✦ New arrivals every week
          </span>
          <h1 className="font-display text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Shop the future,{" "}
            <span className="bg-gradient-to-r from-brand-500 to-purple-400 bg-clip-text text-transparent">
              delivered today
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-surface-muted">
            Discover premium tech, fashion, and lifestyle products — curated for the modern shopper.
            Fast shipping, easy returns, world-class support.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/products" className="btn-primary text-base px-8 py-3.5">
              Shop Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/orders" className="btn-ghost text-base px-8 py-3.5">
              Track Order
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="border-y border-surface-border bg-surface-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-surface-border md:grid-cols-4 md:divide-y-0">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4 p-8">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10">
                <Icon className="h-5 w-5 text-brand-500" />
              </div>
              <div>
                <p className="font-semibold text-white">{title}</p>
                <p className="mt-1 text-sm text-surface-muted">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-brand-500">Hand-picked for you</p>
            <h2 className="mt-1 text-3xl font-bold">Featured Products</h2>
          </div>
          <Link href="/products" className="btn-ghost hidden md:inline-flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-purple-700 p-12 text-center">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          <h2 className="relative text-3xl font-bold md:text-4xl">
            Get 20% off your first order
          </h2>
          <p className="relative mt-3 text-brand-100">
            Sign up today and unlock exclusive member pricing.
          </p>
          <Link href="/register" className="relative mt-8 inline-flex btn-primary bg-white text-brand-700 hover:bg-brand-50 px-8 py-3.5 text-base">
            Create Free Account <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
