import axios from "axios";
import type { Product, Order, ApiResponse } from "@/types";

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001",
  timeout: 10_000,
});

/** Attach Cognito JWT to every request */
http.interceptors.request.use(async (config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("shopwave_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  products: {
    /** Fetch paginated product list with optional search query */
    list: (params?: { q?: string; category?: string; page?: number }) =>
      http.get<ApiResponse<Product[]>>("/api/products", { params }).then((r) => r.data),
    /** Fetch single product by ID */
    get: (id: string) =>
      http.get<ApiResponse<Product>>(`/api/products/${id}`).then((r) => r.data),
  },
  orders: {
    /** Fetch all orders for the authenticated user */
    list: () => http.get<ApiResponse<Order[]>>("/api/orders").then((r) => r.data),
    /** Create a new order */
    create: (payload: { items: { productId: string; quantity: number }[] }) =>
      http.post<ApiResponse<Order>>("/api/orders", payload).then((r) => r.data),
  },
};
