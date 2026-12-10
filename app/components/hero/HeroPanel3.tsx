// 'use client';

// import { motion } from 'framer-motion';

// export default function HeroPanel3() {
//   return (
//     <div className="w-screen h-full bg-gradient-to-br from-slate-950 via-blue-900 to-cyan-800  flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 pt-24 md:pt-28">
//       <div className="max-w-4xl w-full flex flex-col items-center text-center">
        
//         {/* Badge */}
//         <span className="inline-block px-5 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 text-rose-200/40 text-[10px] xs:text-xs tracking-[0.25em] uppercase font-light rounded-full mb-6 sm:mb-8">
//           Since 2024
//         </span>

//         {/* Main Heading */}
//         <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tight text-white leading-[1.05]">
//           <span className="font-thin">The Art of</span>
//           <br />
//           <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-red-200 to-rose-100">
//             Hydration
//           </span>
//         </h1>

//         {/* Divider */}
//         <div className="h-0.5 bg-gradient-to-r from-rose-400/30 via-red-400/50 to-rose-400/30 rounded-full w-[80px] my-6 sm:my-8" />

//         {/* Tagline */}
//         <p className="text-rose-200/50 text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed max-w-md mx-auto">
//           Where nature meets elegance.
//           <span className="block text-rose-200/20 text-sm sm:text-base md:text-lg font-thin mt-1">
//             Every drop tells a story.
//           </span>
//         </p>

//         {/* Product Details */}
//         <div className="space-y-1.5 mt-6 sm:mt-8">
//           <p className="text-rose-300/25 text-[10px] sm:text-xs tracking-[0.2em] uppercase font-light">
//             Crafted with intention
//           </p>
//           <p className="text-rose-300/15 text-[8px] sm:text-[10px] tracking-wider">
//             FROM THE FINEST SPRINGS • NATURALLY BALANCED • PURELY REFRESHING
//           </p>
//         </div>

//         {/* CTA Buttons */}
//         <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10">
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="cursor-pointer px-8 sm:px-10 md:px-12 py-3 sm:py-3.5 md:py-4 bg-white text-red-900 font-medium tracking-wider text-xs sm:text-sm uppercase rounded-full hover:bg-rose-50 transition-all shadow-lg hover:shadow-xl shadow-red-900/20"
//           >
//             Discover the Taste
//           </motion.button>
//         </div>

//         {/* Scroll Indicator */}
//         <div className="mt-10 sm:mt-12">
//           <p className="text-rose-300/20 text-xs sm:text-sm font-light tracking-wider animate-bounce">
//             ↓ Continue the journey
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }