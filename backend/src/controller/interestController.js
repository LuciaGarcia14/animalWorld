const Interest = require("../model/interest");

exports.createInterest = async (req, res) => {
  try {
    const { animal, shelter, message } = req.body;

    if (!animal || !shelter) {
      console.warn("Faltan campos: animal y shelter son obligatorios");
      return res.status(400).json({ error: "animal y shelter son obligatorios" });
    }

    const exists = await Interest.findOne({ user: req.user._id, animal });
    if (exists) {
      console.log("Ya existe el interés.");
      return res.status(200).json(exists);
    }

    const doc = new Interest({
      user: req.user._id,
      animal,  
      shelter,   
      message: message || "",
    });

    const saved = await doc.save();
    return res.status(201).json(saved);
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ error: err.message });
  }
};

exports.removeInterest = async (req, res) => {
  try {
    const { animal } = req.body;
    if (!animal) {
      console.warn("Falta animal");
      return res.status(400).json({ error: "animal es obligatorio" });
    }

    const deleted = await Interest.findOneAndDelete({
      user: req.user._id,
      animal,
    });

    if (!deleted) {
      console.warn("No había interés para borrar");
      return res.status(404).json({ error: "Interés no encontrado" });
    }
    return res.json({ ok: true, removedId: deleted._id });
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ error: err.message });
  }
};

exports.getUserInterests = async (req, res) => {
  try {
    console.log("📡 [getUserInterests] Usuario:", req.user?._id);

    const list = await Interest.find({ user: req.user._id })
      .populate("animal", "name species")
      .populate("shelter", "name email role");
    return res.json(list);
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ error: err.message });
  }
};

exports.getShelterInterests = async (req, res) => {
  try {
    const { shelterId } = req.params;

    const list = await Interest.find({ shelter: shelterId })
      .populate("user", "name email")
      .populate("animal", "name species");
    return res.json(list);
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ error: err.message });
  }
};
