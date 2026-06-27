import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const [pickups, setPickups] = useState([]);
  const [email, setUserEmail] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("date");

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      setUserEmail(storedEmail);
    }
    fetchPickups();
  }, []);

  const fetchPickups = async () => {
    try {
      const email = localStorage.getItem("userEmail");
      if (!email) {
        setPickups([]);
        return;
      }

      const res = await axios.get("http://localhost:5000/api/pickups", {
        params: { email },
      });
      setPickups(res.data.filter((pickup) => pickup.email === email));
    } catch (error) {
      console.log(error);
    }
  };

  const totalRequests = pickups.length;
  const pendingRequests = pickups.filter((item) => item.status === "Pending").length;
  const completedRequests = pickups.filter((item) => item.status === "Completed").length;
  const inProgressRequests = pickups.filter((item) => item.status === "In Progress").length;

  // Filter and search logic
  let filteredPickups = pickups.filter((pickup) => {
    const matchesSearch =
      pickup.wasteType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pickup.address?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "All" || pickup.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Sort logic
  filteredPickups.sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.pickupDate) - new Date(a.pickupDate);
    } else if (sortBy === "status") {
      return a.status.localeCompare(b.status);
    }
    return 0;
  });

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this pickup request?")) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/pickups/${id}`);
      setPickups((prev) => prev.filter((pickup) => pickup._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return "✓";
      case "In Progress":
        return "⏱";
      case "Pending":
        return "⏳";
      default:
        return "•";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300";
      case "In Progress":
        return "bg-blue-100 text-blue-800 ring-1 ring-blue-300";
      case "Pending":
        return "bg-amber-100 text-amber-800 ring-1 ring-amber-300";
      default:
        return "bg-slate-100 text-slate-800 ring-1 ring-slate-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-white text-slate-900">
      {/* Decorative gradient background */}
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_55%)]" />

      <div className="relative px-6 py-8 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Section */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="space-y-2">
                <h1 className="text-5xl font-extrabold tracking-tight">
                  Welcome back! 👋
                </h1>
                <p className="text-lg text-slate-600">
                  {email ? `Logged in as ${email}` : "Manage your waste pickup requests"}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 justify-end">
              <Link
                to="/pickup"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-700/30 hover:from-emerald-700 hover:to-emerald-800 transition"
              >
                <span className="mr-2">+</span>
                Book New Pickup
              </Link>
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Requests */}
            <div className="rounded-[24px] bg-white p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200 hover:shadow-2xl transition">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Requests</p>
                  <p className="text-4xl font-bold text-slate-900 mt-2">{totalRequests}</p>
                  <p className="text-xs text-slate-500 mt-2">All time pickups</p>
                </div>
                <div className="p-3 rounded-lg bg-emerald-100">
                  <svg className="w-6 h-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Pending Requests */}
            <div className="rounded-[24px] bg-white p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200 hover:shadow-2xl transition">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Pending</p>
                  <p className="text-4xl font-bold text-amber-600 mt-2">{pendingRequests}</p>
                  <p className="text-xs text-slate-500 mt-2">Awaiting action</p>
                </div>
                <div className="p-3 rounded-lg bg-amber-100">
                  <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* In Progress */}
            <div className="rounded-[24px] bg-white p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200 hover:shadow-2xl transition">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">In Progress</p>
                  <p className="text-4xl font-bold text-blue-600 mt-2">{inProgressRequests}</p>
                  <p className="text-xs text-slate-500 mt-2">Being handled</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-100">
                  <svg className="w-6 h-6 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Completed Requests */}
            <div className="rounded-[24px] bg-white p-6 shadow-xl shadow-slate-200/40 ring-1 ring-slate-200 hover:shadow-2xl transition">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Completed</p>
                  <p className="text-4xl font-bold text-emerald-600 mt-2">{completedRequests}</p>
                  <p className="text-xs text-slate-500 mt-2">Successfully handled</p>
                </div>
                <div className="p-3 rounded-lg bg-emerald-100">
                  <svg className="w-6 h-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Environmental Impact Section */}
          <div className="rounded-[24px] bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 shadow-xl shadow-emerald-700/20 mb-8 text-white">
            <div className="grid lg:grid-cols-3 gap-8">
              <div>
                <div className="text-sm font-medium text-emerald-100 mb-1">Waste Processed</div>
                <p className="text-4xl font-bold">{totalRequests * 25} kg</p>
                <p className="text-emerald-100 text-sm mt-2">Equivalent to {Math.round(totalRequests * 0.05)} trees saved</p>
              </div>
              <div>
                <div className="text-sm font-medium text-emerald-100 mb-1">CO₂ Reduction</div>
                <p className="text-4xl font-bold">{totalRequests * 8} kg</p>
                <p className="text-emerald-100 text-sm mt-2">Carbon offset achieved</p>
              </div>
              <div>
                <div className="text-sm font-medium text-emerald-100 mb-1">Contribution Score</div>
                <p className="text-4xl font-bold">{totalRequests * 10}</p>
                <p className="text-emerald-100 text-sm mt-2">Community impact points</p>
              </div>
            </div>
          </div>

          {/* Requests Section */}
          <div className="rounded-[24px] bg-white shadow-xl shadow-slate-200/40 ring-1 ring-slate-200 overflow-hidden">
            {/* Section Header */}
            <div className="px-8 py-6 border-b border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">My Pickup Requests</h2>
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                  {filteredPickups.length}
                </span>
              </div>

              {/* Filters and Search */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Search */}
                <div className="relative">
                  <svg className="absolute left-3 top-3 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search by waste type or address..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                {/* Status Filter */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option>All</option>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="date">Sort by Date (Newest)</option>
                  <option value="status">Sort by Status</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Waste Type</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Quantity</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Address</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Pickup Date</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredPickups.length > 0 ? (
                    filteredPickups.map((pickup) => (
                      <tr key={pickup._id} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">♻️</span>
                            <span className="font-medium text-slate-900">{pickup.wasteType}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600">{pickup.quantity} units</td>
                        <td className="px-6 py-4">
                          <div className="max-w-xs">
                            <p className="text-slate-900 text-sm truncate">{pickup.address}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600 text-sm">{new Date(pickup.pickupDate).toLocaleDateString()}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(pickup.status)}`}>
                            <span>{getStatusIcon(pickup.status)}</span>
                            {pickup.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleDelete(pickup._id)}
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition font-medium text-sm"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center">
                          <svg className="w-12 h-12 text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                          </svg>
                          <p className="text-slate-500 text-lg font-medium mb-2">No pickup requests found</p>
                          <p className="text-slate-400 text-sm">Start by booking your first waste pickup</p>
                          <Link
                            to="/pickup"
                            className="mt-4 inline-flex items-center px-4 py-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition font-medium"
                          >
                            Book Your First Pickup
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Stats Footer */}
          <div className="mt-8 p-6 rounded-[24px] bg-white shadow-xl shadow-slate-200/40 ring-1 ring-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Stats</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-slate-50">
                <p className="text-sm text-slate-600">Completion Rate</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {totalRequests > 0 ? Math.round((completedRequests / totalRequests) * 100) : 0}%
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50">
                <p className="text-sm text-slate-600">Avg Waste per Request</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {totalRequests > 0 ? (25 * totalRequests / totalRequests).toFixed(0) : 0} kg
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50">
                <p className="text-sm text-slate-600">Member Since</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">Today</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50">
                <p className="text-sm text-slate-600">Community Rank</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">Gold 🥇</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;