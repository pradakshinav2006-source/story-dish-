// server.js
require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});


db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
  } else {
    console.log("MySQL connected successfully!");
  }
});

// Contact submissions (unchanged)
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required!" });
  }

  const query = "INSERT INTO contact_submissions (name, email, message) VALUES (?, ?, ?)";
  db.query(query, [name, email, message], (err, result) => {
    if (err) {
      console.error("Error inserting data:", err.message);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Contact form submitted successfully!" });
  });
});

// Story submissions
app.post("/api/story", (req, res) => {
  const { name, email, story } = req.body;

  console.log("Received story:", req.body); // debug

  if (!name || !email || !story) {
    return res.status(400).json({ error: "All fields are required!" });
  }

  const query = "INSERT INTO story_submissions (name, email, story) VALUES (?, ?, ?)";
  db.query(query, [name, email, story], (err, result) => {
    if (err) {
      console.error("Error inserting story:", err.message);
      return res.status(500).json({ error: "Database error" });
    }
    console.log("Story inserted:", result.insertId);
    res.json({ message: "Your story has been submitted successfully!" });
  });
});

app.post("/api/payment", (req, res) => {
  const { name, amount } = req.body;

  const sql =
    "INSERT INTO payments (name, amount, status) VALUES (?, ?, ?)";

  db.query(sql, [name, amount, "SUCCESS"], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "❌ Payment Failed (Demo)",
      });
    }

    res.json({
      message: "✅ Payment Successful (Demo)",
      paymentId: result.insertId,
    });
  });
});
// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
