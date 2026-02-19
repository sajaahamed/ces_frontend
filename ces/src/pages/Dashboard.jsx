// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../services/apiClient";
import logo from "../assets/logo3.png";

function Dashboard() {
  const [theme, setTheme] = useState("light");
  const [userName, setUserName] = useState("User");
  const [userRole, setUserRole] = useState("STUDENT");
  const navigate = useNavigate();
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

    // Get user name and role from localStorage
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user?.name) {
        setUserName(user.name);
      }
      if (user?.role) {
        setUserRole(user.role.toUpperCase());
      }
    } catch (e) {
      // fallback to defaults
    }
  }, []);

  // Dashboard data fetched from role-specific endpoint
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDashboard() {
      setLoading(true);
      setError(null);
      console.log('🔄 Attempting to connect to backend...');
      try {
        // determine role from stored user or JWT
        let user = null;
        try {
          user = JSON.parse(localStorage.getItem('user'));
        } catch (e) {
          user = null;
        }

        let role = user?.role;
        if (!role) {
          const token = localStorage.getItem('authToken');
          if (token) {
            try {
              const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
              role = payload.role || (payload.roles && payload.roles[0]) || 'STUDENT';
            } catch (err) {
              role = 'STUDENT';
            }
          } else {
            role = 'STUDENT';
          }
        }

        // Normalize role to uppercase for comparison
        const normalizedRole = (role || '').toUpperCase();
        // header title moved to sidebar; no headerTitle updates needed
        const endpoint = normalizedRole === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard';
        console.log(`📡 Fetching: ${endpoint} (role: ${normalizedRole})`);
        const resp = await apiClient.get(endpoint);
        setData(resp.data);
        console.log('✅ Backend connected successfully!', resp.data);
      } catch (err) {
        const errorMsg = err.response?.data?.message || err.message || 'Failed to load dashboard';
        setError(errorMsg);
        console.error('❌ Backend connection failed:', errorMsg);
        if (err.response) {
          console.error('   Status:', err.response.status);
          console.error('   Data:', err.response.data);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  function handleLogout() {
    if (!window.confirm("Are you sure you want to logout?")) return;
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    navigate('/login');
  }

  return (
    <div className="flex h-screen w-screen transition-colors duration-500 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Sidebar - Shining Maroon */}
      <aside className={`w-64 bg-gradient-to-b from-[#8B0000] via-[#A0001C] to-[#6B0000] text-white flex flex-col border-r border-maroon-700 shadow-xl overflow-hidden fixed md:relative inset-y-0 left-0 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-200 z-40`}>
        {/* Shine effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-300/50 to-transparent"></div>
        
        <div className="p-4 border-b border-white/20 relative z-10 flex items-center gap-0">
          <img src={logo} alt="Peradheniya Logo" className="w-12 h-12 object-contain" />
          <div>
            <div className="text-sm font-semibold">Peradheniya University</div>
            <div className="text-xs text-yellow-100/90">Course Enrollment System</div>
          </div>
        </div>
        <nav className="flex-1 p-4 relative z-10">
          <ul className="space-y-2">
            <li>
              <button onClick={() => navigate('/dashboard')} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all duration-200">
                🏠 Dashboard
              </button>
            </li>
            {userRole === 'ADMIN' && (
              <>
                <li>
                  <button onClick={() => navigate('/admin/users')} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all duration-200">
                    👥 Manage Users
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/')} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all duration-200">
                    📚 Manage Courses
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/')} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all duration-200">
                    📊 Analytics
                  </button>
                </li>
              </>
            )}
            {userRole === 'STUDENT' && (
              <>
                <li>
                  <button onClick={() => navigate('/')} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all duration-200">
                    📚 My Courses
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/')} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all duration-200">
                    📝 Enroll
                  </button>
                </li>
              </>
            )}
            <li>
              <button onClick={() => navigate('/')} className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg bg-transparent hover:bg-[#8B0000]/40 transition-all duration-200">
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
        <div className="p-4 border-t border-white/20 text-sm text-yellow-100/80 relative z-10">
          © 2026 University of Peradeniya. All rights reserved.
        </div>
      </aside>

      {/* mobile backdrop when sidebar open */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-30 md:hidden"></div>}

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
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
              onClick={() => navigate('/dashboard')}
              className="ml-3 px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
            >
              ← Back
            </button>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="p-6 pb-0">
          {loading ? (
            <div className="text-center text-gray-500 py-8">Loading dashboard...</div>
          ) : error ? (
            <div className="text-center text-red-500 py-8">{error}</div>
          ) : (
            <div className="bg-gradient-to-r from-[#8B0000] via-[#A0001C] to-[#6B0000] rounded-xl shadow-lg p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <h2 className="text-3xl font-bold mb-2 relative z-10">
                {typeof data === 'string' ? data : (data?.message || `Welcome, ${userName}!`)}
              </h2>
              <p className="text-yellow-100/90 relative z-10">You are successfully logged in.</p>
            </div>
          )}
        </section>

        {/* Cards */}
        <section className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-l-4 border-[#8B0000]">
            <h3 className="text-lg font-semibold text-[#8B0000]">Users</h3>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-2">{data?.userCount ?? '—'}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Registered users</p>
          </div>
          {userRole === 'ADMIN' && (
            <div 
              onClick={() => navigate('/admin/users')}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-l-4 border-yellow-500 cursor-pointer"
            >
              <h3 className="text-lg font-semibold text-yellow-600">Pending</h3>
              <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-2">{data?.pendingUsers ?? '0'}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Awaiting activation</p>
            </div>
          )}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-l-4 border-[#A0001C]">
            <h3 className="text-lg font-semibold text-[#A0001C]">Courses</h3>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-2">{data?.courses ?? '—'}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Available courses</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-l-4 border-[#6B0000]">
            <h3 className="text-lg font-semibold text-[#6B0000]">Enrollments</h3>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-2">{data?.enrollments ?? '—'}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Total enrollments</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;