const mongoose = require("mongoose");

const animalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    species: { type: String, required: true },
    age: { type: Number, required: true },
    description: { type: String, default: "" },
    shelter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "animalShelters",
      required: true,
    },
    photo: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("animals", animalSchema);
