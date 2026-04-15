/** Central Express error handler — logs and returns structured JSON */
export function errorHandler(err, _req, res, _next) {
  console.error(JSON.stringify({ level: "error", service: "user-service", message: err.message, stack: err.stack, timestamp: new Date().toISOString() }));
  res.status(err.status ?? 500).json({ error: err.message ?? "Internal server error" });
}
