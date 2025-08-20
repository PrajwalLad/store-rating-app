import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });

  const [showStoreModal, setShowStoreModal] = useState(false);
  const [newStore, setNewStore] = useState({
    name: "",
    address: "",
    ownerId: "",
  });

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3000/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDashboard(res.data);
    } catch (err) {
      console.error("Failed to fetch admin dashboard:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3000/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
  };

  const fetchStores = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3000/stores");
      setStores(res.data);
    } catch (err) {
      console.error("Failed to fetch stores:", err);
    }
  };

  const handleAddUser = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/admin/users", newUser, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("User added successfully!");
      setShowUserModal(false);
      setNewUser({ name: "", email: "", password: "", role: "user" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add user");
    }
  };

  const handleAddStore = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/admin/stores", newStore, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Store added successfully!");
      setShowStoreModal(false);

      // refresh store list
      fetchStores();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add store");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        {!dashboard ? (
          <p>Loading dashboard...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-100 p-6 rounded-xl shadow-md">
              <h2 className="text-lg font-semibold text-blue-800">
                Total Users
              </h2>
              <p className="text-3xl font-bold mt-2">{dashboard.usersCount}</p>
            </div>

            <div className="bg-green-100 p-6 rounded-xl shadow-md">
              <h2 className="text-lg font-semibold text-green-800">
                Total Stores
              </h2>
              <p className="text-3xl font-bold mt-2">{dashboard.storesCount}</p>
            </div>

            <div className="bg-yellow-100 p-6 rounded-xl shadow-md">
              <h2 className="text-lg font-semibold text-yellow-800">
                Total Ratings
              </h2>
              <p className="text-3xl font-bold mt-2">
                {dashboard.ratingsCount}
              </p>
            </div>
          </div>
        )}

        <div className="flex gap-4 my-4">
          <button
            onClick={() => setShowUserModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Add User
          </button>
          <button
            onClick={() => setShowStoreModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Store
          </button>
        </div>

        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4 mt-4">Manage Users</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-4 py-2 text-left">Name</th>
                  <th className="border px-4 py-2 text-left">Email</th>
                  <th className="border px-4 py-2 text-left">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50">
                      <td className="border px-4 py-2">{u.name}</td>
                      <td className="border px-4 py-2">{u.email}</td>
                      <td className="border px-4 py-2">{u.role}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center py-4 text-gray-500">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showUserModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-96">
              <h2 className="text-lg font-bold mb-4">Add User</h2>

              <input
                type="text"
                placeholder="Name"
                className="w-full border px-3 py-2 rounded mb-2"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser({ ...newUser, name: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border px-3 py-2 rounded mb-2"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({ ...newUser, email: e.target.value })
                }
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full border px-3 py-2 rounded mb-2"
                value={newUser.password}
                onChange={(e) =>
                  setNewUser({ ...newUser, password: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Address"
                className="w-full border px-3 py-2 rounded mb-2"
                value={newUser.address || ""}
                onChange={(e) =>
                  setNewUser({ ...newUser, address: e.target.value })
                }
              />

              <select
                className="w-full border px-3 py-2 rounded mb-4"
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({ ...newUser, role: e.target.value })
                }
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
                <option value="OWNER">Owner</option>
              </select>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowUserModal(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddUser}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

        <div>
          <h2 className="text-xl font-bold mb-4">Manage Stores</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-4 py-2 text-left">Store Name</th>
                  <th className="border px-4 py-2 text-left">Owner</th>
                  <th className="border px-4 py-2 text-left">Address</th>
                  <th className="border px-4 py-2 text-left">Average Rating</th>
                </tr>
              </thead>
              <tbody>
                {stores.length > 0 ? (
                  stores.map((s) => (
                    <tr key={s.id} className="hover:bg-gray-50">
                      <td className="border px-4 py-2">{s.name}</td>
                      <td className="border px-4 py-2">
                        {s.owner?.name || "N/A"}
                      </td>
                      <td className="border px-4 py-2">{s.address}</td>
                      <td className="border px-4 py-2">
                        {s.averageRating
                          ? s.averageRating.toFixed(1)
                          : "No ratings"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-gray-500">
                      No stores found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showStoreModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
              <h2 className="text-xl font-bold mb-4">Add Store</h2>

              <input
                type="text"
                placeholder="Store Name"
                className="w-full border px-3 py-2 rounded mb-2"
                value={newStore.name}
                onChange={(e) =>
                  setNewStore({ ...newStore, name: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Address"
                className="w-full border px-3 py-2 rounded mb-2"
                value={newStore.address}
                onChange={(e) =>
                  setNewStore({ ...newStore, address: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Owner ID (optional)"
                className="w-full border px-3 py-2 rounded mb-2"
                value={newStore.ownerId}
                onChange={(e) =>
                  setNewStore({ ...newStore, ownerId: e.target.value })
                }
              />

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowStoreModal(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddStore}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}