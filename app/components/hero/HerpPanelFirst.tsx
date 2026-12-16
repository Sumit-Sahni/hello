"use client";

import { motion } from "framer-motion";

export default function HeroPanel1() {
  return (
    <div className="min-h-svh w-full bg-white flex flex-col items-center justify-start px-6 pt-[30vh] sm:justify-center sm:pt-0">
      <div className="flex flex-col items-center justify-center text-center gap-4 sm:gap-6">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[10px] sm:text-xs md:text-sm tracking-[0.45em] uppercase font-light text-[#003566]"
        >
          From the House of
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="libertinus-sans-regular text-center font-light
  leading-[0.9] tracking-[-0.04em]
  text-[#003566] text-5xl
  sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
        >
          <span className="inline-block text-[1.25em] font-normal">C</span>
          <span className="font-light">LIMATHER</span>
          <span
            className="block mt-3 text-[0.35em] font-medium
  tracking-[0.35em] uppercase"
          >
            DRINKS
          </span>
        </motion.h1>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[9px] sm:text-[10px] md:text-xs tracking-[0.35em] uppercase font-light text-[#003566]"
        >
          Together We Live
        </motion.span>
      </div>
    </div>
  );
}