// const mongoose = require("mongoose");

// const ticketSchema = new mongoose.Schema({
//   message: String,
//   category: String,
//   priority: String,
//   urgency: Boolean,
//   confidence: Number,
//   keywords: [String],
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// module.exports = mongoose.model("Ticket", ticketSchema);

const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
    },
    category: {
      type: String,
    },
    priority: {
      type: String,
    },
    urgency: {
      type: Boolean,
    },
    confidence: {
      type: Number,
    },
    keywords: {
      type: [String],
      default: [],
    }
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

module.exports = mongoose.model("Ticket", ticketSchema);