const mongoose = require("mongoose");

const todoItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TodoItem", todoItemSchema);
