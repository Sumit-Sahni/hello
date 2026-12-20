"use client";

import { motion } from "framer-motion";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const easeInOutQuint = [0.83, 0, 0.17, 1] as const;

export default function HeroPanel1() {
  return (
    <div className="relative min-h-screen w-full bg-white flex items-center justify-center px-6 overflow-hidden">
      {/* Ambient depth orbs — very slow breathe, no pop */}
      <motion.div
        className="pointer-events-none absolute -top-40 -left-40 w-136 h-136 rounded-full bg-[#003566]/3 blur-3xl"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3.2, ease: easeInOutQuint }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-48 -right-32 w-152 h-152 rounded-full bg-[#003566]/4 blur-3xl"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3.2, delay: 0.3, ease: easeInOutQuint }}
      />

      {/* Thin expanding ring — liquid ripple, slow and restrained */}
      {[0, 1].map((i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute rounded-full border border-[#003566]/[0.07] w-250 h-250"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{
            scale: [0.4, 1, 1.3],
            opacity: [0, 0.35, 0],
          }}
          transition={{
            duration: 8,
            delay: 1.2 + i * 3.5,
            repeat: Infinity,
            ease: easeInOutQuint,
          }}
        />
      ))}

      <div className="relative flex flex-col items-center justify-center text-center gap-4 sm:gap-6 -translate-y-30 sm:translate-y-0">
        {/* "From the House of" — minimal scale drift, long ease, no snap */}
        <motion.span
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 0.2, ease: easeInOutQuint }}
          className="text-[10px] sm:text-xs md:text-sm tracking-[0.45em] uppercase font-light text-[#003566]"
        >
          From the House of
        </motion.span>

        {/* Brand — barely-there scale settle, long duration */}
        <motion.h1
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, delay: 0.45, ease: easeInOutQuint }}
          className="libertinus-sans-regular text-center font-light
  leading-[0.9] tracking-[-0.04em]
  text-[#003566] text-5xl
  sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
        >
          <span className="inline-block text-[1.25em] font-normal">C</span>
          <span className="font-light">LIMATHER</span>

          {/* DRINKS — gentle settle, no overshoot */}
          <motion.span
            className="block mt-3 text-[0.35em] font-medium
  tracking-[0.35em] uppercase origin-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, delay: 1.4, ease: easeInOutQuint }}
          >
            DRINKS
          </motion.span>
        </motion.h1>

        {/* "Together We Live" — mirrors the first line */}
        <motion.span
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 1.8, ease: easeInOutQuint }}
          className="text-[9px] sm:text-[10px] md:text-xs tracking-[0.35em] uppercase font-light text-[#003566]"
        >
          Together We Live
        </motion.span>
      </div>
    </div>
  );
}
