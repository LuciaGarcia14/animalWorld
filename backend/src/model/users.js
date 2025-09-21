const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "protectora"], default: "user" },
    city: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("users", userSchema);
