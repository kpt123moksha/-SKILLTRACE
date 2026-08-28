const mongoose = require("mongoose");

const traineeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    age: {
      type: Number,
    },

    course: {
      type: String,
    },

    skills: {
      JavaScript: {
        type: Number,
        default: 0,
      },

      React: {
        type: Number,
        default: 0,
      },

      NodeJS: {
        type: Number,
        default: 0,
      },

      Communication: {
        type: Number,
        default: 0,
      },
    },

    employmentProbability: {
      type: Number,
      default: 0,
    },

    riskScore: {
      type: Number,
      default: 0,
    },

    actionStatuses: {
      type: Map,
      of: String,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

const Trainee = mongoose.model("Trainee", traineeSchema);

module.exports = Trainee;