const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("./app");

test("Valid stock calculation returns remaining stock", async () => {
    const response = await request(app)
        .post("/stock")
        .send({
            quantity: 100,
            sold: 30
        });

    assert.equal(response.status, 200);
    assert.equal(response.body.remaining, 999);
});

test("Invalid stock calculation returns HTTP 400", async () => {
    const response = await request(app)
        .post("/stock")
        .send({
            quantity: 10,
            sold: 20
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Invalid stock input");
});