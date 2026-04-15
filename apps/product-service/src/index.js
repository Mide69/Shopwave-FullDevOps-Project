import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { productRouter } from "./routes/products.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT ?? 3002;

app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok", service: "product-service", ts: new Date().toISOString() }));
app.use("/api/products", productRouter);
app.use((_req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);

app.listen(PORT, () =>
  console.log(JSON.stringify({ level: "info", service: "product-service", message: `Listening on :${PORT}`, timestamp: new Date().toISOString() }))
);

export default app;
