import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });

  const validateForm = () => {
    const newErrors = { email: "", password: "" };
    
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });

      const { token, role, _id, name, email: userEmail, phone, address } = response.data;

    // Save to localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);
        localStorage.setItem("userId", _id);
        localStorage.setItem("userName",name);
        localStorage.setItem("userEmail",userEmail);
        localStorage.setItem("userPhone",phone);
        localStorage.setItem("userAddress",address);
        localStorage.setItem(
  "user",
  JSON.stringify({
    name,
    email: userEmail
  })
);
          
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }

    alert("Login Successful");

    // Redirect based on role
    if (role === "admin") {
      navigate("/admin-dashboard");
    } else {
      navigate("/dashboard");
    }

  } catch (error) {
    console.log(error.response?.data);
    alert(error.response?.data || "Login Failed");
  } finally {
    setLoading(false);
  }
};

  const handleSocialAuth = (provider) => {
    // Try opening backend OAuth endpoint; fallback to notice if not configured
    const url = `http://localhost:5000/auth/${provider}`;
    try {
      window.open(url, "_blank");
    } catch (err) {
      alert(`${provider} login is not configured on this environment.`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-white text-slate-900">
      {/* Decorative gradient background */}
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_55%)]" />
      
      <div className="relative min-h-screen flex flex-col lg:grid lg:grid-cols-2 lg:gap-8 items-center justify-center px-6 py-12">
        
        {/* Left Section - Features & Benefits */}
        <div className="hidden lg:flex flex-col justify-center space-y-8 max-w-xl">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
              <span className="mr-2 text-lg">🌿</span>
              Welcome back to WasteWise
            </span>
            
            <h1 className="text-5xl font-extrabold tracking-tight">
              Access Your Account
              <span className="block text-emerald-700">and manage waste efficiently</span>
            </h1>
            
            <p className="text-lg text-slate-600 leading-8">
              Login to schedule pickups, track requests, and monitor your environmental impact with our intuitive dashboard.
            </p>
          </div>

          {/* Benefits Cards */}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-700 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Real-time Tracking</h3>
                <p className="text-slate-600">Monitor your pickup status instantly</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-700 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">24/7 Support</h3>
                <p className="text-slate-600">Help available round the clock</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-700 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Secure & Trusted</h3>
                <p className="text-slate-600">Your data is encrypted and protected</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="rounded-2xl bg-white p-4 shadow-lg shadow-slate-200/30 ring-1 ring-slate-200">
              <p className="text-2xl font-bold text-emerald-700">1.2k+</p>
              <p className="text-xs text-slate-500">Active Users</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-lg shadow-slate-200/30 ring-1 ring-slate-200">
              <p className="text-2xl font-bold text-slate-900">98%</p>
              <p className="text-xs text-slate-500">Satisfaction</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-lg shadow-slate-200/30 ring-1 ring-slate-200">
              <p className="text-2xl font-bold text-emerald-700">4.9/5</p>
              <p className="text-xs text-slate-500">Rating</p>
            </div>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="w-full max-w-md">
          <div className="rounded-[32px] bg-white p-8 shadow-2xl shadow-slate-200/40 ring-1 ring-slate-200">
            {/* Form Header */}
            <div className="text-center mb-8">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-2">Login</h2>
              <p className="text-slate-600">Sign in to your WasteWise account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent
                    ${errors.email ? "border-red-500 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"}`}
                />
                {errors.email && <p className="text-red-600 text-sm mt-2">{errors.email}</p>}
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent
                      ${errors.password ? "border-red-500 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"}`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 z-10 p-1"
                    style={{ pointerEvents: "auto" }}
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && <p className="text-red-600 text-sm mt-2">{errors.password}</p>}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-slate-700">Remember me</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-3 rounded-lg hover:from-emerald-700 hover:to-emerald-800 transition font-semibold shadow-lg shadow-emerald-700/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-slate-500">or continue with</span>
                </div>
              </div>

              {/* Social Login Options */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSocialAuth('google')}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-slate-200 hover:border-slate-300 transition bg-slate-50 hover:bg-slate-100"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span className="text-sm font-medium text-slate-700">Google</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => handleSocialAuth('facebook')}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-slate-200 hover:border-slate-300 transition bg-slate-50 hover:bg-slate-100"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                  <span className="text-sm font-medium text-slate-700">Facebook</span>
                </button>
              </div>

              {/* Sign Up Link */}
              <p className="text-center text-slate-600">
                Don't have an account?{" "}
                <Link to="/signup" className="font-semibold text-emerald-700 hover:text-emerald-800 transition">
                  Sign up
                </Link>
              </p>
            </form>
          </div>

          {/* Bottom Support Info */}
          <p className="text-center text-sm text-slate-500 mt-6">
            Need help?{" "}
            <a href="#" className="font-semibold text-emerald-700 hover:text-emerald-800">
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;