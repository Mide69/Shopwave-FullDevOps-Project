import request from "supertest";
import app from "../src/index.js";

describe("GET /health", () => {
  it("returns 200 with status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

describe("GET /api/users/:id (unauthenticated)", () => {
  it("returns 401 without token", async () => {
    const res = await request(app).get("/api/users/some-id");
    expect(res.status).toBe(401);
  });
});
