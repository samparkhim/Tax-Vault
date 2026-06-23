"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { loginUser } from "@/lib/authService";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {
    try {

      setLoading(true);

      await loginUser(
        email,
        password
      );

      router.push("/");

    } catch (error) {

      console.error(error);

      alert(
        "Invalid email or password"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6">

        <div className="text-center mb-6">

          <h1 className="text-3xl font-bold text-slate-900">
            Tax{" "}
            <span className="text-emerald-600">
              Vault
            </span>
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Secure Client Record Management
          </p>

        </div>

        <div className="space-y-4">

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm"
          />

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg text-sm font-medium"
          >
            {loading
              ? "Signing In..."
              : "Sign In"}
          </button>

        </div>

      </div>

    </main>
  );
}