const User = require("../model/users");

const getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role !== "protectora") {
      return res.status(404).json({ error: "Protectora no encontrada" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      description: user.description || "",
      city: user.city || "",
      role: user.role,
    });
  } catch (err) {
    console.error("Error en getById:", err.message);
    res.status(500).json({ error: err.message });
  }
};

const getMine = async (req, res) => {
  try {
    if (req.user.role !== "protectora") {
      return res.status(403).json({ error: "Este usuario no es una protectora" });
    }

    res.json({
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      description: req.user.description || "",
      city: req.user.city || "",
      role: req.user.role,
    });
  } catch (err) {
    console.error("Error en getMine:", err.message);
    res.status(500).json({ error: err.message });
  }
};

const updateMine = async (req, res) => {
  try {
    if (req.user.role !== "protectora") {
      return res.status(403).json({ error: "Este usuario no es una protectora" });
    }

    const { name, email, description, city } = req.body;

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { name, email, description, city },
      { new: true, runValidators: true }
    );

    res.json({
      _id: updated._id,
      name: updated.name,
      email: updated.email,
      description: updated.description || "",
      city: updated.city || "",
      role: updated.role,
    });
  } catch (err) {
    console.error("Error en updateMine:", err.message);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getById, getMine, updateMine };
