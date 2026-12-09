// 'use client';

// import { motion } from 'framer-motion';

// export default function HeroVisual() {
//   return (
//     <motion.div 
//       initial={{ opacity: 0, x: 30 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.6, delay: 0.1 }}
//       className="flex-1 flex items-center justify-center"
//     >
//       <div className="relative">
//         {/* Product Image Placeholder */}
//         <div className="w-[300px] h-[500px] md:w-[400px] md:h-[600px] bg-gradient-to-b from-gray-50 to-white rounded-[40px] shadow-[0_20px_80px_-20px_rgba(0,0,0,0.15)] border border-gray-100 flex items-center justify-center flex-col">
//           {/* Water Drop Icon */}
//           <svg className="w-24 h-24 text-teal-500/20" viewBox="0 0 24 24" fill="none">
//             <path d="M12 2C12 2 6 10 6 15C6 19 8.5 22 12 22C15.5 22 18 19 18 15C18 10 12 2 12 2Z" stroke="currentColor" strokeWidth="0.5"/>
//             <path d="M12 7C12 7 10 11 10 14C10 15.5 11 17 12 17C13 17 14 15.5 14 14C14 11 12 7 12 7Z" fill="currentColor" fillOpacity="0.3"/>
//           </svg>
//           <p className="text-gray-300 text-sm font-light mt-4">YOUR PRODUCT IMAGE</p>
//           <p className="text-gray-200 text-xs">Replace with bottle shot</p>
//         </div>

//         {/* Floating Badge - Like Red Bull's energy stats */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5 }}
//           className="absolute -bottom-6 -right-6 bg-white shadow-lg border border-gray-100 px-6 py-4 rounded-2xl"
//         >
//           <p className="text-sm">
//             <span className="text-gray-900 font-semibold">100%</span>
//             <span className="text-gray-400 ml-1">Pure</span>
//             <span className="text-gray-300 mx-2">•</span>
//             <span className="text-gray-400">pH 7.4</span>
//           </p>
//         </motion.div>
//       </div>
//     </motion.div>
//   );
// }