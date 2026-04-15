"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Search, Menu, X, Zap } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";
import { CartDrawer } from "./CartDrawer";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
];

/** Top navigation bar with cart drawer, search, and mobile menu */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-surface-border bg-surface/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500">
              <Zap className="h-4 w-4 text-white" />
            </span>
            ShopWave
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  pathname.startsWith(href)
                    ? "bg-brand-500/10 text-brand-500"
                    : "text-surface-muted hover:text-white"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="hidden rounded-lg p-2 text-surface-muted transition-colors hover:text-white md:flex">
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative rounded-lg p-2 text-surface-muted transition-colors hover:text-white"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                3
              </span>
            </button>
            <Link href="/login" className="hidden btn-primary md:inline-flex">
              Sign In
            </Link>
            <button
              className="rounded-lg p-2 text-surface-muted md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-surface-border bg-surface-card px-6 py-4 md:hidden">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-medium text-surface-muted hover:text-white"
              >
                {label}
              </Link>
            ))}
            <Link href="/login" className="btn-primary mt-4 w-full justify-center">
              Sign In
            </Link>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
