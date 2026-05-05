const request = require("supertest");
const app = require("../server");

describe("GET /api/jobs", () => {
  it("returns all jobs", async () => {
    const res = await request(app).get("/api/jobs");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("returns a single job by id", async () => {
    const res = await request(app).get("/api/jobs/1");
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
  });

  it("returns 404 for unknown job", async () => {
    const res = await request(app).get("/api/jobs/999");
    expect(res.status).toBe(404);
  });
});

describe("GET /health", () => {
  it("returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
