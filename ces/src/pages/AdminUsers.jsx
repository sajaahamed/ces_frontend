// src/pages/AdminUsers.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../services/apiClient";
import logo from "../assets/logo1.png";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "STUDENT",
    verified: false,
    active: false,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const [theme, setTheme] = useState("light");
  const [userName, setUserName] = useState("User");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function toggleSidebar() {
    setSidebarOpen((s) => !s);
  }

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefers = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved || (prefers ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user?.name) setUserName(user.name);
    } catch (e) {
      // ignore
    }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const resp = await apiClient.get("/admin/users");
      setUsers(resp.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleStatus(user) {
    const newStatus = !user.active;
    const action = newStatus ? "activate" : "deactivate";
    if (!window.confirm(`Are you sure you want to ${action} this user?`)) return;

    try {
      const resp = await apiClient.put(`/admin/users/${user.id}/status`, {
        active: newStatus,
      });
      // The backend returns { message, active }
      setUsers(
        users.map((u) => (u.id === user.id ? { ...u, active: resp.data.active } : u))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  }

  async function handleDelete(userId) {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await apiClient.delete(`/admin/users/${userId}`);
      setUsers(users.filter((u) => u.id !== userId));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete user");
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();
    try {
      const resp = await apiClient.put(`/admin/users/${editingUser.id}`, {
        firstName: editingUser.firstName,
        lastName: editingUser.lastName,
        email: editingUser.email,
        role: editingUser.role,
        verified: editingUser.verified,
        active: editingUser.active,
      });
      setUsers(users.map((u) => (u.id === editingUser.id ? resp.data : u)));
      setEditingUser(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update user");
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    try {
      const resp = await apiClient.post("/admin/users", newUser);
      setUsers([...users, resp.data]);
      setShowAddModal(false);
      setNewUser({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        role: "STUDENT",
        verified: false,
        active: false,
      });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create user");
    }
  }

  function handleLogout() {
    if (!window.confirm("Are you sure you want to logout?")) return;
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    navigate('/login');
  }

  const filteredUsers = users.filter(
    (u) =>
      u.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen w-screen bg-gray-100">
      {/* Sidebar */}
      <aside className={`w-64 bg-gradient-to-b from-[#8B0000] via-[#A0001C] to-[#6B0000] text-white flex flex-col shadow-xl fixed md:relative inset-y-0 left-0 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-200 z-40`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="p-4 border-b border-white/20 relative z-10 flex items-center gap-0">
          <img src={logo} alt="Peradheniya Logo" className="w-10 h-10 object-contain" />
          <div>
            <div className="text-sm font-semibold">Peradheniya University</div>
            <div className="text-xs text-yellow-100/90">Course Enrollment System</div>
          </div>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => navigate("/dashboard")}
                className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all"
              >
                🏠 Dashboard
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("/admin/users")}
                className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent transition-all"
              >
                👥 Manage Users
              </button>
            </li>
            <li>
              <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all">
                📚 Manage Courses
              </button>
            </li>
            <li>
              <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all">
                ⚙️ Settings
              </button>
            </li>
            <li>
              <button onClick={handleLogout} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-yellow-300 hover:bg-yellow-400 transition-all duration-200 text-[#8B0000] font-semibold">
                🚪 Logout
              </button>
            </li>
          </ul>
        </nav>
        <div className="p-4 border-t border-white/20 text-sm text-yellow-100/80">
          © 2026 University of Peradeniya. All rights reserved.
        </div>
      </aside>

      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-30 md:hidden"></div>}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header (shared with Dashboard) */}
        <header className="flex justify-start items-center bg-white dark:bg-gray-700 shadow pr-6 py-4 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className="md:hidden">
              <button onClick={toggleSidebar} className="p-2 rounded-md bg-gray-100 hover:bg-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#8B0000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
            <span className="text-gray-600 dark:text-gray-200">Welcome, {userName}</span>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-md bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </button>
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=8B0000&color=fff&size=40`}
              alt="User Avatar"
              className="w-10 h-10 rounded-full border-2 border-[#8B0000]"
            />
            <button
              onClick={() => navigate("/dashboard")}
              className="ml-3 px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
            >
              ← Back
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Search and Add Button */}
          <div className="mb-6 flex justify-between items-center">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
            />
            <button
              onClick={() => setShowAddModal(true)}
              className="ml-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 font-semibold"
            >
              ➕ Add User
            </button>
          </div>

          {loading ? (
            <div className="text-center text-gray-500 py-10">Loading users...</div>
          ) : error ? (
            <div className="text-center text-red-500 py-10">{error}</div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-[#8B0000] to-[#A0001C] text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">ID</th>
                    <th className="px-6 py-4 text-left">Name</th>
                    <th className="px-6 py-4 text-left">Email</th>
                    <th className="px-6 py-4 text-left">Role</th>
                    <th className="px-6 py-4 text-left">Verified</th>
                    <th className="px-6 py-4 text-left">Status</th>
                    <th className="px-6 py-4 text-left">Created</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-10 text-center text-gray-500">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user, idx) => (
                      <tr
                        key={user.id}
                        className={`border-b ${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-yellow-50 transition-colors`}
                      >
                        <td className="px-6 py-4 text-gray-600">{user.id}</td>
                        <td className="px-6 py-4 font-medium text-gray-800">
                          {user.firstName} {user.lastName}
                        </td>
                        <td className="px-6 py-4 text-gray-600">{user.email}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              user.role === "ADMIN"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              user.verified
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {user.verified ? "Yes" : "No"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleToggleStatus(user)}
                            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                              user.active
                                ? "bg-green-500 text-white hover:bg-green-600 shadow-sm"
                                : "bg-gray-400 text-white hover:bg-gray-500 shadow-sm"
                            }`}
                          >
                            {user.active ? "ACTIVE" : "INACTIVE"}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-sm">
                          {user.createdAt
                            ? new Date(user.createdAt).toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => setEditingUser({ ...user })}
                            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors mr-2"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-fade-in">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Edit User</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  value={editingUser.firstName}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, firstName: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={editingUser.lastName}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, lastName: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, email: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={editingUser.role}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, role: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                >
                  <option value="STUDENT">STUDENT</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="verified"
                  checked={editingUser.verified}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, verified: e.target.checked })
                  }
                  className="w-4 h-4 text-[#8B0000] focus:ring-[#8B0000]"
                />
                <label htmlFor="verified" className="text-sm text-gray-700">
                  Verified
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="active"
                  checked={editingUser.active}
                  onChange={(e) => {
                    const nextVal = e.target.checked;
                    const action = nextVal ? "activate" : "deactivate";
                    if (window.confirm(`Are you sure you want to ${action} this user?`)) {
                      setEditingUser({ ...editingUser, active: nextVal });
                    }
                  }}
                  className="w-4 h-4 text-[#8B0000] focus:ring-[#8B0000]"
                />
                <label htmlFor="active" className="text-sm text-gray-700 font-semibold">
                  Active (Allowed to login)
                </label>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#8B0000] text-white rounded-lg hover:bg-[#6B0000] transition-colors"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-fade-in">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Add New User</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  value={newUser.firstName}
                  onChange={(e) =>
                    setNewUser({ ...newUser, firstName: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={newUser.lastName}
                  onChange={(e) =>
                    setNewUser({ ...newUser, lastName: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                  required
                  minLength={6}
                  placeholder="Min 6 characters"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B0000]"
                >
                  <option value="STUDENT">STUDENT</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="newVerified"
                  checked={newUser.verified}
                  onChange={(e) =>
                    setNewUser({ ...newUser, verified: e.target.checked })
                  }
                  className="w-4 h-4 text-[#8B0000] focus:ring-[#8B0000]"
                />
                <label htmlFor="newVerified" className="text-sm text-gray-700">
                  Verified
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="newActive"
                  checked={newUser.active}
                  onChange={(e) => {
                    const nextVal = e.target.checked;
                    const action = nextVal ? "activate" : "deactivate";
                    if (window.confirm(`Are you sure you want to ${action} this user?`)) {
                      setNewUser({ ...newUser, active: nextVal });
                    }
                  }}
                  className="w-4 h-4 text-[#8B0000] focus:ring-[#8B0000]"
                />
                <label htmlFor="newActive" className="text-sm text-gray-700 font-semibold">
                  Active (Allowed to login)
                </label>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Create User
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}

export default AdminUsers;
