const Animals = require("../model/animals");

async function getAllAnimals() {
    return await Animals.find().populate("shelter", "name location");
}

async function getAnimalById(id) {
    return await Animals.findById(id).populate("shelter", "name location");
}

async function getAnimalsByShelter(shelterId) {
    return await Animals.find({ shelter: shelterId }).populate("shelter", "name location");
}

async function createAnimal(data) {
    return await Animals.create(data);
}

async function updateAnimal(id, data) {
    return await Animals.findByIdAndUpdate(id, data, { new: true }).populate("shelter", "name location");
}

async function deleteAnimal(id) {
    return await Animals.findByIdAndDelete(id);
}

module.exports = { getAllAnimals, getAnimalById, getAnimalsByShelter, createAnimal, updateAnimal, deleteAnimal };
