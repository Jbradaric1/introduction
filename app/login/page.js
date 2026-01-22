"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    // dobili smo session
    const role = data.user.user_metadata.role || "user";
    router.push(role === "admin" ? "/admin" : "/user");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 to-pink-200 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md flex flex-col items-center">
        <h1 className="text-3xl font-bold text-purple-600 mb-6">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 rounded-lg p-3 w-full mb-4 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border border-gray-300 rounded-lg p-3 w-full mb-6 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-purple-500 text-white font-semibold text-lg hover:bg-purple-600 hover:scale-105 transition transform duration-200 shadow-md"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-4 text-gray-600 text-sm text-center">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-purple-600 font-semibold hover:underline hover:text-purple-700 transition"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
