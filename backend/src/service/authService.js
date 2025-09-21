const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Users = require("../model/users");

async function registerUser({ name, email, password, role }) {
  const exists = await Users.findOne({ email });
  if (exists) throw new Error("El email ya está registrado");

  const hashed = await bcrypt.hash(password, 10);
  const user = await Users.create({ name, email, password: hashed, role });

  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

async function loginUser({ email, password }) {
  const user = await Users.findOne({ email });
  if (!user) throw new Error("Credenciales inválidas");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new Error("Credenciales inválidas");

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET || "secreto",
    { expiresIn: "1d" }
  );

  return {
    token,
    user: { id: user._id, name: user.name, role: user.role }
  };
}

module.exports = { registerUser, loginUser };
