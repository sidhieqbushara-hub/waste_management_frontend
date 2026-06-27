import { NavLink, Link, useNavigate } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Pickup", to: "/pickup" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Reports", to: "/reports" },
  { label: "Support", to: "/support" },
  { label: "Reviews", to:"/reviews" }
];

const Navbar = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    navigate("/");
  };
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-600 to-slate-900 text-white text-xl font-bold shadow-lg">
            W
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700">WasteWise</p>
            <h1 className="text-xl font-semibold text-slate-900">Smart Waste Management</h1>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
          Cleaner communities, smarter journeys
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? "text-emerald-700" : "text-slate-600 hover:text-emerald-700"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/pickup"
            className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-700/20 transition hover:bg-emerald-800"
          >
            Book Pickup
          </Link>
          {userEmail ? (
            <>
              <span className="text-sm font-medium text-slate-700">{userEmail}</span>
              <button onClick={handleLogout} className="rounded-full border px-4 py-2 text-sm font-semibold bg-white text-red-600 border-slate-200 hover:bg-red-50">Logout</button>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "border-emerald-700 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
                  }`
                }
              >
                Profile
              </NavLink>
            </>
          ) : (
            <>
              <Link to="/?auth=login" className="rounded-full border px-4 py-2 text-sm font-semibold bg-white text-slate-700 border-slate-200 hover:bg-slate-50">Login</Link>
              <Link to="/?auth=signup" className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Sign Up</Link>
            </>
          )}
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;