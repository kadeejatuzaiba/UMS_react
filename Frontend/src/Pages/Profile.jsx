
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// ── Toast ──────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 bg-white border rounded-2xl shadow-xl px-5 py-3.5 ${
      type === "success" ? "border-emerald-100" : "border-red-100"
    }`}>
      <div className={`flex h-7 w-7 items-center justify-center rounded-full ${
        type === "success" ? "bg-emerald-100" : "bg-red-100"
      }`}>
        <svg className={`h-4 w-4 ${type === "success" ? "text-emerald-500" : "text-red-500"}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          {type === "success"
            ? <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            : <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />}
        </svg>
      </div>
      <p className="text-sm font-semibold text-slate-700">{message}</p>
      <button onClick={onClose} className="ml-1 text-slate-300 hover:text-slate-500 transition">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

// ── Reusable field row ─────────────────────────────────────
function FieldRow({ icon, label, value, isEditing, inputType = "text", onChange, placeholder }) {
  return (
    <div className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-1.5">
        {icon}
        {label}
      </div>
      {isEditing ? (
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition"
        />
      ) : (
        <p className="text-sm font-semibold text-slate-700">{value || <span className="text-slate-300 font-normal italic">Not set</span>}</p>
      )}
    </div>
  );
}

// ── Profile ────────────────────────────────────────────────
function Profile() {
  const [user, setUser]                 = useState(null);
  const [name, setName]                 = useState("");
  const [email, setEmail]               = useState("");
  const [personalInfo, setPersonalInfo] = useState("");
  const [image, setImage]               = useState(null);
  const [preview, setPreview]           = useState("");
  const [isEditing, setIsEditing]       = useState(false);
  const [loading, setLoading]           = useState(true);
  const [saving, setSaving]             = useState(false);
  const [toast, setToast]               = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const u = res.data;
        setUser(u);
        setName(u.name || "");
        setEmail(u.email || "");
        setPersonalInfo(u.personalInfo || "");
        if (u.profileImage) setPreview(`http://localhost:3000${u.profileImage}`);
      } catch (error) {
        console.log(error);
         if (error.response?.status === 404) {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  }
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image")) {
      setToast({ message: "Only image files are allowed.", type: "error" });
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleCancel = () => {
    setIsEditing(false);
    setImage(null);
    setName(user?.name || "");
    setEmail(user?.email || "");
    setPersonalInfo(user?.personalInfo || "");
    if (user?.profileImage) setPreview(`http://localhost:3000${user.profileImage}`);
    else setPreview("");
  };

  const handleSave = async () => {
    if (!name.trim()) {
      setToast({ message: "Name cannot be empty.", type: "error" });
      return;
    }
    if (!email.trim()) {
      setToast({ message: "Email cannot be empty.", type: "error" });
      return;
    }

    setSaving(true);
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:3000/api/user/profile",
        { name, email, personalInfo },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (image) {
        const formData = new FormData();
        formData.append("image", image);
        await axios.post("http://localhost:3000/api/user/upload", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      // Reflect saved values back into user object
      setUser((prev) => ({ ...prev, name, email, personalInfo }));
      setToast({ message: "Profile updated successfully!", type: "success" });
      setIsEditing(false);
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.log(error);
      setToast({ message: "Failed to update profile.", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  // ── Loading ──
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <p className="text-sm text-indigo-400 font-medium">Loading profile…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {/* ── Navbar ── */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-sm shadow-indigo-200">
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            <span className="font-bold text-slate-800 text-sm tracking-tight">UMS Portal</span>
          </div>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-sm text-indigo-500 hover:text-indigo-700 font-medium transition"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>
        </div>
      </nav>

      {/* ── Page body ── */}
      <div className="max-w-2xl mx-auto px-4 py-10">
        {user && (
          <div className="rounded-2xl bg-white border border-white shadow-xl overflow-hidden">

            {/* Top stripe */}
            <div className="h-1.5 w-full bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400" />

            {/* ── Avatar / header section ── */}
            <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-slate-50 px-8 pt-8 pb-6 border-b border-slate-100">
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5">

                {/* Avatar with hover-upload overlay */}
                <div className="relative group shrink-0">
                  {preview ? (
                    <img
                      src={preview}
                      alt="profile"
                      className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-lg"
                    />
                  ) : (
                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-4xl font-bold ring-4 ring-white shadow-lg">
                      {name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  {isEditing && (
                    <label className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-black/40 cursor-pointer opacity-0 group-hover:opacity-100 transition">
                      <svg className="h-6 w-6 text-white mb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-white text-xs font-semibold">Change</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                    </label>
                  )}
                </div>

                {/* Name / email / role (live preview while editing) */}
                <div className="text-center sm:text-left pb-1 min-w-0">
                  <h2 className="text-xl font-bold text-slate-800 truncate">{name || "—"}</h2>
                  <p className="text-sm text-slate-400 mt-0.5 truncate">{email || "—"}</p>
                  <span className="mt-2 inline-block rounded-full bg-indigo-50 border border-indigo-100 px-3 py-0.5 text-xs font-medium text-indigo-600 capitalize">
                    {user.role || "user"}
                  </span>
                </div>

                {/* Action buttons */}
                <div className="sm:ml-auto flex gap-2 pb-1 shrink-0">
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-100 hover:bg-indigo-700 transition"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 012.828 0l.172.172a2 2 0 010 2.828L12 16H9v-3z" />
                      </svg>
                      Edit Profile
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleCancel}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-100 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-60 transition"
                      >
                        {saving ? (
                          <>
                            <svg className="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Saving…
                          </>
                        ) : (
                          <>
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            Save Changes
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* ── Fields section ── */}
            <div className="px-8 py-6 space-y-4">

              {/* Edit mode hint */}
              {isEditing && (
                <div className="flex items-center gap-2 rounded-xl bg-indigo-50 border border-indigo-100 px-4 py-2.5">
                  <svg className="h-4 w-4 text-indigo-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z" />
                  </svg>
                  <p className="text-xs text-indigo-500 font-medium">
                    You can edit your name and personal info below. Hover the avatar to change your photo.
                  </p>
                </div>
              )}

              {/* Name */}
              <FieldRow
                label="Full Name"
                value={name}
                isEditing={isEditing}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                icon={
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                }
              />

<div className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-1.5">
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
    Email Address
  </div>
  <div className="flex items-center justify-between">
    <p className="text-sm font-semibold text-slate-700">{email}</p>
    <span className="text-xs text-slate-400 bg-slate-200 rounded-full px-2.5 py-0.5 font-medium">
      Read only
    </span>
  </div>
</div>

              {/* Personal Info */}
              <div className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-4">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-3">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Personal Info
                </div>
                {isEditing ? (
                  <textarea
                    value={personalInfo}
                    onChange={(e) => setPersonalInfo(e.target.value)}
                    rows={4}
                    placeholder="Write a short bio or personal note…"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition resize-none"
                  />
                ) : personalInfo ? (
                  <p className="text-sm text-slate-600 leading-relaxed">{personalInfo}</p>
                ) : (
                  <div className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                    </svg>
                    <p className="text-xs text-amber-500 font-medium">
                      No personal info added yet.{" "}
                      <button onClick={() => setIsEditing(true)} className="text-indigo-500 hover:underline">
                        Edit Profile
                      </button>{" "}
                      to add one.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-400 mt-5">
          © {new Date().getFullYear()} UMS · All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Profile;