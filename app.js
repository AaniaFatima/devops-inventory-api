const express = require("express");
const client = require("prom-client");

const app = express();

app.use(express.json());

client.collectDefaultMetrics();

app.get("/health", (req, res) => {
    res.status(200).json({ status: "running" });
});

app.post("/stock", (req, res) => {
    const { quantity, sold } = req.body ?? {};

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity
    ) {
        return res.status(400).json({
            error: "Invalid stock input"
        });
    }

    res.status(200).json({
        remaining: quantity - sold
    });
});

app.get("/metrics", async (req, res) => {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
});

module.exports = app;