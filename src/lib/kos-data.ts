export type Gender = "Putra" | "Putri" | "Campur";

export type Facility =
  | "Wi-Fi Kencang"
  | "AC"
  | "Kamar Mandi Dalam"
  | "Parkir Motor"
  | "Dapur Bersama";

export type City = "Jakarta Selatan" | "Bandung" | "Yogyakarta";

export interface Kos {
  id: string;
  name: string;
  city: City;
  area: string;
  gender: Gender;
  price: number; // Rp per bulan
  rating: number;
  roomsLeft: number;
  nearCampus: boolean;
  promo: boolean;
  facilities: Facility[];
  description: string;
  owner: string;
  hue: [string, string]; // gradient for SVG illustration
}

export const KOS_LIST: Kos[] = [
  {
    id: "kos-melati",
    name: "Kos Melati Residence",
    city: "Jakarta Selatan",
    area: "Kemang",
    gender: "Putri",
    price: 2_200_000,
    rating: 4.8,
    roomsLeft: 2,
    nearCampus: false,
    promo: true,
    facilities: ["Wi-Fi Kencang", "AC", "Kamar Mandi Dalam", "Dapur Bersama"],
    description:
      "Kamar rapi dengan kasur queen, lemari built-in, dan akses keamanan 24 jam. Dekat stasiun MRT.",
    owner: "Ibu Sari",
    hue: ["#ff6b6b", "#ffb08a"],
  },
  {
    id: "kos-kenanga",
    name: "Kos Kenanga Asri",
    city: "Bandung",
    area: "Dago",
    gender: "Campur",
    price: 1_150_000,
    rating: 4.5,
    roomsLeft: 5,
    nearCampus: true,
    promo: false,
    facilities: ["Wi-Fi Kencang", "Parkir Motor", "Dapur Bersama"],
    description:
      "Lingkungan hijau dan tenang, 5 menit jalan kaki ke kampus ITB. Cocok untuk mahasiswa.",
    owner: "Pak Hendra",
    hue: ["#14b8a6", "#8ee3d6"],
  },
  {
    id: "kos-bougenville",
    name: "Kos Bougenville",
    city: "Yogyakarta",
    area: "Sleman",
    gender: "Putra",
    price: 950_000,
    rating: 4.3,
    roomsLeft: 2,
    nearCampus: true,
    promo: true,
    facilities: ["Wi-Fi Kencang", "Parkir Motor", "Kamar Mandi Dalam"],
    description:
      "Harga ramah kantong, dekat kampus UGM dan warung makan malam. Parkir motor luas.",
    owner: "Bu Retno",
    hue: ["#f97316", "#fcd34d"],
  },
  {
    id: "kos-cempaka",
    name: "Kos Cempaka Putih",
    city: "Jakarta Selatan",
    area: "Tebet",
    gender: "Campur",
    price: 1_750_000,
    rating: 4.6,
    roomsLeft: 1,
    nearCampus: false,
    promo: false,
    facilities: ["Wi-Fi Kencang", "AC", "Parkir Motor", "Dapur Bersama"],
    description:
      "Kos campur dengan area dapur bersama yang bersih. Dekat pusat kuliner Tebet.",
    owner: "Mas Dimas",
    hue: ["#6366f1", "#a5b4fc"],
  },
  {
    id: "kos-flamboyan",
    name: "Kos Flamboyan",
    city: "Yogyakarta",
    area: "Depok",
    gender: "Putri",
    price: 1_300_000,
    rating: 4.7,
    roomsLeft: 3,
    nearCampus: true,
    promo: false,
    facilities: ["Wi-Fi Kencang", "AC", "Kamar Mandi Dalam", "Dapur Bersama"],
    description:
      "Khusus putri dengan keamanan ketat dan jarak 10 menit ke kampus UNY.",
    owner: "Ibu Wulan",
    hue: ["#ec4899", "#f9a8d4"],
  },
  {
    id: "kos-dahlia",
    name: "Kos Dahlia Bandung",
    city: "Bandung",
    area: "Cihampelas",
    gender: "Putra",
    price: 1_000_000,
    rating: 4.1,
    roomsLeft: 4,
    nearCampus: false,
    promo: true,
    facilities: ["Wi-Fi Kencang", "Parkir Motor"],
    description:
      "Kamar sederhana, bersih, dan harga promo bulan ini. Akses angkot langsung di depan.",
    owner: "Pak Asep",
    hue: ["#f59e0b", "#fde68a"],
  },
];

export const CITIES: City[] = ["Jakarta Selatan", "Bandung", "Yogyakarta"];

export const PRICE_RANGES = [
  { id: "any", label: "Semua harga", min: 0, max: Infinity },
  { id: "low", label: "< Rp 1 jt", min: 0, max: 1_000_000 },
  { id: "mid", label: "Rp 1–2 jt", min: 1_000_001, max: 2_000_000 },
  { id: "high", label: "> Rp 2 jt", min: 2_000_001, max: Infinity },
] as const;

export type PriceRangeId = (typeof PRICE_RANGES)[number]["id"];

export interface KosFilters {
  query: string;
  city: City | "Semua kota";
  priceRange: PriceRangeId;
  gender: Gender | "Semua";
  nearCampus: boolean;
  promo: boolean;
  lastRooms: boolean;
}

export const DEFAULT_FILTERS: KosFilters = {
  query: "",
  city: "Semua kota",
  priceRange: "any",
  gender: "Semua",
  nearCampus: false,
  promo: false,
  lastRooms: false,
};

export function filterKos(list: Kos[], f: KosFilters): Kos[] {
  const q = f.query.trim().toLowerCase();
  const range = PRICE_RANGES.find((r) => r.id === f.priceRange)!;

  return list.filter((k) => {
    if (q && !`${k.name} ${k.area} ${k.city}`.toLowerCase().includes(q))
      return false;
    if (f.city !== "Semua kota" && k.city !== f.city) return false;
    if (k.price < range.min || k.price > range.max) return false;
    if (f.gender !== "Semua" && k.gender !== f.gender) return false;
    if (f.nearCampus && !k.nearCampus) return false;
    if (f.promo && !k.promo) return false;
    if (f.lastRooms && k.roomsLeft > 2) return false;
    return true;
  });
}

export function formatRupiah(value: number): string {
  return `Rp ${value.toLocaleString("id-ID")}`;
}
