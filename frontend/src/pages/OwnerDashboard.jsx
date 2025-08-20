import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function OwnerDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:3000/owner/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDashboard(response.data);
    } catch (err) {
      console.error("Failed to load dashboard", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Owner Dashboard</h1>

        {dashboard ? (
          <>
            <div className="border p-4 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold">{dashboard.storeName}</h2>
              <p className="text-gray-600">
                ⭐ {dashboard.averageRating?.toFixed(1) || "No ratings yet"} (
                {dashboard.totalRatings} rating
                {dashboard.totalRatings !== 1 ? "s" : ""})
              </p>
            </div>

            <h3 className="text-lg font-semibold mb-2">User Reviews</h3>
            <div className="space-y-3">
              {dashboard.ratedUsers && dashboard.ratedUsers.length > 0 ? (
                dashboard.ratedUsers.map((r, idx) => (
                  <div
                    key={idx}
                    className="border p-3 rounded-lg shadow-sm bg-gray-50"
                  >
                    <p className="font-bold">{r.name}</p>
                    <p className="text-yellow-600">⭐ {r.rating}</p>
                    <p className="text-gray-700">{r.ratingMessage}</p>
                  </div>
                ))
              ) : (
                <p>No reviews yet.</p>
              )}
            </div>
          </>
        ) : (
          <p>No data found</p>
        )}
      </div>
    </>
  );
}

export default OwnerDashboard;