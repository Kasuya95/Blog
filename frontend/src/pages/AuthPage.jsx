// src/pages/AuthPage.jsx
import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import api from '../api';

function AuthPage() {
  const { setUser } = useOutletContext();
  const navigate = useNavigate();
  const [tab, setTab] = useState('login');
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // เรียก CSRF ก่อนทุก request
      await api.get("/sanctum/csrf-cookie");

      const url = tab === "login" ? "/api/login" : "/api/register";
      const res = await api.post(url, form);

      // เก็บ token และอัพเดต user state
      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);

      navigate("/"); // redirect หน้า Home
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6">My Blog</h1>

        <div className="flex justify-center mb-6 space-x-4">
          <button
            onClick={() => setTab("login")}
            className={`px-4 py-2 rounded font-semibold ${
              tab === "login" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setTab("register")}
            className={`px-4 py-2 rounded font-semibold ${
              tab === "register" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Register
          </button>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "register" && (
            <input
              type="text"
              placeholder="Name"
              className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button className="w-full bg-blue-500 text-white p-2 rounded font-semibold hover:bg-blue-600 transition">
            {tab === "login" ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
