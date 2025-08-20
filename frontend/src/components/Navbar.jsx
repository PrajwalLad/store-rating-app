import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Failed to parse user:", err);
      localStorage.removeItem("user");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between bg-gray-900 text-white px-6 py-3">
      <h1
        onClick={() => navigate("/")}
        className="text-lg font-bold cursor-pointer"
      >
        Store Rating App
      </h1>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <button
              onClick={() => navigate("/profile")}
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
            >
              Profile
            </button>

            {user.role === "OWNER" && (
              <button
                onClick={() => navigate("/owner/dashboard")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
              >
                Dashboard
              </button>
            )}

            {user.role === "ADMIN" && (
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
              >
                Dashboard
              </button>
            )}
          </>
        ) : (
          <span className="text-sm text-gray-300">Guest</span>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}