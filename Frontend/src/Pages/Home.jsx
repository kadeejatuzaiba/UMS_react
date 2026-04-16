import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { useSelector, useDispatch } from "react-redux";

function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const storedUser = useSelector((state) => state.auth.user);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/api/user/profile",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUser(res.data);
    } catch (error) {
      if (error.response?.status === 404) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
      }

      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (storedUser?.role === "admin") {
      navigate("/admin/dashboard");
      return;
    }

    fetchProfile();
  }, [storedUser]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const isIncomplete = !user?.personalInfo || user.personalInfo === "";

  // ── Loading ──────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg
            className="animate-spin h-8 w-8 text-indigo-400"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          <p className="text-sm text-indigo-400 font-medium">
            Loading your profile…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      
      {/* ── Navbar ────────────────────────────────────────── */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-3.5 flex items-center justify-between">

          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-sm shadow-indigo-200">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </span>
            <span className="font-bold text-slate-800 text-sm tracking-tight">
              UMS Portal
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/profile")}
              className="flex items-center gap-1.5 rounded-xl border border-indigo-100 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition"
            >
              Profile
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-500 hover:bg-red-100 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ── Body ──────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Incomplete profile banner */}
        {user && isIncomplete && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100">
              ⚠️
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-700">
                Profile Incomplete
              </p>
              <p className="text-xs text-amber-600 mt-0.5">
                Your personal info is missing. Head to your profile page to
                complete your account.
              </p>
            </div>

            <button
              onClick={() => navigate("/profile")}
              className="shrink-0 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-500 transition"
            >
              Complete Now
            </button>
          </div>
        )}

        {/* Greeting */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Hey, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Here's a summary of your account.
          </p>
        </div>

        {user && (
          <div className="grid gap-5 sm:grid-cols-3">

            {/* Profile card */}
            <div className="sm:col-span-1 rounded-2xl bg-white border border-white shadow-md overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400" />

              <div className="flex flex-col items-center px-6 py-7 text-center">
                {user.profileImage ? (
                  <img
                    src={`http://localhost:3000${user.profileImage}`}
                    alt="profile"
                    className="h-24 w-24 rounded-full object-cover ring-4 ring-indigo-50 shadow-md mb-4"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-3xl font-bold ring-4 ring-indigo-50 shadow-md mb-4">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}

                <h2 className="font-bold text-slate-800 text-base">
                  {user.name}
                </h2>

                <p className="text-xs text-slate-400 mt-0.5 truncate w-full">
                  {user.email}
                </p>

                <span className="mt-3 inline-block rounded-full bg-indigo-50 border border-indigo-100 px-3 py-0.5 text-xs font-medium text-indigo-600 capitalize">
                  {user.role || "user"}
                </span>

                <button
                  onClick={() => navigate("/profile")}
                  className="mt-5 w-full rounded-xl bg-indigo-50 border border-indigo-100 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition"
                >
                  ✏️ Edit Profile
                </button>
              </div>
            </div>

            {/* Info card */}
            <div className="sm:col-span-2 rounded-2xl bg-white border border-white shadow-md overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-violet-400 via-pink-400 to-amber-400" />

              <div className="px-6 py-6">
                <h3 className="text-sm font-bold text-slate-700 mb-4">
                  Account Details
                </h3>

                <div className="space-y-3">

                  <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
                    <span className="text-xs text-slate-400 font-medium">
                      Name
                    </span>
                    <span className="text-sm font-semibold text-slate-700">
                      {user.name}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
                    <span className="text-xs text-slate-400 font-medium">
                      Email
                    </span>
                    <span className="text-sm font-semibold text-slate-700">
                      {user.email}
                    </span>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
                    <p className="text-xs text-slate-400 font-medium mb-2">
                      Personal Info
                    </p>

                    {isIncomplete ? (
                      <p className="text-xs text-amber-500 font-medium italic">
                        Not provided yet.
                      </p>
                    ) : (
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {user.personalInfo}
                      </p>
                    )}
                  </div>

                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Home;