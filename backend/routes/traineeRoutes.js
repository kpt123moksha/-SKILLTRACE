const express = require("express");

const router = express.Router();

const {
  getTrainees,
  getTraineeById,
  createTrainee,
  updateTrainee,
  deleteTrainee,
} = require("../controllers/traineeController");

// GET all trainees
router.get("/", getTrainees);

// GET one trainee
router.get("/:id", getTraineeById);

// CREATE trainee
router.post("/", createTrainee);

// UPDATE trainee
router.put("/:id", updateTrainee);

// DELETE trainee
router.delete("/:id", deleteTrainee);

module.exports = router;