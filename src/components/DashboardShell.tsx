"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BedDouble,
  CalendarCheck,
  CircleDollarSign,
  House,
  Database,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Logo from "@/components/Logo";
import { formatRupiah } from "@/lib/kos-data";

type View = "home" | "data" | "profile";

const NAV: { id: View; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Home", icon: House },
  { id: "data", label: "Data", icon: Database },
  { id: "profile", label: "Profile", icon: UserRound },
];

const SUMMARY = [
  {
    label: "Kamar terisi",
    value: "18 / 24",
    icon: BedDouble,
    tint: "bg-coral-soft text-coral",
  },
  {
    label: "Pendapatan bulan ini",
    value: formatRupiah(12_400_000),
    icon: CircleDollarSign,
    tint: "bg-mint-soft text-teal-700",
  },
  {
    label: "Permintaan sewa",
    value: "5 baru",
    icon: CalendarCheck,
    tint: "bg-indigo-soft/15 text-indigo-soft",
  },
];

const OCCUPANCY = [
  { m: "Jan", v: 52 },
  { m: "Feb", v: 61 },
  { m: "Mar", v: 58 },
  { m: "Apr", v: 70 },
  { m: "Mei", v: 78 },
  { m: "Jun", v: 75 },
];

const ACTIVITY = [
  { who: "Rani", what: "mengajukan sewa Kamar 04", when: "2 jam lalu" },
  { who: "Dimas", what: "membayar tagihan Desember", when: "5 jam lalu" },
  { who: "Putri", what: "menanyakan fasilitas parkir", when: "kemarin" },
  { who: "Kevin", what: "memperpanjang sewa 6 bulan", when: "kemarin" },
];

const ROOMS = [
  { no: "101", tenant: "Rani Oktavia", status: "Terisi", rent: 2_200_000 },
  { no: "102", tenant: "—", status: "Kosong", rent: 2_200_000 },
  { no: "103", tenant: "Dimas P.", status: "Terisi", rent: 2_200_000 },
  { no: "104", tenant: "Putri A.", status: "Menunggu", rent: 2_000_000 },
];

export default function DashboardShell() {
  const [view, setView] = useState<View>("home");

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top bar: LOGO ... User | Logout */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Logo />
          <div className="flex items-center gap-3 text-sm font-semibold text-slate-600">
            <span className="hidden sm:inline">User</span>
            <span className="hidden h-4 w-px bg-slate-300 sm:inline" />
            <Link
              href="/login"
              className="rounded-xl px-3 py-1.5 text-coral transition hover:bg-coral-soft"
            >
              Logout
            </Link>
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar: Home / Data / Profile */}
        <aside className="border-b border-slate-200 bg-white md:w-56 md:shrink-0 md:border-b-0 md:border-r">
          <nav className="flex gap-2 overflow-x-auto p-3 md:flex-col md:gap-1 md:p-4">
            {NAV.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all hover:-translate-y-0.5 ${
                    active
                      ? "bg-coral text-white shadow-lg shadow-coral/30"
                      : "text-slate-600 hover:bg-mist"
                  }`}
                >
                  <Icon className="size-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {view === "home" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Halo, Ibu Sari 👋
                </h1>
                <p className="text-sm text-slate-500">
                  Ringkasan kos kamu hari ini.
                </p>
              </div>

              {/* Summary cards */}
              <div className="grid gap-4 sm:grid-cols-3">
                {SUMMARY.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={s.label}
                      className="rounded-3xl bg-cream p-5 shadow-sm ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <span
                        className={`flex size-10 items-center justify-center rounded-2xl ${s.tint}`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <p className="mt-4 text-sm font-semibold text-slate-500">
                        {s.label}
                      </p>
                      <p className="mt-1 text-xl font-extrabold">{s.value}</p>
                    </div>
                  );
                })}
              </div>

              {/* Chart */}
              <div className="rounded-3xl bg-cream p-6 shadow-sm ring-1 ring-slate-200/70">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="font-extrabold">Tingkat hunian</h2>
                    <p className="text-xs text-slate-500">
                      6 bulan terakhir (%)
                    </p>
                  </div>
                </div>
                <div className="flex h-56 items-end gap-3 sm:gap-6">
                  {OCCUPANCY.map((b) => (
                    <div
                      key={b.m}
                      className="group flex flex-1 flex-col items-center gap-2"
                    >
                      <span className="text-xs font-bold text-slate-400 opacity-0 transition-opacity group-hover:opacity-100">
                        {b.v}%
                      </span>
                      <div
                        className="w-full max-w-12 rounded-t-2xl bg-gradient-to-t from-coral to-sun transition-all duration-500 group-hover:from-mint group-hover:to-teal-300"
                        style={{ height: `${b.v}%` }}
                      />
                      <span className="text-xs font-semibold text-slate-500">
                        {b.m}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent activity */}
              <div className="rounded-3xl bg-cream p-6 shadow-sm ring-1 ring-slate-200/70">
                <h2 className="mb-4 font-extrabold">Aktivitas terbaru</h2>
                <ul className="divide-y divide-slate-200">
                  {ACTIVITY.map((a) => (
                    <li
                      key={a.who + a.what}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <p className="text-sm">
                        <span className="font-bold">{a.who}</span>{" "}
                        <span className="text-slate-600">{a.what}</span>
                      </p>
                      <span className="shrink-0 text-xs text-slate-400">
                        {a.when}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {view === "data" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Data kamar
                </h1>
                <p className="text-sm text-slate-500">
                  Status penyewa per kamar.
                </p>
              </div>
              <div className="overflow-x-auto rounded-3xl bg-cream shadow-sm ring-1 ring-slate-200/70">
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead className="bg-mist text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Kamar</th>
                      <th className="px-5 py-3">Penyewa</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Sewa / bulan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {ROOMS.map((r) => (
                      <tr key={r.no} className="transition hover:bg-coral-soft/40">
                        <td className="px-5 py-3.5 font-bold">{r.no}</td>
                        <td className="px-5 py-3.5">{r.tenant}</td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              r.status === "Terisi"
                                ? "bg-mint-soft text-teal-700"
                                : r.status === "Kosong"
                                  ? "bg-slate-100 text-slate-500"
                                  : "bg-sun/15 text-sun"
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right font-semibold">
                          {formatRupiah(r.rent)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {view === "profile" && (
            <div className="max-w-xl space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Profil
                </h1>
                <p className="text-sm text-slate-500">
                  Perbarui data diri kamu.
                </p>
              </div>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4 rounded-3xl bg-cream p-6 shadow-sm ring-1 ring-slate-200/70"
              >
                {[
                  { label: "Nama", name: "name", value: "Ibu Sari", type: "text" },
                  {
                    label: "Email",
                    name: "email",
                    value: "sari@contoh.id",
                    type: "email",
                  },
                  {
                    label: "No. WhatsApp",
                    name: "phone",
                    value: "0812-3456-7890",
                    type: "tel",
                  },
                ].map((f) => (
                  <label key={f.name} className="block text-sm font-bold">
                    {f.label}
                    <input
                      name={f.name}
                      type={f.type}
                      defaultValue={f.value}
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-mist px-4 py-3 text-sm font-medium outline-none transition focus:border-coral focus:bg-white focus:ring-4 focus:ring-coral/15"
                    />
                  </label>
                ))}
                <button
                  type="submit"
                  className="rounded-2xl bg-coral px-6 py-3 font-bold text-white shadow-lg shadow-coral/30 transition-all hover:-translate-y-0.5"
                >
                  Simpan perubahan
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
