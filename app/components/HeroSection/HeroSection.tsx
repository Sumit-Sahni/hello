"use client";
import language from "../../../assets/coffee/language.png";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";

const scriptVariants = [
  "Climather",
  "क्लाइमेदर",
  "ক্লাইমেদৰ",
  "क्लाइमेदर",
  "ক্লাইমেদার",
  "ક્લાઇમેધર",
  "ಕ್ಲೈಮೇದರ್",
  "ക്ലൈമേധർ",
  "ꯀꯂꯥꯏꯃꯦꯗꯔꯣ",
  "ଓ୍ଲାଇମେଦର",
  "ਕਲਾਈਮੇਦਰ",
  "கிளைமேதர்",
  "క్లైమేధర్",
  "ক্লাইমেদার",
  "𑑂𑑎𑑌𑑋𑑓𑑕𑑑𑑘",
  "क्लाइमेदर",
  "Клайматер",
  "クライマザー",
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [fadeProp, setFadeProp] = useState("fade-in");
  const [paused, setPaused] = useState(false);
  const [showIndicator, setShowIndicator] = useState(true);

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  // Word transition logic
  useEffect(() => {
    setFadeProp("fade-out");
    const firstTimeout = setTimeout(() => {
      if (!pausedRef.current) {
        setIndex((prev) => (prev + 1) % scriptVariants.length);
      }
      setFadeProp("fade-in");
    }, 1500);

    const interval = setInterval(() => {
      if (!pausedRef.current) {
        setFadeProp("fade-out");
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % scriptVariants.length);
          setFadeProp("fade-in");
        }, 1500);
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(firstTimeout);
    };
  }, []);

  // Hide scroll indicator after 70% scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = window.innerHeight * 0.7;
      setShowIndicator(scrollY < threshold);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    setPaused((prev) => !prev);
  };

  return (
    <section className="relative flex flex-col items-center justify-center h-screen px-4 text-center bg-white lg:bg-transparent overflow-hidden">
      <div className="bg-white hidden lg:block absolute inset-0 -z-10">
        <Image
          src={language}
          alt="Background"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      <div>
        <span
          onClick={handleClick}
          className={`inter-sub-heading-small bg-gradient-to-r from-[#2D1B0F] via-[#C89B3C] to-[#E7B260] bg-clip-text text-transparent drop-shadow-lg tracking-widest cursor-pointer ${fadeProp}`}
          style={{
            fontSize: "clamp(2.5rem, 8vw, 3rem)",
            whiteSpace: "nowrap",
            flexShrink: 0,
            userSelect: "none",
          }}
          title={paused ? "" : ""}
        >
          {scriptVariants[index]}
        </span>
      </div>

      <p className="text-[#E7C27D] text-sm sm:text-md mt-2 tracking-[0.2em] uppercase">
        Feel the Presence
      </p>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 cursor-pointer">
          <div className="flex flex-col items-center gap-3 animate-bounce">
            <p onClick={() =>
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            })} className="text-xs text-stone-400 tracking-[0.3em] uppercase">
              Scroll
            </p>
            <div className="w-px h-12 bg-gradient-to-b from-stone-400 to-transparent"></div>
          </div>
        </div>
      <div
        className={`absolute bottom-30 transition-opacity duration-1000 ease-in-out ${
          showIndicator ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
      </div>

      <style jsx>{`
        .fade-in {
          opacity: 1;
          transition: opacity 0.5s ease-in;
        }
        .fade-out {
          opacity: 0;
          transition: opacity 0.5s ease-out;
        }
      `}</style>
    </section>
  );
}
