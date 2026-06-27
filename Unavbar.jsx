 import React from "react";
import { NavLink } from "react-router-dom";

function DashboardNavbar() {
  return (
    <nav className="bg-green-700 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold ">
        WasteWise
      </h1>

      <div className="flex gap-6">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "font-bold underline" : ""
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/pickup"
          className={({ isActive }) =>
            isActive ? "font-bold underline" : ""
          }
        >
          Pickup
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? "font-bold underline" : ""
          }
        >
          Profile
        </NavLink>
      </div>
    </nav>
  )
}

export default DashboardNavbar;