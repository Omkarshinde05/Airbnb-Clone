import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUserJSON = localStorage.getItem("user");

    if (!storedUserJSON) {
      setError("No user found. Please sign up first.");
      return;
    }

    const storedUser = JSON.parse(storedUserJSON);

    if (email.trim() === storedUser.email && password === storedUser.password) {
      alert("✅ Login successful!");
      localStorage.setItem("isLoggedIn", true);
      navigate("/"); // navigate to home page
    } else {
      setError("❌ Invalid email or password");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100 z-50">
      <div className="relative bg-white rounded-2xl w-[90%] max-w-md p-8 shadow-lg z-10">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 text-sm">Log in to continue</p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          {error && <p className="text-red-500 text-center text-sm">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-[#FF385C]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-[#FF385C]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-[#FF385C] text-white font-semibold rounded-lg py-2 hover:bg-[#e03553] transition duration-200"
          >
            Continue
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/sign"
            className="text-[#FF385C] font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
