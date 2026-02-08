const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    videoName: {
      type: String,
      required: true,
    },
    result: {
      type: String,
      enum: ["FAKE", "REAL"],
      required: true,
    },
    fakeFrames: {
      type: Number,
      required: true,
    },
    totalFrames: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Analysis", analysisSchema);
