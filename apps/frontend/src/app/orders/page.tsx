import type { Metadata } from "next";
import { Package, Clock, CheckCircle, Truck, XCircle } from "lucide-react";

export const metadata: Metadata = { title: "My Orders" };

const STATUS_CONFIG = {
  pending:    { label: "Pending",    icon: Clock,        color: "text-amber-400",  bg: "bg-amber-400/10" },
  processing: { label: "Processing", icon: Package,      color: "text-blue-400",   bg: "bg-blue-400/10" },
  shipped:    { label: "Shipped",    icon: Truck,        color: "text-purple-400", bg: "bg-purple-400/10" },
  delivered:  { label: "Delivered",  icon: CheckCircle,  color: "text-green-400",  bg: "bg-green-400/10" },
  cancelled:  { label: "Cancelled",  icon: XCircle,      color: "text-red-400",    bg: "bg-red-400/10" },
} as const;

const ORDERS = [
  { id: "ORD-001", date: "Jul 12, 2025", total: 249, status: "delivered" as const, items: ["AirPods Pro (2nd Gen)"], tracking: "1Z999AA10123456784" },
  { id: "ORD-002", date: "Jul 18, 2025", total: 1999, status: "shipped" as const, items: ["MacBook Pro 14″ M3"], tracking: "1Z999AA10123456785" },
  { id: "ORD-003", date: "Jul 22, 2025", total: 349, status: "processing" as const, items: ["Sony WH-1000XM5"], tracking: null },
];

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pt-24 pb-20">
      <h1 className="text-3xl font-bold">My Orders</h1>
      <p className="mt-1 text-surface-muted">{ORDERS.length} orders total</p>

      <div className="mt-8 space-y-4">
        {ORDERS.map((order) => {
          const { label, icon: Icon, color, bg } = STATUS_CONFIG[order.status];
          return (
            <div key={order.id} className="card hover:border-brand-500/30">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-white">{order.id}</p>
                  <p className="mt-0.5 text-sm text-surface-muted">{order.date}</p>
                  <p className="mt-2 text-sm text-surface-muted">{order.items.join(", ")}</p>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <span className={`badge ${bg} ${color} gap-1.5`}>
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </span>
                  <span className="text-lg font-bold text-white">${order.total}</span>
                </div>
              </div>
              {order.tracking && (
                <div className="mt-4 rounded-xl border border-surface-border bg-surface px-4 py-3">
                  <p className="text-xs text-surface-muted">Tracking Number</p>
                  <p className="mt-0.5 font-mono text-sm text-brand-500">{order.tracking}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
