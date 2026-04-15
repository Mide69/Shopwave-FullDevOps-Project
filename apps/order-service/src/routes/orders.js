import { Router } from "express";
import { listOrders, getOrder, createOrder, updateOrderStatus } from "../controllers/orderController.js";

export const orderRouter = Router();

orderRouter.get("/", listOrders);
orderRouter.get("/:id", getOrder);
orderRouter.post("/", createOrder);
orderRouter.patch("/:id/status", updateOrderStatus);
