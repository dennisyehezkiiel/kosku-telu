import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer id="tentang" className="mt-24 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-slate-500">
            Cari kos nyaman, aman, dan sesuai budget. Dari mahasiswa sampai
            pekerja, semua punya tempat pulang.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Jelajahi</h3>
          <ul className="space-y-2 text-sm text-slate-500">
            <li>Kos Putra</li>
            <li>Kos Putri</li>
            <li>Kos Campur</li>
            <li>Dekat Kampus</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Kota Populer</h3>
          <ul className="space-y-2 text-sm text-slate-500">
            <li>Jakarta Selatan</li>
            <li>Bandung</li>
            <li>Yogyakarta</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-6 text-center text-xs text-slate-400">
        © 2026 SewaKos. Dibuat dengan ❤️ untuk anak kos.
      </div>
    </footer>
  );
}
