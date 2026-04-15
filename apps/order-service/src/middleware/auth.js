export function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  next();
}

export function errorHandler(err, _req, res, _next) {
  console.error(JSON.stringify({ level: "error", service: "order-service", message: err.message, timestamp: new Date().toISOString() }));
  res.status(err.status ?? 500).json({ error: err.message ?? "Internal server error" });
}
