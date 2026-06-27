import React, { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

const AuthPanel = ({ initial = "login", onClose }) => {
  const [mode, setMode] = useState(initial);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl p-6 w-full max-w-4xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">{mode === "login" ? "Login" : "Sign Up"}</h3>
          <div className="flex gap-2">
            <button onClick={() => setMode("login")} className={`px-3 py-1 rounded ${mode==="login"?"bg-emerald-700 text-white":"bg-slate-100"}`}>Login</button>
            <button onClick={() => setMode("signup")} className={`px-3 py-1 rounded ${mode==="signup"?"bg-emerald-700 text-white":"bg-slate-100"}`}>Sign Up</button>
            <button onClick={onClose} className="px-3 py-1 rounded bg-red-50 text-red-600">Close</button>
          </div>
        </div>

        <div>
          {mode === "login" ? <Login /> : <Signup />}
        </div>
      </div>
    </div>
  );
};

export default AuthPanel;
