import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Pickup from "./components/Pickup";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPanel from "./components/AuthPanel";
import Services from "./components/Services";
import Reports from "./components/Reports";
import Support from "./components/Support";
import AdminDashboard from "./components/AdminDashboard";
import Reviews from "./components/Reviews";
const App = () => {
  return (
    <BrowserRouter>
    
      <Navbar />
      <div className="pt-28">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/pickup" element={<ProtectedRoute><Pickup /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/services" element={<Services />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/support" element={<Support />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />}/>
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </div>
      {/* Render AuthPanel based on query param (login/signup) */}
      {/* Keep it simple: AuthPanel will mount on Home via link query param handling inside Home */}
    </BrowserRouter>
  )
}



export default App