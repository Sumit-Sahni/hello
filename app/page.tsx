import Footer from "./components/footer/Footer";
import Hero from "./components/hero/Hero";
import BillboardSection from "./components/HeroSection/BillboardSection";
import HeroPanel5 from "./components/HeroSection/HeroPanel5";
import SparklingWaterHero from "./components/HeroSection/Spark";
import Navbar from "./components/navbar/nav";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HeroPanel5 />
      <SparklingWaterHero/>
      <BillboardSection />
      <Footer />
    </div>
  );
}
