"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";

type Mode = "login" | "register";

const field =
  "mt-1.5 w-full rounded-2xl border border-slate-200 bg-mist px-4 py-3 text-sm font-medium outline-none transition focus:border-coral focus:bg-white focus:ring-4 focus:ring-coral/15";

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const isRegister = mode === "register";

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (isRegister && data.get("password") !== data.get("confirm")) {
      setError("Konfirmasi password belum sama.");
      return;
    }
    setError(null);
    // Frontend only: no backend yet, go straight to the dashboard.
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-cream p-8 shadow-xl shadow-slate-200/70 ring-1 ring-slate-200/70 sm:p-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <Logo />
          <h1 className="text-2xl font-extrabold tracking-tight">
            {isRegister ? "Buat akun" : "Selamat datang lagi"}
          </h1>
          <p className="text-sm text-slate-500">
            {isRegister
              ? "Daftar dulu, lalu kelola kos kamu."
              : "Masuk untuk lanjut mencari kos."}
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          {isRegister && (
            <label className="block text-sm font-bold">
              Nama
              <input name="name" required className={field} />
            </label>
          )}
          <label className="block text-sm font-bold">
            Email
            <input name="email" type="email" required className={field} />
          </label>
          <label className="block text-sm font-bold">
            Password
            <input
              name="password"
              type="password"
              required
              minLength={6}
              className={field}
            />
          </label>
          {isRegister && (
            <label className="block text-sm font-bold">
              Konfirmasi password
              <input
                name="confirm"
                type="password"
                required
                minLength={6}
                className={field}
              />
            </label>
          )}

          {error && (
            <p className="rounded-2xl bg-coral-soft px-4 py-3 text-sm font-semibold text-coral">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-2xl bg-coral py-3.5 font-bold text-white shadow-lg shadow-coral/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-coral/40"
          >
            {isRegister ? "Daftar" : "Masuk"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
          <Link
            href={isRegister ? "/login" : "/register"}
            className="font-bold text-coral underline-offset-4 hover:underline"
          >
            {isRegister ? "Masuk" : "Daftar"}
          </Link>
        </p>
        <p className="mt-4 text-center text-xs text-slate-400">
          <Link href="/" className="hover:text-coral">
            ← Kembali ke beranda
          </Link>
        </p>
      </div>
    </div>
  );
}
