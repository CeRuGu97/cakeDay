
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedFlavors } from "@/components/FeaturedFlavors";
import { SeasonalSpecials } from "@/components/SeasonalSpecials";
import { CustomizationCTA } from "@/components/CustomizationCTA";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFF0F0] selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <FeaturedFlavors />
      <SeasonalSpecials />
      <CustomizationCTA />
      <Reviews />
      <Footer />
    </main>
  );
}
