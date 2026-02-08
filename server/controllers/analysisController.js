const { exec } = require("child_process");
const path = require("path");
const Analysis = require("../models/Analysis");

const runAnalysis = async (req, res) => {
  try {
    const videoPath = req.file.path;

    const mlScriptPath = path.join(
      __dirname,
      "..",
      "..",
      "ml",
      "inference.py"
    );

    exec(`py "${mlScriptPath}" "${videoPath}"`, async (error, stdout, stderr) => {
      
      if (error) {
        console.error(" ML ERROR:");
        console.error(stderr);
        return res.status(500).json({
          message: "ML execution failed",
          error: stderr || error.message,
        });
      }

      
      console.log("==================================");
      console.log(" ML INFERENCE OUTPUT START");
      console.log("==================================");
      console.log(stdout);
      console.log("==================================");
      console.log(" ML INFERENCE OUTPUT END");
      console.log("==================================");

      // Parse final result from ML output
      const result = stdout.includes("FINAL VERDICT: FAKE")
        ? "FAKE"
        : "REAL";

      // Keep dummy frame values (DO NOT CHANGE NOW)
      const fakeFrames = result === "FAKE" ? 10 : 0;
      const totalFrames = 30;

      const analysis = await Analysis.create({
        user: req.user._id,
        videoName: req.file.originalname,
        result,
        fakeFrames,
        totalFrames,
      });

      res.status(201).json({
        message: "Analysis complete",
        analysis,
      });
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { runAnalysis };
