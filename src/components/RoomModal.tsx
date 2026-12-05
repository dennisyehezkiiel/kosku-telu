"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X, CalendarCheck, Check } from "lucide-react";
import { formatRupiah, type Kos } from "@/lib/kos-data";
import { FACILITY_ICON } from "@/components/facility-icons";
import KosIllustration from "@/components/KosIllustration";

type Mode = "detail" | "tanya" | "sewa" | "sent";

export default function RoomModal({
  kos,
  onClose,
}: {
  kos: Kos | null;
  onClose: () => void;
}) {
  const [slide, setSlide] = useState(0);
  const [mode, setMode] = useState<Mode>("detail");

  useEffect(() => {
    if (!kos) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [kos, onClose]);

  if (!kos) return null;

  // Gallery: three styled placeholder views derived from the kos palette.
  const gallery: [string, string][] = [
    kos.hue,
    [kos.hue[1], kos.hue[0]],
    [kos.hue[0], "#fffdf7"],
  ];
  const labels = ["Kamar", "Kamar mandi", "Area bersama"];

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMode("sent");
  };

  const field =
    "w-full rounded-2xl border border-slate-200 bg-mist px-4 py-3 text-sm outline-none transition focus:border-coral focus:bg-white focus:ring-4 focus:ring-coral/15";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-2xl bg-white/90 text-ink shadow transition hover:rotate-90"
        >
          <X className="size-5" />
        </button>

        {/* Gallery */}
        <div className="relative">
          <KosIllustration
            hue={gallery[slide]}
            className="h-56 w-full sm:h-72"
          />
          <span className="absolute bottom-3 left-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-white">
            {labels[slide]} · {slide + 1}/{gallery.length}
          </span>
          <div className="absolute bottom-3 right-4 flex gap-2">
            {gallery.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Foto ${i + 1}`}
                onClick={() => setSlide(i)}
                className={`h-2 rounded-full transition-all ${
                  i === slide ? "w-6 bg-white" : "w-2 bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="text-sm font-bold text-coral">
              Kos {kos.gender} · {kos.city}
            </p>
            <h2 id="room-title" className="mt-1 text-2xl font-extrabold">
              {kos.name}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {kos.area} · Pemilik: {kos.owner}
            </p>
          </div>

          <p className="leading-relaxed text-slate-600">{kos.description}</p>

          <div>
            <h3 className="mb-3 font-bold">Fasilitas</h3>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {kos.facilities.map((f) => {
                const Icon = FACILITY_ICON[f];
                return (
                  <li
                    key={f}
                    className="flex items-center gap-2 rounded-2xl bg-white p-3 text-sm font-semibold ring-1 ring-slate-200/70"
                  >
                    <span className="flex size-8 items-center justify-center rounded-xl bg-mint-soft text-teal-700">
                      <Icon className="size-4" />
                    </span>
                    {f}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-5 ring-1 ring-slate-200/70">
            <div>
              <p className="text-2xl font-extrabold text-coral">
                {formatRupiah(kos.price)}
              </p>
              <p className="text-xs text-slate-400">
                per bulan · sisa {kos.roomsLeft} kamar
              </p>
            </div>
          </div>

          {mode === "detail" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode("tanya")}
                className="flex items-center justify-center gap-2 rounded-2xl bg-mint px-5 py-3.5 font-bold text-white shadow-lg shadow-mint/30 transition hover:-translate-y-0.5"
              >
                <MessageCircle className="size-5" />
                Tanya Pemilik
              </button>
              <button
                type="button"
                onClick={() => setMode("sewa")}
                className="flex items-center justify-center gap-2 rounded-2xl bg-coral px-5 py-3.5 font-bold text-white shadow-lg shadow-coral/30 transition hover:-translate-y-0.5"
              >
                <CalendarCheck className="size-5" />
                Ajukan Sewa
              </button>
            </div>
          )}

          {mode === "tanya" && (
            <form
              onSubmit={submit}
              className="space-y-3 rounded-3xl bg-mint-soft/60 p-5"
            >
              <label className="block text-sm font-bold">
                Pesan untuk {kos.owner}
                <textarea
                  required
                  rows={3}
                  placeholder="Halo, masih ada kamar kosong untuk bulan depan?"
                  className={`${field} mt-2 resize-none`}
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-mint py-3 font-bold text-white"
                >
                  Kirim Pesan
                </button>
                <button
                  type="button"
                  onClick={() => setMode("detail")}
                  className="rounded-2xl px-4 font-bold text-slate-500 hover:bg-white"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          {mode === "sewa" && (
            <form
              onSubmit={submit}
              className="grid gap-3 rounded-3xl bg-coral-soft/60 p-5 sm:grid-cols-2"
            >
              <label className="block text-sm font-bold sm:col-span-2">
                Nama lengkap
                <input required className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-bold">
                Tanggal masuk
                <input type="date" required className={`${field} mt-2`} />
              </label>
              <label className="block text-sm font-bold">
                Durasi sewa
                <select className={`${field} mt-2`}>
                  <option>1 bulan</option>
                  <option>3 bulan</option>
                  <option>6 bulan</option>
                  <option>1 tahun</option>
                </select>
              </label>
              <div className="flex gap-2 sm:col-span-2">
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-coral py-3 font-bold text-white"
                >
                  Kirim Pengajuan
                </button>
                <button
                  type="button"
                  onClick={() => setMode("detail")}
                  className="rounded-2xl px-4 font-bold text-slate-500 hover:bg-white"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          {mode === "sent" && (
            <div className="flex flex-col items-center gap-3 rounded-3xl bg-mint-soft p-6 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-mint text-white">
                <Check className="size-6" strokeWidth={3} />
              </span>
              <p className="font-extrabold">Terkirim! 🎉</p>
              <p className="text-sm text-slate-600">
                Pemilik kos akan menghubungi kamu segera.
              </p>
              <button
                type="button"
                onClick={() => setMode("detail")}
                className="mt-1 text-sm font-bold text-teal-700 underline-offset-4 hover:underline"
              >
                Kembali ke detail
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
