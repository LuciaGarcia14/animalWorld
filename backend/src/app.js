require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const path = require("path");

const connectDB = require("./config/database");

const animalShelterRoute = require("./routes/animalShelterRoute");
const animalsRoute = require("./routes/animalsRoute");
const authRoute = require("./routes/authRoute");
const interestRoute = require("./routes/interestRoute");
const contactRoutes = require("./routes/contactRoute");

const frontend = process.env.FRONTEND;


const app = express();
connectDB();

app.use(cors({ 
  origin: frontend, 
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Cross-Origin-Resource-Policy']
}));

// Middleware para agregar headers CORS a todas las respuestas
app.use((req, res, next) => {
  res.set('Cross-Origin-Resource-Policy', 'cross-origin');
  res.set('Cross-Origin-Embedder-Policy', 'unsafe-none');
  next();
});

app.use(express.json());
app.use(cookieParser());

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(mongoSanitize());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Demasiadas peticiones desde esta IP",
});
app.use("/api", apiLimiter);

app.use("/api/auth", authRoute);
app.use("/api/protectoras", animalShelterRoute);
app.use("/api/animals", animalsRoute);
app.use("/api/interests", interestRoute);
app.use("/api/contact", contactRoutes);

app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"), {
    setHeaders: (res) => {
      res.set("Cross-Origin-Resource-Policy", "cross-origin");
    },
  })
);

app.get("/", (req, res) => {
  res.send("Bienvenido a la API de Animal World - Tu servidor está funcionando correctamente.");
});

app.use("*", (req, res) => {
  console.warn("404 para:", req.method, req.originalUrl);
  res.status(404).json({ error: "Ruta no encontrada" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

module.exports = app;
