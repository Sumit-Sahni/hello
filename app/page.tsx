import Footer from "./components/footer/Footer";
import Hero from "./components/hero/Hero";
import BillboardSection from "./components/HeroSection/BillboardSection";
import HeroPanel5 from "./components/HeroSection/HeroPanel5";
import Navbar from "./components/navbar/nav";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HeroPanel5 />
      <BillboardSection />
      <Footer />
    </div>
  );
}
