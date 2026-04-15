"use client";

import { X, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import type { CartItem } from "@/types";

interface Props {
  open: boolean;
  onClose: () => void;
}

const MOCK_ITEMS: CartItem[] = [
  {
    product: {
      id: "1",
      name: "AirPods Pro (2nd Gen)",
      description: "",
      price: 249,
      imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=200&q=80",
      category: "Audio",
      rating: 4.9,
      reviewCount: 2841,
      inStock: true,
      tags: [],
    },
    quantity: 1,
  },
];

/** Slide-over cart drawer with item list and checkout CTA */
export function CartDrawer({ open, onClose }: Props) {
  const subtotal = MOCK_ITEMS.reduce((s, i) => s + i.product.price * i.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={clsx(
          "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      {/* Drawer */}
      <aside
        className={clsx(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-surface-border bg-surface-card shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-surface-border px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-500" />
            <h2 className="text-lg font-semibold">Your Cart</h2>
            <span className="badge bg-brand-500/10 text-brand-500">{MOCK_ITEMS.length}</span>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-surface-muted hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {MOCK_ITEMS.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 rounded-xl border border-surface-border p-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface">
                <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <p className="text-sm font-medium text-white line-clamp-1">{product.name}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">${product.price * quantity}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-surface-muted">Qty: {quantity}</span>
                    <button className="text-surface-muted hover:text-red-400 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-surface-border px-6 py-6 space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-surface-muted">Subtotal</span>
            <span className="font-semibold text-white">${subtotal}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-surface-muted">Shipping</span>
            <span className="font-semibold text-green-400">Free</span>
          </div>
          <div className="flex items-center justify-between border-t border-surface-border pt-4">
            <span className="font-semibold text-white">Total</span>
            <span className="text-xl font-bold text-white">${subtotal}</span>
          </div>
          <Link href="/cart" onClick={onClose} className="btn-primary w-full justify-center text-base py-3.5">
            Checkout <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </aside>
    </>
  );
}
