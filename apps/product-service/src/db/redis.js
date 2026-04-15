import Redis from "redis";

const client = Redis.createClient({ url: process.env.REDIS_URL || "redis://localhost:6379" });
client.on("error", (err) => console.error("Redis error:", err));
client.connect();

export default client;
