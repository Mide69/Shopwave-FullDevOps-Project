import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { startConsumer } from "./consumers/sqsConsumer.js";

const app = express();
const PORT = process.env.PORT ?? 3004;

app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok", service: "notification-service", ts: new Date().toISOString() }));
app.use((_req, res) => res.status(404).json({ error: "Not found" }));

app.listen(PORT, () => {
  console.log(JSON.stringify({ level: "info", service: "notification-service", message: `Listening on :${PORT}`, timestamp: new Date().toISOString() }));
  startConsumer();
});

export default app;
