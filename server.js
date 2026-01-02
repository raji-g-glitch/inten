require("dotenv").config();
require("./db");

const express = require("express");
const cors = require("cors");

const app = express();   // 👈 FIRST create app

app.use(cors());
app.use(express.json());

// TEST
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// BOOKING
app.post("/book", (req, res) => {
  console.log("BOOKING DATA:", req.body);
  res.send("Booking successful 🎉");
});

// FEEDBACK
app.post("/feedback", (req, res) => {
  console.log("FEEDBACK DATA:", req.body);
  res.send("Thanks for your feedback 😊");
});

// CONTACT
app.post("/contact", (req, res) => {
  console.log("CONTACT DATA:", req.body);
  res.send("Message sent successfully 📩");
});

// SERVER START (ONLY ONCE)
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
