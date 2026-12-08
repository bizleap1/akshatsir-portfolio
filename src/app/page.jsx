import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

export default function HomePage() {
  return (
    <div className="relative flex flex-col bg-[#050505] text-[#F4F1EB] lg:min-h-svh">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
      </main>
    </div>
  );
}
