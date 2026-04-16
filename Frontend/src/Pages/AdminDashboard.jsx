
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

import {
  fetchUsers,
  deleteUserByAdmin
} from "../features/users/usersThunk";

// ── Delete Confirmation Modal ──────────────────────────────
function DeleteModal({ user, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Modal card */}
      <div className="relative z-10 w-full max-w-sm mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden animate-[fadeInUp_0.2s_ease-out]">

        {/* Red top bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-red-400 via-rose-500 to-pink-400" />

        {/* Body */}
        <div className="px-6 pt-6 pb-4 text-center">
          {/* Icon */}
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 border-4 border-red-100">
            <svg className="h-7 w-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-1.586a1 1 0 01-.707-.293l-.414-.414A1 1 0 0012.586 5h-1.172a1 1 0 00-.707.293l-.414.414A1 1 0 019.586 6H8a1 1 0 00-1 1m8 0H8" />
            </svg>
          </div>

          <h2 className="text-lg font-bold text-slate-800 mb-1">Delete User?</h2>
          <p className="text-sm text-slate-500 mb-4">
            You're about to permanently delete
          </p>

          {/* User preview */}
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mb-5 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-500 font-bold text-sm shrink-0">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-700 truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>

          <p className="text-xs text-slate-400 mb-5">
            This action <span className="text-red-400 font-semibold">cannot be undone.</span>
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 px-6 pb-6">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-100 hover:from-red-600 hover:to-rose-600 transition"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Admin Dashboard ────────────────────────────────────────
function AdminDashboard() {
 
  
  const { token, user } = useSelector((state) => state.auth);
  const users = useSelector((state) => state.users.list);
  const loading = useSelector((state) => state.users.loading);

  const [search, setSearch] = useState("");
  const [userToDelete, setUserToDelete] = useState(null); // holds user object

  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleDeleteClick = (user) => setUserToDelete(user);
  const handleCancel = () => setUserToDelete(null);
  const handleConfirm = () => {
    dispatch(deleteUserByAdmin(userToDelete._id));
    setUserToDelete(null);
  };

  const filteredUsers = users
    .filter((user) => user.role !== "admin")
    .filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleLogout = () => {
 dispatch(logout());
  navigate("/login", { replace: true });
};

  const avatarColors = [
    "bg-violet-100 text-violet-600",
    "bg-sky-100 text-sky-600",
    "bg-emerald-100 text-emerald-600",
    "bg-amber-100 text-amber-600",
    "bg-pink-100 text-pink-600",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-6 py-10">

      {/* ── Delete Modal ── */}
      {userToDelete && (
        <DeleteModal
          user={userToDelete}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}

      {/* ── Header ── */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-200">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
              Admin Dashboard
            </h1>
          </div>
          <p className="text-sm text-slate-500 pl-1">
            Manage registered users — edit details or remove accounts.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-white border border-indigo-100 shadow-sm px-5 py-3">
           <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-500 hover:bg-red-100 transition"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-semibold text-indigo-700">{filteredUsers.length}</span>
          <span className="text-sm text-slate-400">Active Users</span>
        </div>
      </div>

      {/* ── Search ── */}
      <div className="mb-6 flex items-center gap-3">
        <div className="relative w-72">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-indigo-300"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-indigo-100 bg-white pl-9 pr-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition"
          />
        </div>
      </div>

      {/* ── Loading ── */}
      {loading && (
        <div className="flex items-center gap-2 text-sm text-indigo-500 py-4">
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          Loading users…
        </div>
      )}

      {/* ── Empty State ── */}
      {!loading && filteredUsers.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 border border-indigo-100">
            <svg className="h-7 w-7 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.768-.231-1.48-.634-2.07M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.768.231-1.48.634-2.07m9.732 0A9.956 9.956 0 0112 15c-1.636 0-3.174.394-4.534 1.073" />
            </svg>
          </div>
          <p className="text-slate-600 font-semibold">No users found</p>
          <p className="text-sm text-slate-400 mt-1">Try a different search term.</p>
        </div>
      )}

      {/* ── User Grid ── */}
      {!loading && filteredUsers.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredUsers.map((user, index) => (
            <div
              key={user._id}
              className="group flex flex-col rounded-2xl border border-white bg-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
            >
              <div className={`h-1.5 w-full ${["bg-indigo-400","bg-sky-400","bg-emerald-400","bg-amber-400","bg-pink-400"][index % 5]}`} />

              <div className="flex items-center gap-3 px-4 pt-4 pb-3">
                {user.profileImage ? (
                  <img
                    src={`http://localhost:3000${user.profileImage}`}
                    alt={user.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-indigo-100"
                  />
                ) : (
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full text-base font-bold ring-2 ring-white shadow-sm ${avatarColors[index % avatarColors.length]}`}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-800 text-sm">{user.name}</p>
                  <p className="truncate text-xs text-slate-400">{user.email}</p>
                </div>
              </div>

              <div className="px-4 pb-3">
                <span className="inline-block rounded-full bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-600 capitalize">
                  {user.role || "user"}
                </span>
              </div>

              <div className="border-t border-slate-100" />

              <div className="flex gap-2 px-4 py-3">
                <button
                  onClick={() => navigate(`/admin/edit/${user._id}`)}
                  className="flex-1 rounded-xl bg-indigo-50 border border-indigo-100 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 hover:border-indigo-200 transition"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDeleteClick(user)}
                  className="flex-1 rounded-xl bg-red-50 border border-red-100 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-100 hover:border-red-200 transition"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;