import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 pt-16">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-surface-muted hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="card">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-surface-muted">Join ShopWave and get 20% off your first order</p>

          <form className="mt-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-surface-muted">First name</label>
                <input type="text" placeholder="Jane" className="input" required />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-surface-muted">Last name</label>
                <input type="text" placeholder="Doe" className="input" required />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-surface-muted">Email</label>
              <input type="email" placeholder="you@example.com" className="input" required />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-surface-muted">Password</label>
              <input type="password" placeholder="Min. 8 characters" className="input" required />
            </div>
            <p className="text-xs text-surface-muted">
              By creating an account you agree to our{" "}
              <Link href="/terms" className="text-brand-500 hover:underline">Terms</Link> and{" "}
              <Link href="/privacy" className="text-brand-500 hover:underline">Privacy Policy</Link>.
            </p>
            <button type="submit" className="btn-primary w-full justify-center py-3">
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-surface-muted">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-500 hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
