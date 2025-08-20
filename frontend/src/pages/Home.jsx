import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto text-center py-16 px-6">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Welcome to Store Rating App
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Discover stores, rate your experiences, and help others make informed
          choices.  
          Store owners can track feedback, and admins manage everything easily.
        </p>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => navigate("/stores")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow"
          >
            Browse Stores
          </button>

          <button
            onClick={() => navigate("/login")}
            className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-lg shadow"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow"
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-white py-12 shadow-inner">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6 text-center">
          <div className="p-6 rounded-lg bg-gray-100">
            <h3 className="font-semibold text-lg mb-2">⭐ Rate Stores</h3>
            <p className="text-gray-600 text-sm">
              Share your feedback by rating stores and leaving reviews.
            </p>
          </div>
          <div className="p-6 rounded-lg bg-gray-100">
            <h3 className="font-semibold text-lg mb-2">📊 Store Owners</h3>
            <p className="text-gray-600 text-sm">
              Track customer feedback and monitor average ratings.
            </p>
          </div>
          <div className="p-6 rounded-lg bg-gray-100">
            <h3 className="font-semibold text-lg mb-2">🔐 Admin Dashboard</h3>
            <p className="text-gray-600 text-sm">
              Manage users, stores, and keep the platform secure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}