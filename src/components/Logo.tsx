import Link from "next/link";
import { House } from "lucide-react";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2 font-extrabold text-ink"
    >
      <span className="flex size-9 items-center justify-center rounded-2xl bg-coral text-white shadow-md shadow-coral/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <House className="size-5" strokeWidth={2.5} />
      </span>
      <span className="text-lg tracking-tight">
        Sewa<span className="text-coral">Kos</span>
      </span>
    </Link>
  );
}
