const mongoose = require("mongoose");

const interestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    animal: { type: mongoose.Schema.Types.ObjectId, ref: "animals", required: true },
    shelter: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    message: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interest", interestSchema);
