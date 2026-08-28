const { pool } = require("../config/db");

// ==========================================
// GET ALL TRAINEES
// ==========================================

const getTrainees = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM trainees
      ORDER BY id DESC
      `
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error(
      "Error fetching trainees:",
      error.message
    );

    res.status(500).json({
      message: "Failed to fetch trainees",
    });
  }
};

// ==========================================
// GET SINGLE TRAINEE
// ==========================================

const getTraineeById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM trainees
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Trainee not found",
      });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(
      "Error fetching trainee:",
      error.message
    );

    res.status(500).json({
      message: "Failed to fetch trainee",
    });
  }
};

// ==========================================
// CREATE TRAINEE
// ==========================================

const createTrainee = async (req, res) => {
  try {
    const {
      full_name,
      training_course,
      district,
      skills,
    } = req.body;

    if (!full_name || !training_course) {
      return res.status(400).json({
        message:
          "Full name and training course are required",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO trainees
      (
        full_name,
        training_course,
        district,
        skills
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [
        full_name,
        training_course,
        district || null,
        skills || null,
      ]
    );

    res.status(201).json({
      message: "Trainee created successfully",
      trainee: result.rows[0],
    });
  } catch (error) {
    console.error(
      "Error creating trainee:",
      error.message
    );

    res.status(500).json({
      message: "Failed to create trainee",
    });
  }
};

// ==========================================
// UPDATE TRAINEE
// ==========================================

const updateTrainee = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      full_name,
      training_course,
      district,
      skills,
    } = req.body;

    const result = await pool.query(
      `
      UPDATE trainees
      SET
        full_name = $1,
        training_course = $2,
        district = $3,
        skills = $4
      WHERE id = $5
      RETURNING *
      `,
      [
        full_name,
        training_course,
        district,
        skills,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Trainee not found",
      });
    }

    res.status(200).json({
      message: "Trainee updated successfully",
      trainee: result.rows[0],
    });
  } catch (error) {
    console.error(
      "Error updating trainee:",
      error.message
    );

    res.status(500).json({
      message: "Failed to update trainee",
    });
  }
};

// ==========================================
// DELETE TRAINEE
// ==========================================

const deleteTrainee = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM trainees
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Trainee not found",
      });
    }

    res.status(200).json({
      message: "Trainee deleted successfully",
      trainee: result.rows[0],
    });
  } catch (error) {
    console.error(
      "Error deleting trainee:",
      error.message
    );

    res.status(500).json({
      message: "Failed to delete trainee",
    });
  }
};

module.exports = {
  getTrainees,
  getTraineeById,
  createTrainee,
  updateTrainee,
  deleteTrainee,
};