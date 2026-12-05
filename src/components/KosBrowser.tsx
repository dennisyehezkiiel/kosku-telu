"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_FILTERS,
  KOS_LIST,
  filterKos,
  type Kos,
  type KosFilters,
} from "@/lib/kos-data";
import { Check } from "lucide-react";
import HeroSearch from "@/components/HeroSearch";
import KosGrid from "@/components/KosGrid";
import RoomModal from "@/components/RoomModal";

type ToggleKey = "nearCampus" | "promo" | "lastRooms";

const GENDER_OPTIONS = [
  { value: "Semua", label: "Semua" },
  { value: "Putra", label: "Kos Putra" },
  { value: "Putri", label: "Kos Putri" },
  { value: "Campur", label: "Kos Campur" },
] as const;

const TOGGLE_OPTIONS: { value: ToggleKey; label: string }[] = [
  { value: "nearCampus", label: "Dekat Kampus" },
  { value: "promo", label: "Promo Bulan Ini" },
  { value: "lastRooms", label: "Sisa 2 Kamar!" },
];

export default function KosBrowser() {
  const [filters, setFilters] = useState<KosFilters>(DEFAULT_FILTERS);
  const [selected, setSelected] = useState<Kos | null>(null);

  const results = useMemo(() => filterKos(KOS_LIST, filters), [filters]);

  const patch = (p: Partial<KosFilters>) => setFilters((f) => ({ ...f, ...p }));

  return (
    <>
      <HeroSearch
        filters={filters}
        onChange={patch}
        resultCount={results.length}
      />

      <section id="promo" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Tipe kos: segmented control */}
          <div
            role="radiogroup"
            aria-label="Tipe kos"
            className="flex w-full gap-1 rounded-2xl bg-mist p-1.5 lg:w-auto"
          >
            {GENDER_OPTIONS.map((g) => {
              const active = filters.gender === g.value;
              return (
                <button
                  key={g.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => patch({ gender: g.value })}
                  className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-200 lg:flex-none ${
                    active
                      ? "bg-ink text-white shadow-md"
                      : "text-slate-500 hover:bg-white hover:text-ink"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          {/* Cari cepat: toggle chips */}
          <div className="flex flex-wrap items-center gap-2">
            {TOGGLE_OPTIONS.map((t) => {
              const on = filters[t.value];
              return (
                <button
                  key={t.value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => patch({ [t.value]: !on } as Partial<KosFilters>)}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                    on
                      ? "border-sun bg-sun/10 text-sun"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <span
                    className={`flex size-4 items-center justify-center rounded-md border-2 transition-colors ${
                      on ? "border-sun bg-sun" : "border-slate-300 bg-white"
                    }`}
                  >
                    {on && <Check className="size-3 text-white" strokeWidth={4} />}
                  </span>
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Kos pilihan buat kamu ✨
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Menampilkan {results.length} dari {KOS_LIST.length} kos
            </p>
          </div>
        </div>

        <KosGrid
          items={results}
          onOpen={setSelected}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />
      </section>

      {/* key remounts the modal so gallery/mode reset per kos */}
      <RoomModal
        key={selected?.id ?? "none"}
        kos={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
