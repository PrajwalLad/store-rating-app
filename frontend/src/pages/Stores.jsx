import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [searchBy, setSearchBy] = useState("name"); // 'name' | 'address'
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async (params = {}) => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/stores", { params });
      setStores(res.data || []);
    } catch (err) {
      console.error("Error fetching stores:", err);
      setStores([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const q = search.trim();
    if (!q) return fetchStores();
    const params = { [searchBy]: q };
    fetchStores(params);
  };

  const onChangeSearch = (v) => {
    setSearch(v);
    if (v.trim() === "") fetchStores();
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-2xl font-bold mb-4">Stores</h1>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <select
            value={searchBy}
            onChange={(e) => setSearchBy(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="name">By Name</option>
            <option value="address">By Address</option>
          </select>

          <input
            type="text"
            placeholder={`Search ${searchBy}...`}
            value={search}
            onChange={(e) => onChangeSearch(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Search
          </button>
        </form>

        {loading ? (
          <p>Loading…</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stores.length > 0 ? (
              stores.map((store) => (
                <Link
                  to={`/stores/${store.id}`}
                  key={store.id}
                  className="border p-4 rounded-lg shadow hover:shadow-lg transition"
                >
                  <h2 className="text-xl font-semibold">{store.name}</h2>
                  <p className="text-gray-600">{store.address}</p>
                </Link>
              ))
            ) : (
              <p>No stores found</p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Stores;
