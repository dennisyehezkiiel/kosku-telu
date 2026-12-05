import {
  AirVent,
  Bike,
  ShowerHead,
  Utensils,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type { Facility } from "@/lib/kos-data";

export const FACILITY_ICON: Record<Facility, LucideIcon> = {
  "Wi-Fi Kencang": Wifi,
  AC: AirVent,
  "Kamar Mandi Dalam": ShowerHead,
  "Parkir Motor": Bike,
  "Dapur Bersama": Utensils,
};
