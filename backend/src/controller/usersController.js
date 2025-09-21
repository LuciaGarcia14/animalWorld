const { getUserById } = require("../service/usersService");

const User = require("../model/users");

const usersController = {
  getMyProfile: async (req, res) => {
    try {
      const user = await User.findById(req.user._id, "_id name email role");
      if (!user) {
        console.warn("Usuario no encontrado:", req.user._id);
        return res.status(404).json({ error: "Usuario no encontrado" });
      }
      res.json(user);
    } catch (err) {
      console.error("Error:", err.message);
      res.status(500).json({ error: err.message });
    }
  },

  getAll: async (req, res) => {
    try {
      let users;

      if (req.user.role === "user") {
        users = await User.find({ role: "protectora" }).select("-password");
      } else if (req.user.role === "protectora") {
        users = await User.find({ _id: { $ne: req.user._id } }).select("-password");
      } else {
        console.warn("Rol no permitido:", req.user.role);
        return res.status(403).json({ error: "Rol no permitido" });
      }
      res.json(users);
    } catch (err) {
      console.error("Error:", err.message);
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = usersController;


