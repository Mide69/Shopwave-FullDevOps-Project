import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, Tag } from "lucide-react";

export const metadata: Metadata = { title: "Cart" };

const ITEMS = [
  { id: "1", name: "AirPods Pro (2nd Gen)", price: 249, quantity: 1, imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=200&q=80", category: "Audio" },
  { id: "2", name: "MacBook Pro 14″ M3", price: 1999, quantity: 1, imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&q=80", category: "Laptops" },
];

export default function CartPage() {
  const subtotal = ITEMS.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-6xl px-6 pt-24 pb-20">
      <h1 className="text-3xl font-bold">Shopping Cart</h1>
      <p className="mt-1 text-surface-muted">{ITEMS.length} items</p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {ITEMS.map((item) => (
            <div key={item.id} className="card flex gap-5">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-brand-500">{item.category}</p>
                    <p className="font-semibold text-white">{item.name}</p>
                  </div>
                  <button className="text-surface-muted hover:text-red-400 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 rounded-xl border border-surface-border p-1">
                    <button className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-surface transition-colors">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                    <button className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-surface transition-colors">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-lg font-bold">${item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="card h-fit space-y-4">
          <h2 className="text-lg font-semibold">Order Summary</h2>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-muted" />
              <input placeholder="Promo code" className="input pl-10 py-2.5 text-sm" />
            </div>
            <button className="btn-ghost py-2.5 px-4 text-sm">Apply</button>
          </div>

          <div className="space-y-3 border-t border-surface-border pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-surface-muted">Subtotal</span>
              <span>${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-surface-muted">Shipping</span>
              <span className="text-green-400">Free</span>
            </div>
            <div className="flex justify-between border-t border-surface-border pt-3 font-semibold">
              <span>Total</span>
              <span className="text-xl">${total.toLocaleString()}</span>
            </div>
          </div>

          <Link href="/checkout" className="btn-primary w-full justify-center py-3.5 text-base">
            Proceed to Checkout <ArrowRight className="h-4 w-4" />
          </Link>

          <Link href="/products" className="block text-center text-sm text-surface-muted hover:text-white transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
