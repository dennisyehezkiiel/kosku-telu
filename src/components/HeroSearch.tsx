import { Search, SlidersHorizontal } from "lucide-react";
import {
  CITIES,
  PRICE_RANGES,
  type City,
  type KosFilters,
  type PriceRangeId,
} from "@/lib/kos-data";

export default function HeroSearch({
  filters,
  onChange,
  resultCount,
}: {
  filters: KosFilters;
  onChange: (patch: Partial<KosFilters>) => void;
  resultCount: number;
}) {
  const field =
    "w-full rounded-2xl border border-slate-200 bg-mist px-4 py-3 text-sm font-semibold text-ink outline-none transition focus:border-coral focus:bg-white focus:ring-4 focus:ring-coral/15";

  return (
    <section id="cari" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-coral-soft blur-3xl" />
      <div className="pointer-events-none absolute -left-20 top-40 size-64 rounded-full bg-mint-soft blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold text-coral shadow-sm ring-1 ring-coral/20">
            🏠 500+ kos siap huni se-Indonesia
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Pulang ke kos yang{" "}
            <span className="relative inline-block text-coral">
              bikin betah
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 Q50 0 100 6 T198 6"
                  stroke="#14b8a6"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-4 text-base text-slate-500 sm:text-lg">
            Cari kos putra, putri, atau campur dengan harga, lokasi, dan
            fasilitas yang pas buat kamu.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl rounded-3xl bg-white p-4 shadow-xl shadow-slate-200/70 ring-1 ring-slate-200/70 sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto]">
            <label className="relative block">
              <span className="sr-only">Cari nama atau area</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={filters.query}
                onChange={(e) => onChange({ query: e.target.value })}
                placeholder="Cari nama kos atau area…"
                className={`${field} pl-11`}
              />
            </label>

            <label className="block">
              <span className="sr-only">Lokasi</span>
              <select
                value={filters.city}
                onChange={(e) =>
                  onChange({ city: e.target.value as City | "Semua kota" })
                }
                className={field}
              >
                <option value="Semua kota">Semua kota</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="sr-only">Rentang harga</span>
              <select
                value={filters.priceRange}
                onChange={(e) =>
                  onChange({ priceRange: e.target.value as PriceRangeId })
                }
                className={field}
              >
                {PRICE_RANGES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3 text-sm font-bold text-white md:py-0">
              <SlidersHorizontal className="size-4" />
              {resultCount} kos
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
