const Users = require("../model/users");

async function getUserById(id) {
  return await Users.findById(id).select("-password");
}

module.exports = { getUserById };
