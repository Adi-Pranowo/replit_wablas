const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = process.env.PORT || 3000;

const WABLAS_TOKEN = "OHujGpcw4c3L7QqXguIe4dCQPvYrh0fL4PMTccLEiKARyAaWqADLzsS";
const WABLAS_SECRET = "FjUK0NqT";
const WABLAS_URL = "https://bdg.wablas.com/api/send-message";

const fetch = require("node-fetch");

app.use(bodyParser.json());

app.post("/send", async (req, res) => {
  try {
    const payload = req.body;

    const response = await fetch(WABLAS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: WABLAS_TOKEN,
        secret: WABLAS_SECRET
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error", detail: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("✅ Wablas Proxy is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
