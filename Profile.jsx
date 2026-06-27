import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Profile() {
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: localStorage.getItem("userName") || "",
    email: localStorage.getItem("userEmail") || "",
    phone: localStorage.getItem("userPhone") || "",
    address: localStorage.getItem("userAddress") || "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const response = await axios.put(
        `http://localhost:5000/api/users/${userId}`,
        user
      );

      localStorage.setItem("userName", response.data.name);
      localStorage.setItem("userEmail", response.data.email);
      localStorage.setItem("userPhone", response.data.phone);
      localStorage.setItem("userAddress", response.data.address);

      alert("Profile Updated Successfully");
      setEditing(false);
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  // const deleteProfile = async () => {
  //   const confirmDelete = window.confirm(
  //     "Are you sure you want to delete your account? This action cannot be undone."
  //   );

  //   if (!confirmDelete) return;

  //   try {
  //     const userId = localStorage.getItem("userId");
  //     if (!userId) {
  //       alert("No user logged in");
  //       return;
  //     }

  //     await axios.delete(`http://localhost:5000/api/users/${userId}`);

  //     // Clear local data and navigate away
  //     localStorage.removeItem("userId");
  //     localStorage.removeItem("userName");
  //     localStorage.removeItem("userEmail");
  //     localStorage.removeItem("userPhone");
  //     localStorage.removeItem("userAddress");
  //     localStorage.removeItem("rememberMe");

  //     alert("Account deleted successfully");
  //     navigate("/");
  //   } catch (error) {
  //     console.error(error);
  //     alert("Failed to delete account");
  //   }
  // };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-white text-slate-900 px-6 py-12 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-emerald-700 text-white flex items-center justify-center text-2xl font-bold">
              {user.name ? user.name.split(" ").map(n=>n[0]).slice(0,2).join("") : "U"}
            </div>
            <div>
              <h1 className="text-3xl font-extrabold">{user.name || "My Profile"}</h1>
              <p className="text-slate-600">Manage your account details and preferences.</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-white p-3 text-center shadow"> <p className="text-sm text-slate-500">Pickups</p> <p className="text-lg font-bold text-emerald-700">12</p></div>
            <div className="rounded-lg bg-white p-3 text-center shadow"> <p className="text-sm text-slate-500">Pending</p> <p className="text-lg font-bold text-slate-900">2</p></div>
            <div className="rounded-lg bg-white p-3 text-center shadow"> <p className="text-sm text-slate-500">Rating</p> <p className="text-lg font-bold text-emerald-700">4.8</p></div>
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-8 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200">
          <div className="grid gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Full name</label>
              <input
                type="text"
                name="name"
                value={user.name}
                disabled={!editing}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${!editing ? "bg-slate-50" : "bg-white"}`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email address</label>
              <input
                type="email"
                name="email"
                value={user.email}
                disabled={!editing}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${!editing ? "bg-slate-50" : "bg-white"}`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
              <input
                type="text"
                name="phone"
                value={user.phone}
                disabled={!editing}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${!editing ? "bg-slate-50" : "bg-white"}`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
              <textarea
                name="address"
                value={user.address}
                disabled={!editing}
                onChange={handleChange}
                rows={3}
                className={`w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${!editing ? "bg-slate-50" : "bg-white"}`}
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-700 transition"
                >
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={updateProfile}
                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-700 transition"
                  >
                    Save Changes
                  </button>

                  <button
                    onClick={() => setEditing(false)}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                  >
                    Cancel
                  </button>
                </>
              )}

              {/* <button
                onClick={deleteProfile}
                className="ml-auto inline-flex items-center justify-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-rose-700 transition"
              >
                Delete Account
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;