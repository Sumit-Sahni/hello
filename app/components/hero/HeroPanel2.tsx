'use client';

import { motion } from 'framer-motion';

export default function HeroPanel2() {
  return (
    <div className="w-screen h-full bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 flex items-center justify-center px-4 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28 lg:px-16 lg:py-32 xl:px-24 xl:py-36">
  <div className="max-w-4xl w-full flex flex-col items-center text-center">
    {/* Badge */}
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="inline-block px-4 py-1.5 sm:px-5 bg-white/5 backdrop-blur-sm border border-white/10 text-emerald-200/80 text-[10px] sm:text-xs tracking-[0.25em] uppercase font-light rounded-full mb-6 sm:mb-8"
    >
      From the House of Climather
    </motion.span>

    {/* Main Heading */}
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tight text-white leading-[1.05]"
    >
      <span className="libertinus-sans-regular">CLIMATHER DRINKS</span>

      <span className="mt-3 block text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-teal-200 to-emerald-100 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl tracking-[0.2em] uppercase">
        Sparkling Water
      </span>
    </motion.h1>

    {/* Divider */}
    <motion.div
      initial={{ opacity: 0, width: 0 }}
      animate={{ opacity: 1, width: "80px" }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="h-0.5 bg-gradient-to-r from-emerald-400/30 via-emerald-200/50 to-emerald-400/30 rounded-full my-6 sm:my-8"
    />

    {/* Tagline */}
    <motion.p
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="text-emerald-100/80 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-md mx-auto"
    >
      Rise to the occasion.

      <span className="mt-2 block text-emerald-200/60 text-sm sm:text-base md:text-lg font-thin">
        Fine bubbles. A clean finish. Nothing you do not need.
      </span>
    </motion.p>

    {/* Three Pillars */}
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6 md:gap-8 mt-10 sm:mt-12 w-full max-w-2xl"
    >
      {[
        {
          title: "Crafted in Bengaluru",
          text: "Made close to the people who pour it.",
        },
        {
          title: "Made for the Glass",
          text: "Built for bars, tables and long evenings.",
        },
        {
          title: "Just the Essentials",
          text: "Zero sugar. Zero calories.",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="flex flex-col items-center gap-1.5 px-2"
        >
          <p className="text-emerald-200/80 text-[10px] sm:text-xs tracking-[0.2em] uppercase font-light">
            {item.title}
          </p>

          <p className="text-emerald-100/50 text-xs sm:text-sm font-light leading-relaxed">
            {item.text}
          </p>
        </div>
      ))}
    </motion.div>

    {/* CTA */}
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="mt-10 sm:mt-12"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-7 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 border border-white/20 text-white font-light tracking-wider text-xs sm:text-sm uppercase rounded-full hover:bg-white/5 transition-all backdrop-blur-sm"
      >
        Discover Climather
      </motion.button>
    </motion.div>

    {/* Brand Statement */}
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="mt-10 sm:mt-14 text-white/40 text-[10px] sm:text-xs tracking-[0.25em] uppercase font-light max-w-md leading-relaxed"
    >
      Sparkling water is where we begin. The House of Climather is just
      getting started.
    </motion.p>
  </div>
</div>
  );
}