
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchUserById,
  updateUserByAdmin
} from "../features/users/usersThunk";

// ── Success Toast ──────────────────────────────────────────
function SuccessToast({ onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-white border border-emerald-100 rounded-2xl shadow-xl px-5 py-3.5 animate-[fadeInUp_0.3s_ease-out]">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
        <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-700">User updated!</p>
        <p className="text-xs text-slate-400">Changes saved successfully.</p>
      </div>
      <button onClick={onClose} className="ml-2 text-slate-300 hover:text-slate-500 transition">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

// ── AdminEditUser ──────────────────────────────────────────
function AdminEditUser() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.users.selectedUser);
  const loading = useSelector((state) => state.users.loading);

  const [name, setName] = useState("");
  const [personalInfo, setPersonalInfo] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchUserById(userId));
  }, [dispatch, userId]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setPersonalInfo(user.personalInfo || "");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await dispatch(
        updateUserByAdmin({ id: userId, data: { name, personalInfo } })
      ).unwrap();
      setShowToast(true);
      setTimeout(() => navigate("/admin/dashboard"), 1800);
    } catch (error) {
      console.log(error);
    } finally {
      setSubmitting(false);
    }
  };

  // ── Loading state ──
  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <p className="text-sm text-indigo-400 font-medium">Loading user…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-4 py-10 flex items-start justify-center">

      {showToast && <SuccessToast onClose={() => setShowToast(false)} />}

      <div className="w-full max-w-lg">

        {/* ── Back button ── */}
        <button
          onClick={() => navigate(-1)}
          className="mb-5 flex items-center gap-1.5 text-sm text-indigo-500 hover:text-indigo-700 font-medium transition"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </button>

        {/* ── Card ── */}
        <div className="rounded-2xl bg-white border border-white shadow-xl overflow-hidden">

          {/* Coloured top stripe */}
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400" />

          {/* ── Card Header ── */}
          <div className="bg-gradient-to-br from-indigo-50 to-slate-50 px-7 pt-7 pb-6 flex items-center gap-5 border-b border-slate-100">
            {user.profileImage ? (
              <img
                src={`http://localhost:3000${user.profileImage}`}
                alt="profile"
                className="h-20 w-20 rounded-full object-cover ring-4 ring-white shadow-md"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-2xl font-bold ring-4 ring-white shadow-md">
                {user.name?.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 shadow-sm shadow-indigo-200">
                  <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                <h1 className="text-lg font-bold text-slate-800">Edit User</h1>
              </div>
              <p className="text-sm text-slate-500 truncate max-w-xs">{user.email}</p>
              <span className="mt-1.5 inline-block rounded-full bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-600 capitalize">
                {user.role || "user"}
              </span>
            </div>
          </div>

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} className="px-7 py-6 space-y-5">

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 transition"
              />
            </div>

            {/* Personal Info */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                Personal Info
              </label>
              <textarea
                value={personalInfo}
                onChange={(e) => setPersonalInfo(e.target.value)}
                rows={4}
                placeholder="Add a short bio or notes…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 transition resize-none"
              />
            </div>

            {/* Divider */}
            <div className="border-t border-slate-100 pt-1" />

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-100 hover:from-indigo-600 hover:to-sky-600 disabled:opacity-60 transition"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Saving…
                  </>
                ) : (
                  <>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-slate-400 mt-4">
          Changes will be reflected immediately across the platform.
        </p>
      </div>
    </div>
  );
}

export default AdminEditUser;