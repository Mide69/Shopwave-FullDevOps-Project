import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { orderRouter } from "./routes/orders.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT ?? 3003;

app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok", service: "order-service", ts: new Date().toISOString() }));
app.use("/api/orders", orderRouter);
app.use((_req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);

app.listen(PORT, () =>
  console.log(JSON.stringify({ level: "info", service: "order-service", message: `Listening on :${PORT}`, timestamp: new Date().toISOString() }))
);

export default app;
