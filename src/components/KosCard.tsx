import { MapPin, Star } from "lucide-react";
import { formatRupiah, type Kos } from "@/lib/kos-data";
import { FACILITY_ICON } from "@/components/facility-icons";
import KosIllustration from "@/components/KosIllustration";

const GENDER_STYLE: Record<Kos["gender"], string> = {
  Putra: "bg-indigo-soft/15 text-indigo-soft",
  Putri: "bg-coral-soft text-coral",
  Campur: "bg-mint-soft text-teal-700",
};

export default function KosCard({
  kos,
  onOpen,
}: {
  kos: Kos;
  onOpen: (kos: Kos) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(kos)}
      className="group flex w-full flex-col overflow-hidden rounded-3xl bg-cream text-left shadow-sm ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-coral/15 focus-visible:outline-2 focus-visible:outline-coral"
    >
      <div className="relative h-44 overflow-hidden">
        <KosIllustration
          hue={kos.hue}
          className="size-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${GENDER_STYLE[kos.gender]}`}
          >
            Kos {kos.gender}
          </span>
          {kos.promo && (
            <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-white">
              Promo Bulan Ini
            </span>
          )}
          {kos.nearCampus && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink">
              Dekat Kampus
            </span>
          )}
        </div>
        {kos.roomsLeft <= 2 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
            Sisa {kos.roomsLeft} Kamar!
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-extrabold leading-tight">{kos.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-sun">
            <Star className="size-4 fill-current" />
            {kos.rating.toFixed(1)}
          </span>
        </div>

        <p className="flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="size-4" />
          {kos.area}, {kos.city}
        </p>

        <ul className="flex flex-wrap gap-2">
          {kos.facilities.slice(0, 4).map((f) => {
            const Icon = FACILITY_ICON[f];
            return (
              <li
                key={f}
                className="flex items-center gap-1 rounded-xl bg-mist px-2.5 py-1.5 text-xs font-semibold text-slate-600"
              >
                <Icon className="size-3.5 text-mint" />
                {f}
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex items-end justify-between border-t border-dashed border-slate-200 pt-4">
          <div>
            <p className="text-xl font-extrabold text-coral">
              {formatRupiah(kos.price)}
            </p>
            <p className="text-xs text-slate-400">per bulan</p>
          </div>
          <span className="rounded-2xl bg-ink px-4 py-2 text-sm font-bold text-white transition-colors group-hover:bg-coral">
            Lihat Detail
          </span>
        </div>
      </div>
    </button>
  );
}
