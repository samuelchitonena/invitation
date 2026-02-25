// // "use client";

// // import { motion } from "framer-motion";
// // import { useState } from "react";

// // export default function DateCard() {
// //   const [sparkles, setSparkles] = useState(0);

// //   const triggerSparkle = () => setSparkles((prev) => prev + 1);

// //   return (
// //     <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-100 flex items-center justify-center p-6 overflow-hidden">
// //       {/* Floating background hearts & stars – subtle animation */}
// //       <div className="absolute inset-0 pointer-events-none">
// //         {[...Array(12)].map((_, i) => (
// //           <motion.div
// //             key={i}
// //             className="absolute text-3xl opacity-40"
// //             initial={{ y: "100vh", x: Math.random() * 100 + "vw" }}
// //             animate={{
// //               y: "-10vh",
// //               transition: {
// //                 duration: 12 + Math.random() * 8,
// //                 repeat: Infinity,
// //                 delay: i * 0.8,
// //                 ease: "linear",
// //               },
// //             }}
// //             style={{ left: `${Math.random() * 90}%` }}
// //           >
// //             {Math.random() > 0.5 ? "❤️" : "✨"}
// //           </motion.div>
// //         ))}
// //       </div>

// //       <motion.div
// //         initial={{ opacity: 0, scale: 0.7, y: 60 }}
// //         animate={{ opacity: 1, scale: 1, y: 0 }}
// //         transition={{ duration: 1.2, ease: "easeOut" }}
// //         className="relative max-w-lg w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-pink-200/50"
// //       >
// //         {/* Decorative top wave */}
// //         <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-pink-400 to-transparent opacity-30" />

// //         <div className="p-10 md:p-12 relative z-10 text-center">
// //           <motion.h1
// //             initial={{ y: -30, opacity: 0 }}
// //             animate={{ y: 0, opacity: 1 }}
// //             transition={{ delay: 0.4, duration: 0.9 }}
// //             className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-purple-500 to-pink-500 mb-4 font-serif"
// //           >
// //             Hey cutie 💕
// //           </motion.h1>

// //           <motion.p
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             transition={{ delay: 0.8, duration: 1 }}
// //             className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed font-medium"
// //           >
// //             Just a tiny heads-up from your secret admirer…
// //           </motion.p>

// //           <div className="space-y-6 mb-12">
// //             <InfoLine delay={1.0} emoji="📅">
// //               <span className="font-bold text-rose-600">This Friday</span> — 7:30 PM
// //             </InfoLine>
// //             <InfoLine delay={1.1} emoji="📍">
// //               That cute rooftop spot with fairy lights (you know the one 🌃)
// //             </InfoLine>
// //             <InfoLine delay={1.2} emoji="🍕">
// //               Pizza + dessert waffles + maybe a milkshake to share? 🍦
// //             </InfoLine>
// //             <InfoLine delay={1.3} emoji="🎶">
// //               I'll bring the playlist… you bring that smile 😏
// //             </InfoLine>
// //           </div>

// //           <motion.div
// //             whileHover={{ scale: 1.05, rotate: 2 }}
// //             whileTap={{ scale: 0.96 }}
// //             onClick={triggerSparkle}
// //             className="inline-block cursor-pointer bg-gradient-to-r from-rose-400 to-purple-500 text-white font-bold text-xl px-12 py-5 rounded-full shadow-lg mt-6 relative overflow-hidden group"
// //           >
// //             Got it? I'm already excited! 🫶
// //             <motion.span
// //               key={sparkles}
// //               initial={{ scale: 0, opacity: 0 }}
// //               animate={{ scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
// //               transition={{ duration: 0.7 }}
// //               className="absolute inset-0 flex items-center justify-center pointer-events-none text-4xl"
// //             >
// //               ✨
// //             </motion.span>
// //           </motion.div>

// //           <p className="mt-10 text-sm text-gray-500 italic">
// //             No pressure… just thought you'd like to know you're wanted there 💫
// //           </p>
// //         </div>
// //       </motion.div>
// //     </main>
// //   );
// // }

// // function InfoLine({
// //   children,
// //   emoji,
// //   delay,
// // }: {
// //   children: React.ReactNode;
// //   emoji: string;
// //   delay: number;
// // }) {
// //   return (
// //     <motion.div
// //       initial={{ x: -40, opacity: 0 }}
// //       animate={{ x: 0, opacity: 1 }}
// //       transition={{ delay, duration: 0.7 }}
// //       className="flex items-center justify-center gap-4 text-lg md:text-xl text-gray-800"
// //     >
// //       <span className="text-3xl">{emoji}</span>
// //       {children}
// //     </motion.div>
// //   );
// // }

// "use client";

// import { motion } from "framer-motion";
// import { useState } from "react";

// export default function DateCard() {
//   const [sparkles, setSparkles] = useState(0);
// const [windowWidth, setWindowWidth] = useState(0);
//   const triggerSparkle = () => setSparkles((prev) => prev + 1);

//   return (
//     <main className="relative min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-100 flex items-center justify-center p-6 overflow-hidden">
      
//       {/* Floating romantic background */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         {[...Array(18)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute text-2xl opacity-40"
//             initial={{
//               y: "110vh",

// x: Math.random() * windowWidth,
//               rotate: 0,
//             }}
//             animate={{
//               y: "-10vh",
//               rotate: 360,
//             }}
//             transition={{
//               duration: 15 + Math.random() * 10,
//               repeat: Infinity,
//               delay: i * 0.6,
//               ease: "linear",
//             }}
//           >
//             {Math.random() > 0.5 ? "❤️" : "✨"}
//           </motion.div>
//         ))}
//       </div>

//       <motion.div
//         initial={{ opacity: 0, scale: 0.8, y: 60 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         transition={{ duration: 1.2, ease: "easeOut" }}
//         className="relative max-w-lg w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-pink-200/50"
//       >
//         {/* Soft glow top */}
//         <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-rose-400 to-transparent opacity-30 blur-xl" />

//         <div className="p-10 md:p-12 relative z-10 text-center">
          
//           <motion.h1
//             initial={{ y: -40, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.4, duration: 0.9 }}
//             className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-purple-500 to-pink-500 mb-6 font-serif"
//           >
//             Invitation Card 🍪💕
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8, duration: 1 }}
//             className="text-xl text-gray-700 mb-10 leading-relaxed"
//           >
//             It's gonna be a big event!
//           </motion.p>

//           <div className="space-y-6 mb-12">
//             <InfoLine delay={1.0} emoji="📅">
//               <span className="font-bold text-rose-600">
//                 Friday the 27th
//               </span>
//             </InfoLine>

//             <InfoLine delay={1.1} emoji="🕡">
//               18:30 — I will pick you up at 18:00
//             </InfoLine>

//             <InfoLine delay={1.2} emoji="📍">
//               <span className="font-semibold text-purple-600">
//                 464 Restaurant
//               </span>
//             </InfoLine>

//             <InfoLine delay={1.3} emoji="🌃">
//               Our Table is on the rooftop
//             </InfoLine>
//           </div>

          
//           <motion.button
//   whileHover={{ scale: 1.05 }}
//   whileTap={{ scale: 0.95 }}
//   onClick={() => window.print()}
//   className="relative inline-block bg-gradient-to-r from-purple-400 to-pink-500 text-white font-bold text-lg px-10 py-3 rounded-full shadow-md mt-4 overflow-hidden"
// >
//   Print Card 🖨️
// </motion.button>

         
//         </div>
//       </motion.div>
//     </main>
//   );
// }

// function InfoLine({
//   children,
//   emoji,
//   delay,
// }: {
//   children: React.ReactNode;
//   emoji: string;
//   delay: number;
// }) {
//   return (
//     <motion.div
//       initial={{ x: -40, opacity: 0 }}
//       animate={{ x: 0, opacity: 1 }}
//       transition={{ delay, duration: 0.7 }}
//       className="flex items-center justify-center gap-4 text-lg md:text-xl text-gray-800"
//     >
//       <span className="text-3xl">{emoji}</span>
//       {children}
//     </motion.div>
//   );
// }

"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function DateCard() {
  const [sparkles, setSparkles] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);

  const triggerSparkle = () => setSparkles((prev) => prev + 1);

  // Fix window SSR issue
  useEffect(() => {
    setWindowWidth(window.innerWidth);

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <main className="relative min-h-screen print:min-h-0 bg-gradient-to-br from-pink-50 via-purple-50 to-rose-100 flex items-center justify-center p-6 overflow-hidden print:overflow-visible">
      
      {/* Floating romantic background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden print:hidden">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-40"
            initial={{
              y: "110vh",
              x: Math.random() * windowWidth,
              rotate: 0,
            }}
            animate={{
              y: "-10vh",
              rotate: 360,
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "linear",
            }}
          >
            {Math.random() > 0.5 ? "❤️" : "✨"}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative max-w-lg w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl print:shadow-none overflow-hidden border border-pink-200/50"
      >
        {/* Soft glow top */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-rose-400 to-transparent opacity-30 blur-xl print:hidden" />

        <div className="p-10 md:p-12 relative z-10 text-center">
          
          <motion.h1
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-purple-500 to-pink-500 mb-6 font-serif"
          >
            Invitation Card 🍪💕
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xl text-gray-700 mb-10 leading-relaxed"
          >
            It's gonna be a big event!
          </motion.p>

          <div className="space-y-6 mb-12">
            <InfoLine delay={1.0} emoji="📅">
              <span className="font-bold text-rose-600">
                Friday the 27th
              </span>
            </InfoLine>

            <InfoLine delay={1.1} emoji="🕡">
              18:30 — I will pick you up at 18:00
            </InfoLine>

            <InfoLine delay={1.2} emoji="📍">
              <span className="font-semibold text-purple-600">
                464 Restaurant
              </span>
            </InfoLine>

            <InfoLine delay={1.3} emoji="🌃">
              Our Table is on the rooftop
            </InfoLine>
          </div>

          {/* See You Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={triggerSparkle}
            className="relative inline-block bg-gradient-to-r from-rose-400 to-purple-500 text-white font-bold text-xl px-12 py-5 rounded-full shadow-xl mt-4 overflow-hidden print:hidden"
          >
            See you then ❤️

            {/* Sparkle Burst */}
            <motion.span
              key={sparkles}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.8, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none text-4xl"
            >
              ✨
            </motion.span>
          </motion.button>

          {/* Print Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.print()}
            className="relative inline-block bg-gradient-to-r from-purple-400 to-pink-500 text-white font-bold text-lg px-10 py-3 rounded-full shadow-md mt-4 overflow-hidden print:hidden"
          >
            Print Card 🖨️
          </motion.button>

        </div>
      </motion.div>
    </main>
  );
}

function InfoLine({
  children,
  emoji,
  delay,
}: {
  children: React.ReactNode;
  emoji: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay, duration: 0.7 }}
      className="flex items-center justify-center gap-4 text-lg md:text-xl text-gray-800"
    >
      <span className="text-3xl">{emoji}</span>
      {children}
    </motion.div>
  );
}