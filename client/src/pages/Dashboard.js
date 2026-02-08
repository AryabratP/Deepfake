import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/analysis/analyses").then((res) => setData(res.data));
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Analysis History</h2>

        <p className="text-gray-600 mb-6">
          Below is the history of videos you have analyzed using the system.
        </p>

        <a
          href="/upload"
          className="inline-block mb-6 text-blue-600 underline"
        >
          + Upload New Video
        </a>

        {data.length === 0 ? (
          <div className="bg-white p-6 rounded border text-gray-600">
            No analysis records found. Upload a video to get started.
          </div>
        ) : (
          <div className="space-y-4">
            {data.map((item) => (
              <div
                key={item._id}
                className="bg-white border rounded p-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">Video: {item.videoName}</p>
                  <p className="text-sm text-gray-500">
                    Analyzed on:{" "}
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>

                <div
                  className={`font-bold text-lg ${
                    item.result === "FAKE"
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {item.result}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
