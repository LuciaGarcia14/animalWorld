const Animal = require("../model/animals");

const getAll = async (req, res) => {
  try {
    const animals = await Animal.find().populate("shelter", "name email role");
    res.json(animals);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

const getByShelter = async (req, res) => {
  try {
    const { shelterId } = req.params;

    const animals = await Animal.find({ shelter: shelterId });
    res.json(animals);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

const getMine = async (req, res) => {
  try {

    if (req.user.role !== "protectora") {
      return res.status(403).json({ error: "Solo las protectoras pueden ver sus animales" });
    }

    const animals = await Animal.find({ shelter: req.user._id });
    res.json(animals);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {

    if (req.user.role !== "protectora") {
      return res.status(403).json({ error: "Solo las protectoras pueden crear animales" });
    }

    const animal = new Animal({
      ...req.body,
      shelter: req.user._id, 
      photo: req.file ? `/uploads/animals/${req.file.filename}` : null, 
    });

    await animal.save();
    res.status(201).json(animal);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(400).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {

    if (req.user.role !== "protectora") {
      console.warn("Usuario no es protectora:", req.user.role);
      return res.status(403).json({ error: "Solo las protectoras pueden modificar animales" });
    }

    const animalCheck = await Animal.findById(req.params.id);
    if (!animalCheck) {
      console.warn("No existe animal con ese ID:", req.params.id);
      return res.status(404).json({ error: "Animal no encontrado" });
    }

    const updates = { ...req.body };
    if (req.file) {
      updates.photo = `/uploads/animals/${req.file.filename}`; 
    }

    const updatedAnimal = await Animal.findOneAndUpdate(
      { _id: req.params.id, shelter: req.user._id },
      updates,
      { new: true }
    );

    if (!updatedAnimal) {
      console.warn("Animal no encontrado o no pertenece a esta protectora");
      return res.status(404).json({ error: "Animal no encontrado o sin permisos" });
    }
    res.json(updatedAnimal);
  } catch (err) {
    console.error("Error inesperado:", err.message);
    res.status(500).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {

    const deleted = await Animal.findOneAndDelete({
      _id: req.params.id,
      shelter: req.user._id,
    });

    if (!deleted) {
      console.warn("Animal no encontrado o no pertenece a esta protectora");
      return res.status(404).json({ error: "Animal no encontrado o sin permisos" });
    }
  res.json({ message: "Animal eliminado con éxito" });
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getByShelter, getMine, create, update, remove };
