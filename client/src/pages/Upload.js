import { useState } from "react";
import API from "../services/api";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a video file first");
      return;
    }

    const formData = new FormData();
    formData.append("video", file);

    try {
      setLoading(true);
      setResult("");

      const res = await API.post("/analysis", formData);
      setResult(res.data.analysis.result);
    } catch (error) {
      alert("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Upload Video for Analysis</h2>

      <input
        type="file"
        accept="video/*"
        className="mb-4"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        className={`px-4 py-2 text-white rounded ${
          loading ? "bg-gray-400" : "bg-green-600"
        }`}
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Analyzing... Please wait" : "Analyze Video"}
      </button>

      {loading && (
        <p className="mt-4 text-blue-600 font-medium">
          Running deepfake detection on video frames...
        </p>
      )}

      {result && (
        <p className="mt-6 text-lg font-bold">
          Final Result:{" "}
          <span
            className={`${
              result === "FAKE" ? "text-red-600" : "text-green-600"
            }`}
          >
            {result}
          </span>
        </p>
      )}
    </div>
  );
}
