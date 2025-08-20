import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";

function StoreDetail() {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [hasRated, setHasRated] = useState(false);

  useEffect(() => {
    fetchStore();
    fetchUserRating();
  }, []);

  const fetchStore = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/stores/${id}`);
      setStore(response.data);
    } catch (err) {
      console.error("Error fetching store:", err);
    }
  };

  const fetchUserRating = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`http://localhost:3000/ratings/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data) {
        setRating(response.data.rating);
        setMessage(response.data.ratingMessage);
        setHasRated(true);
      }
    } catch (err) {
      console.log("No previous rating found", err);
    }
  };

  const submitRating = async () => {
    try {
      const token = localStorage.getItem("token");

      if (hasRated) {
        await axios.patch(
          `http://localhost:3000/ratings/${id}`,
          { rating, ratingMessage: message },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Rating updated!");
      } else {
        await axios.post(
          `http://localhost:3000/ratings/${id}`,
          { rating, ratingMessage: message },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setHasRated(true);
        toast.success("Rating submitted!");
      }
      fetchStore();
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit rating");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6">
        {store ? (
          <div className="border p-6 rounded-lg shadow-md max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-1">{store.name}</h1>
            <p className="text-gray-600 mb-4">{store.address}</p>

            <div className="mb-6">
              <p className="text-yellow-600 font-semibold">
                ⭐ {store.averageRating ? store.averageRating.toFixed(1) : "No ratings yet"}
              </p>
              <p className="text-gray-500 text-sm">
                {store.totalRatings} rating{store.totalRatings !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="border-t pt-4">
              <h2 className="text-lg font-semibold mb-2">
                {hasRated ? "Update your rating" : "Rate this store"}
              </h2>
              <input
                type="number"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                min="1"
                max="5"
                className="border px-3 py-2 rounded-lg mb-2 w-full"
                placeholder="Rating (1-5)"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border px-3 py-2 rounded-lg mb-2 w-full"
                placeholder="Write a review..."
              />
              <button
                onClick={submitRating}
                className="bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                {hasRated ? "Update Rating" : "Submit Rating"}
              </button>
            </div>
          </div>
        ) : (
          <p>Loading store details...</p>
        )}
      </div>
    </>
  );
}

export default StoreDetail;