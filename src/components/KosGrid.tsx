import { BedDouble } from "lucide-react";
import type { Kos } from "@/lib/kos-data";
import KosCard from "@/components/KosCard";

export default function KosGrid({
  items,
  onOpen,
  onReset,
}: {
  items: Kos[];
  onOpen: (kos: Kos) => void;
  onReset: () => void;
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-cream px-6 py-16 text-center ring-1 ring-slate-200/70">
        <span className="flex size-16 items-center justify-center rounded-3xl bg-coral-soft text-coral">
          <BedDouble className="size-8" />
        </span>
        <h3 className="mt-5 text-xl font-extrabold">Kos belum ketemu nih</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-500">
          Coba longgarkan filter harga atau pilih kota lain.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 rounded-2xl bg-coral px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-coral/30 transition hover:-translate-y-0.5"
        >
          Reset filter
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((k) => (
        <KosCard key={k.id} kos={k} onOpen={onOpen} />
      ))}
    </div>
  );
}
