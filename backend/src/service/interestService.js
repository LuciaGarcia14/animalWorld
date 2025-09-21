const Interest = require("../model/interest");

const createInterest = async ({ userId, animalId, shelterId, message }) => {
  const existing = await Interest.findOne({ user: userId, animal: animalId });
  if (existing) return existing;

  const interest = new Interest({
    user: userId,
    animal: animalId,
    shelter: shelterId,
    message,
  });
  return await interest.save();
};

const removeInterest = async (userId, animalId) => {
  return await Interest.findOneAndDelete({ user: userId, animal: animalId });
};

const getUserInterests = async (userId, shelterId) => {
  const query = { user: userId };
  if (shelterId) query.shelter = shelterId;

  return await Interest.find(query)
    .populate("animal")
    .populate("shelter", "name email city");
};

const getShelterInterests = async (shelterId) => {
  return await Interest.find({ shelter: shelterId })
    .populate("animal")
    .populate("user", "name email");
};

module.exports = {
  createInterest,
  removeInterest,
  getUserInterests,
  getShelterInterests,
};
