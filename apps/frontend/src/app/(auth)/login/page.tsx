import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Sign In" };

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 pt-16">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-surface-muted hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="card">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-surface-muted">Sign in to your ShopWave account</p>

          <form className="mt-8 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-surface-muted">Email</label>
              <input type="email" placeholder="you@example.com" className="input" required />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-surface-muted">Password</label>
              <input type="password" placeholder="••••••••" className="input" required />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-surface-muted">
                <input type="checkbox" className="rounded" /> Remember me
              </label>
              <Link href="/forgot-password" className="text-brand-500 hover:underline">
                Forgot password?
              </Link>
            </div>
            <button type="submit" className="btn-primary w-full justify-center py-3">
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-surface-muted">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-brand-500 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
