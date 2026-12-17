'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

// Import your background image
import heroBg4 from "../../../assets/water/moment2.png"; // Update path

export default function HeroPanel4() {
  return (
    <div className="w-screen h-full relative overflow-hidden flex items-center justify-center">
      
      {/* Background Image with Opacity */}
      <div className="absolute inset-0 w-full h-full ">
        <Image
          src={heroBg4}
          alt="Climather Background"
          fill
          className="object-cover opacity-40 " // Adjust opacity here (40%)
          priority
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content - Centered */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8">
        
        {/* CLIMATHER Text */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="libertinus-sans-regular text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[120px] font-light tracking-widest text-white"
        >
           <span className="inline-block align-center text-[1.2em] leading-none">
            C
          </span>LIMATHER
        </motion.h1>

        {/* Subtle Divider */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-0.5 bg-linear-to-r from-white/20 via-white/60 to-white/20 rounded-full my-4 sm:my-6"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/60 text-sm font-light tracking-[0.3em] uppercase"
        >
          Together We Live
        </motion.p>

      </div>
    </div>
  );
}