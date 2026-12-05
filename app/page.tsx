import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KosBrowser from "@/components/KosBrowser";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <KosBrowser />
      </main>
      <Footer />
    </>
  );
}
