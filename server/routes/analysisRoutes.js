const express = require("express");
const Analysis = require("../models/Analysis");
const { protect } = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");
const { runAnalysis } = require("../controllers/analysisController");

const router = express.Router();

// ===============================
// MULTER CONFIG (video upload)
// ===============================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ===============================
// CREATE analysis (UPLOAD + ML)
// POST /api/analysis
// ===============================
router.post(
  "/",
  protect,
  upload.single("video"),
  runAnalysis
);

// ===============================
// GET user's analysis history
// GET /api/analysis/analyses
// ===============================
router.get("/analyses", protect, async (req, res) => {
  try {
    const analyses = await Analysis.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json(analyses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
