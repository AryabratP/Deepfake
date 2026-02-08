import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-gray-800 text-white">
      <h1
        className="text-lg font-bold cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        Deepfake Detector
      </h1>

      <div className="space-x-4">
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/upload")}>Upload</button>
        <button
          className="bg-red-500 px-3 py-1 rounded"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
