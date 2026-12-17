"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";

// Import your bottle image
import bottleImg from "../../../assets/water/final2.png"; // Update path

export default function HeroPanel5() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Starts when section top hits viewport top, ends when section bottom hits viewport top
    offset: ["start start", "end start"],
  });

  // Text moves from right to left as user scrolls
  const textX = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  // Bottle: appears in view, scales up slowly as you scroll, then fades out
  const bottleScale = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1.35, 1.6]);
  const bottleOpacity = useTransform(
    scrollYProgress,
    [0, 0.75, 1],
    [1, 1, 0]
  );
  const bottleY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen relative overflow-hidden flex items-center justify-center bg-white libertinus-sans-regular"
    >
      {/* Background - Scrolling text with white faded edges */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        {/* Left Fade - Premium White */}
        <div className="absolute left-0 top-0 w-32 sm:w-48 md:w-64 lg:w-80 h-full bg-linear-to-r from-white via-white/90 to-transparent z-10" />

        {/* Right Fade - Premium White */}
        <div className="absolute right-0 top-0 w-32 sm:w-48 md:w-64 lg:w-80 h-full bg-linear-to-l from-white via-white/90 to-transparent z-10" />

        {/* Scrolling Text */}
        {/* <motion.div
          style={{ x: textX }}
          className="flex items-center justify-center gap-12 sm:gap-16 md:gap-20 lg:gap-24 xl:gap-32 whitespace-nowrap"
        >
          {Array.from({ length: 30 }).map((_, index) => (
            <span
              key={index}
              className="
                text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl
                font-light select-none
                bg-clip-text text-transparent
                bg-gradient-to-r from-[#8A8F98] via-[#E6E9EF] to-[#8A8F98]
                bg-[length:200%_auto]
                animate-gradient-x
              "
            >
              CLIMATHER
            </span>
          ))}
        </motion.div> */}
      </div>

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-linear-to-t from-white/30 via-transparent to-white/30" />

      {/* Center - Bottle Image: appears when in view, scales up on scroll, fades out */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{
          scale: bottleScale,
          opacity: bottleOpacity,
          y: bottleY,
        }}
        className="relative z-20 w-full max-w-70 sm:max-w-85 md:max-w-100 lg:max-w-115 xl:max-w-130"
      >
        <div className="relative w-full aspect-3/4 flex items-center justify-center">
          <Image
            src={bottleImg}
            alt="Climather Bottle"
            className="w-full h-full object-contain drop-shadow-2xl"
            priority
          />
        </div>
      </motion.div>
    </div>
  );
}