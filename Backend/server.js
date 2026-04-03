const mongoose = require("mongoose");
const Ticket = require("./models/Ticket.js");

mongoose.connect("mongodb://127.0.0.1:27017/ticketsDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const cors = require("cors");
const express = require("express");
const analyzeTicket = require("./analyzer/analyzeTicket");

const app = express();
app.use(cors());

// Middleware
app.use(express.json());

// Test route
app.get("/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: "Error fetching tickets" });
  }
});

// MAIN API

app.post("/tickets/analyze", async (req, res) => {
  try {
    console.log("Incoming body:", req.body);

    const message = req.body.text || req.body.message;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const result = analyzeTicket(message);

    const ticket = new Ticket({
      message: message, // 
      category: result.category,
      priority: result.priority,
      urgency: result.urgency,
      confidence: result.confidence,
      keywords: result.keywords,
    });

    await ticket.save();

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});