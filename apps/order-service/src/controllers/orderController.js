import { query } from "../db/connection.js";
import { publishOrderEvent } from "../state-machine/orderStateMachine.js";
import { randomUUID } from "crypto";

/** List all orders for the authenticated user */
export async function listOrders(req, res, next) {
  try {
    const { rows } = await query("SELECT * FROM orders ORDER BY created_at DESC");
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
}

/** Get a single order by ID */
export async function getOrder(req, res, next) {
  try {
    const { rows } = await query("SELECT * FROM orders WHERE id = $1", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Order not found" });
    res.json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/** Create a new order and publish an event to SQS */
export async function createOrder(req, res, next) {
  try {
    const id = randomUUID();
    const { items, total } = req.body;
    const { rows } = await query(
      "INSERT INTO orders (id, items, total, status) VALUES ($1, $2, $3, 'pending') RETURNING *",
      [id, JSON.stringify(items), total]
    );
    await publishOrderEvent({ type: "ORDER_CREATED", orderId: id, items, total });
    res.status(201).json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/** Update order status and publish state transition event */
export async function updateOrderStatus(req, res, next) {
  try {
    const { status } = req.body;
    const { rows } = await query(
      "UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
      [status, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: "Order not found" });
    await publishOrderEvent({ type: "ORDER_STATUS_UPDATED", orderId: req.params.id, status });
    res.json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
}
