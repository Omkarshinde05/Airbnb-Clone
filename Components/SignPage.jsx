import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    const user = {
      name: name.trim(),
      email: email.trim(), // ✅ lowercase
      password,
    };

    localStorage.setItem("user", JSON.stringify(user));
    setError("");
    alert("Signup successful! Please login.");
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-3 sm:px-6 bg-gray-100">
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-center px-5 py-4">
          <h2 className="text-lg font-semibold sm:text-2xl">Sign up</h2>
        </div>

        <form
          onSubmit={handleSignup}
          className="flex flex-col gap-4 px-6 py-6 sm:py-8 sm:px-8"
        >
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <input
            type="text"
            placeholder="Full name"
            className="rounded-lg border border-gray-300 px-4 py-3 focus:ring-1 focus:ring-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="rounded-lg border border-gray-300 px-4 py-3 focus:ring-1 focus:ring-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="rounded-lg border border-gray-300 px-4 py-3 focus:ring-1 focus:ring-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-red-500 text-white py-3 font-medium text-lg hover:bg-red-600 transition-all duration-200"
          >
            Create account
          </button>
        </form>

        <div className="px-6 py-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-red-500 font-medium hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
