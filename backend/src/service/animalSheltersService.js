const User = require('../model/users'); 

async function createAnimalShelter(animalShelterData) {
  try {
    const newAnimalShelter = new User({
      ...animalShelterData,
      role: "protectora",
    });
    const savedAnimalShelter = await newAnimalShelter.save();
    return savedAnimalShelter;
  } catch (error) {
    console.error('Error creating animal shelter:', error);
    throw error;
  }
}

async function getAnimalShelterByUser(userId) {
  try {
    const animalShelter = await User.findOne({ _id: userId, role: "protectora" });
    return animalShelter;
  } catch (error) {
    console.error('Error fetching user animal shelter:', error);
    throw error;
  }
}

async function getAnimalShelterById(animalShelterId) {
  try {
    const animalShelter = await User.findOne({ _id: animalShelterId, role: "protectora" });
    return animalShelter;
  } catch (error) {
    console.error('Error fetching animal shelter by ID:', error);
    throw error;
  }
}

async function updateAnimalShelter(animalShelterId, updateData) {
  try {
    const updatedAnimalShelter = await User.findOneAndUpdate(
      { _id: animalShelterId, role: "protectora" },
      updateData,
      { new: true, runValidators: true }
    );
    if (!updatedAnimalShelter) {
      throw new Error('Animal shelter not found');
    }
    return updatedAnimalShelter;
  } catch (error) {
    console.error('Error updating animal shelter:', error);
    throw error;
  }
}

async function deleteAnimalShelter(animalShelterId) {
  try {
    const deletedAnimalShelter = await User.findOneAndDelete({
      _id: animalShelterId,
      role: "protectora",
    });
    return deletedAnimalShelter;
  } catch (error) {
    console.error('Error deleting animal shelter:', error);
    throw error;
  }
}

module.exports = {
  createAnimalShelter,
  getAnimalShelterByUser,
  getAnimalShelterById,
  updateAnimalShelter,
  deleteAnimalShelter,
};
