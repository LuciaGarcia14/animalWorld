const jwt = require("jsonwebtoken");
const User = require("../model/users");

const verify_token = (roles = []) => {
  return async (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      console.warn("No llegó Authorization header");
      return res.status(403).json({ error: "Token requerido" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      console.warn("No llegó token en el header");
      return res.status(403).json({ error: "Token requerido" });
    }

    try {
      console.log("Verificando token:", token);
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secreto");
      

      const userId = decoded.id || decoded._id;

      const user = await User.findById(userId);
      if (!user) {
        console.warn("Usuario no encontrado en DB:", userId);
        return res.status(401).json({ error: "Usuario no encontrado" });
      }

      if (roles.length > 0 && !roles.includes(user.role)) {
        console.warn("Rol no permitido:", user.role);
        return res.status(403).json({ error: "No tienes permisos" });
      }

      req.user = user;
      next();
    } catch (err) {
      res.status(401).json({ error: "Token inválido o expirado" });
    }
  };
};

module.exports = { verify_token };
