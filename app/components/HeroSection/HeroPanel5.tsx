"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";

// Import your bottle image
import bottleImg from "../../../assets/water/magnific_premium-slim-aluminium-beverage-can_dtRlZSbXSL-Photoroom.png"; // Update path

export default function HeroPanel5() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Text moves from right to left as user scrolls
  const textX = useTransform(scrollYProgress, [0, 20], ["0%", "-100%"]);

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen relative overflow-hidden flex items-center justify-center bg-white viga-regular"
    >
      {/* Background - Scrolling text with white faded edges */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        {/* Left Fade - Premium White */}
        <div className="absolute left-0 top-0 w-32 sm:w-48 md:w-64 lg:w-80 h-full bg-gradient-to-r from-white via-white/90 to-transparent z-10" />

        {/* Right Fade - Premium White */}
        <div className="absolute right-0 top-0 w-32 sm:w-48 md:w-64 lg:w-80 h-full bg-gradient-to-l from-white via-white/90 to-transparent z-10" />

        {/* Scrolling Text - Royal Blue */}
        <motion.div
          style={{ x: textX }}
          className="flex items-center justify-center gap-12 sm:gap-16 md:gap-20 lg:gap-24 xl:gap-32 whitespace-nowrap"
        >
          {Array.from({ length: 30 }).map((_, index) => (
            <span
              key={index}
              className=" text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-[0.15em] text-black select-none"
            >
            CLIMATHER DRINKS
            </span>
          ))}
        </motion.div>
      </div>

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/30" />

      {/* Center - Bottle Image (ALWAYS IN FRONT with z-index) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 w-full max-w-[280px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[460px] xl:max-w-[520px]"
      >
        <div className="relative w-full aspect-[3/4] flex items-center justify-center">
          <Image
            src={bottleImg}
            alt="Climather Bottle"
            className="w-full h-full object-contain drop-shadow-2xl scale-[1.8]"
            priority
          />
        </div>
      </motion.div>
    </div>
  );
}
