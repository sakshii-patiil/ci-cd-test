const request = require("supertest");
const app = require("../server");

describe("POST /api/applications", () => {
  it("creates an application successfully", async () => {
    const res = await request(app).post("/api/applications").send({
      jobId: 1,
      name: "Jane Doe",
      email: "jane@example.com",
      coverLetter: "I am excited to apply.",
    });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Jane Doe");
    expect(res.body.jobTitle).toBe("Frontend Developer");
  });

  it("returns 400 when required fields are missing", async () => {
    const res = await request(app).post("/api/applications").send({ jobId: 1 });
    expect(res.status).toBe(400);
  });

  it("returns 404 for non-existent job", async () => {
    const res = await request(app).post("/api/applications").send({
      jobId: 999,
      name: "John",
      email: "john@example.com",
    });
    expect(res.status).toBe(404);
  });
});
