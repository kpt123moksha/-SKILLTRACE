const express = require("express");
const cors = require("cors");

require("dotenv").config();

const { connectDB } = require("./config/db");

const traineeRoutes = require(
  "./routes/traineeRoutes"
);

const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());

// ==========================================
// DATABASE CONNECTION
// ==========================================

connectDB();

// ==========================================
// ROUTES
// ==========================================

app.get("/", (req, res) => {
  res.json({
    message:
      "SKILLTRACE Backend is Running with PostgreSQL 🚀",
  });
});

app.use(
  "/api/trainees",
  traineeRoutes
);

// ==========================================
// SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});