"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function unlock() {
    if (password === "0613") {
router.push("/love-letter");    } else {
      setError("That's not the password ❤️");
      setPassword("");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl p-8">

        <div className="text-center">

          <div className="text-5xl">❤️</div>

          <h1 className="mt-4 text-3xl font-bold text-pink-600">
  Before we begin...
</h1>

<p className="mt-3 text-gray-600 leading-7">
  Tell me the date that changed our lives. ❤️
</p>

          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="••••"
            className="mt-8 w-full rounded-2xl border border-pink-200 bg-pink-50 px-4 py-4 text-center text-2xl tracking-[10px] outline-none focus:border-pink-500"
          />

          {error && (
            <p className="mt-4 text-sm text-red-500">
              {error}
            </p>
          )}

          <button
            onClick={unlock}
            className="mt-8 w-full rounded-full bg-pink-500 py-4 text-lg font-semibold text-white transition hover:bg-pink-600"
          >
            Unlock Our Story ❤️
          </button>

        </div>

      </div>
    </main>
  );
}