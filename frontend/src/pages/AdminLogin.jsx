import React, { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios.js";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [logginIn, setlogginIn] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      try {
        // Redirect if an auth cookie is already present.
        await axiosInstance.get("/admin/session");
        nav("/admin/dashboard");
      } catch (err) {
        // Not logged in, stay on login page
      }
    };
    checkSession();
  }, [])

  const submit = async (e) => {
    e.preventDefault();
    setlogginIn(true);

    try {
      const res = await axiosInstance.post("/admin/login", { username, password });
      nav("/admin/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setlogginIn(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0D1E56]">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Hubspace Admin Login
        </h2>
        <form onSubmit={submit} className="space-y-5">
          <div>
            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full text-black px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />
          </div>
          <div>
            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-black px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />
          </div>
          <button
            disabled={logginIn}
            type="submit"
            className="w-full cursor-pointer bg-white border-2 border-[#0D1E56] text-[#0D1E56] py-3 rounded-lg font-semibold hover:bg-[#13D37E] hover:border-[#13D37E] hover:text-white transition"
          >
            {logginIn ? "Logging in.." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
