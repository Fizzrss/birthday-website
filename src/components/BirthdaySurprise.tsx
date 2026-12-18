"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { PartyPopper, Sparkles, Wand2 } from "lucide-react";
import { BIRTHDAY_DATA } from "@/data/birthday";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BirthdaySurprise() {
  const [wishMade, setWishMade] = useState(false);

  const fireCelebrationConfetti = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const palette = ["#97CFFB", "#D29B1D", "#C63919", "#1266C3", "#5899AF"];

    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.65 },
      colors: palette,
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.7 },
        colors: palette,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.7 },
        colors: palette,
      });
    }, 220);
  };

  const handleMakeWish = () => {
    setWishMade(true);
    fireCelebrationConfetti();
  };

  return (
    <section
      id="surprise"
      className="relative py-16 sm:py-24 px-4 bg-[#F2F9F6]"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          badge="Birthday Wish"
          title={BIRTHDAY_DATA.surpriseTitle}
          subtitle={BIRTHDAY_DATA.surpriseSubtitle}
          badgeColor="bg-[#D29B1D]"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className={`mx-auto max-w-2xl rounded-[2.25rem] border-[3px] border-[#2B2125] shadow-[0_8px_0_#2B2125] p-6 sm:p-10 text-center transition-colors duration-500 ${
            wishMade ? "bg-[#97CFFB]" : "bg-white"
          }`}
        >
          {/* Interactive Cake with Candles */}
          <motion.div
            animate={
              wishMade
                ? { scale: [1, 1.06, 1], rotate: [0, -2, 2, 0] }
                : { y: [0, -4, 0] }
            }
            transition={
              wishMade
                ? { duration: 0.6 }
                : { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
            }
            className="mx-auto max-w-[230px]"
          >
            <svg
              viewBox="0 0 240 210"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
              role="img"
              aria-label={
                wishMade
                  ? "Kue ulang tahun dengan lilin yang sudah ditiup"
                  : "Kue ulang tahun dengan lilin menyala"
              }
            >
              {/* Plate */}
              <ellipse
                cx="120"
                cy="188"
                rx="96"
                ry="14"
                fill="#F2F9F6"
                stroke="#2B2125"
                strokeWidth="3.5"
              />
              {/* Cake Base */}
              <rect
                x="44"
                y="114"
                width="152"
                height="70"
                rx="20"
                fill="#D29B1D"
                stroke="#2B2125"
                strokeWidth="3.5"
              />
              {/* Frosting */}
              <path
                d="M44 132C44 122 52 114 62 114H178C188 114 196 122 196 132V140C188 140 184 152 175 152C166 152 162 138 153 138C144 138 140 154 130 154C120 154 116 138 106 138C96 138 92 152 83 152C74 152 70 140 62 140C54 140 49 144 44 140V132Z"
                fill="#FFFFFF"
                stroke="#2B2125"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Sprinkles */}
              <circle cx="74" cy="166" r="4" fill="#C63919" />
              <circle cx="104" cy="171" r="4" fill="#1266C3" />
              <circle cx="138" cy="166" r="4" fill="#F2F9F6" />
              <circle cx="168" cy="170" r="4" fill="#C63919" />

              {/* Three Candles */}
              <rect
                x="78"
                y="74"
                width="12"
                height="40"
                rx="5"
                fill="#C63919"
                stroke="#2B2125"
                strokeWidth="3"
              />
              <rect
                x="114"
                y="64"
                width="12"
                height="50"
                rx="5"
                fill="#1266C3"
                stroke="#2B2125"
                strokeWidth="3"
              />
              <rect
                x="150"
                y="74"
                width="12"
                height="40"
                rx="5"
                fill="#5899AF"
                stroke="#2B2125"
                strokeWidth="3"
              />

              {/* Flames or Puff */}
              {!wishMade ? (
                <>
                  <motion.path
                    d="M84 48C84 48 92 58 92 64C92 68.4 88.4 72 84 72C79.6 72 76 68.4 76 64C76 58 84 48 84 48Z"
                    fill="#D29B1D"
                    stroke="#2B2125"
                    strokeWidth="2.5"
                    animate={{ scaleY: [1, 1.15, 0.94, 1] }}
                    transition={{ duration: 1.3, repeat: Infinity }}
                    style={{ transformOrigin: "84px 70px" }}
                  />
                  <motion.path
                    d="M120 36C120 36 128 47 128 54C128 58.4 124.4 62 120 62C115.6 62 112 58.4 112 54C112 47 120 36 120 36Z"
                    fill="#D29B1D"
                    stroke="#2B2125"
                    strokeWidth="2.5"
                    animate={{ scaleY: [1, 1.18, 0.92, 1] }}
                    transition={{ duration: 1.1, repeat: Infinity, delay: 0.2 }}
                    style={{ transformOrigin: "120px 60px" }}
                  />
                  <motion.path
                    d="M156 48C156 48 164 58 164 64C164 68.4 160.4 72 156 72C151.6 72 148 68.4 148 64C148 58 156 48 156 48Z"
                    fill="#D29B1D"
                    stroke="#2B2125"
                    strokeWidth="2.5"
                    animate={{ scaleY: [1, 1.14, 0.95, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: 0.4 }}
                    style={{ transformOrigin: "156px 70px" }}
                  />
                </>
              ) : (
                <motion.g
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <path
                    d="M84 58C80 52 88 46 84 40"
                    stroke="#2B2125"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M120 48C116 41 124 35 120 28"
                    stroke="#2B2125"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M156 58C152 52 160 46 156 40"
                    stroke="#2B2125"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </motion.g>
              )}
            </svg>
          </motion.div>

          {/* Dynamic Content */}
          <AnimatePresence mode="wait">
            {!wishMade ? (
              <motion.div
                key="wish-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4"
              >
                <p className="text-base sm:text-lg font-bold text-[#2B2125]/85 max-w-md mx-auto">
                  Klik tombol di bawah untuk meniup lilin dan membuka kejutan
                  ulang tahunmu!
                </p>

                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ y: 2 }}
                  onClick={handleMakeWish}
                  className="mt-6 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#C63919] text-[#F2F9F6] font-display font-bold text-lg border-[2.5px] border-[#2B2125] shadow-[0_5px_0_#2B2125] hover:bg-[#b23215] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3]"
                >
                  <Wand2 className="w-5 h-5" aria-hidden="true" />
                  {BIRTHDAY_DATA.surpriseCta}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="wish-revealed"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-5 bg-[#F2F9F6] rounded-3xl border-[2.5px] border-[#2B2125] p-5 sm:p-7"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D29B1D] border-2 border-[#2B2125] text-xs sm:text-sm font-extrabold text-[#2B2125] mb-3">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Surprise Unlocked!
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1266C3]">
                  {BIRTHDAY_DATA.surpriseRevealedTitle}
                </h3>

                <p className="mt-3 text-base sm:text-lg font-semibold text-[#2B2125] leading-relaxed">
                  {BIRTHDAY_DATA.surpriseMessage}
                </p>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2 }}
                  onClick={fireCelebrationConfetti}
                  className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1266C3] text-[#F2F9F6] font-display font-bold text-sm sm:text-base border-2 border-[#2B2125] shadow-[0_4px_0_#2B2125] hover:bg-[#0f57a8] transition-colors cursor-pointer"
                >
                  <PartyPopper className="w-4 h-4" aria-hidden="true" />
                  Rayakan Lagi!
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
