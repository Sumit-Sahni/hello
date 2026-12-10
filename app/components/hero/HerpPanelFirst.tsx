"use client";

import { motion } from "framer-motion";

export default function HeroPanel1() {
  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center px-6">
      <div className="flex flex-col items-center justify-center text-center gap-4 sm:gap-6">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[10px] sm:text-xs md:text-sm tracking-[0.45em] uppercase font-light text-white"
        >
          From the House of
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="libertinus-sans-regular text-5xl font-light leading-none tracking-tight text-white text-center sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
        >
          <span className="inline-block align-center text-[1.2em] leading-none">
            C
          </span>
          <span className="align-baseline">LIMATHER DRINKS</span>
        </motion.h1>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[9px] sm:text-[10px] md:text-xs tracking-[0.35em] uppercase font-light text-white"
        >
          Together We Live
        </motion.span>
      </div>
    </div>
  );
}
