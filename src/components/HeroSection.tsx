"use client";

import { motion } from "framer-motion";
import { Music, PartyPopper, Pause, Sparkles } from "lucide-react";
import { BIRTHDAY_DATA } from "@/data/birthday";
import {
  FloatingBalloon,
  FloatingHeart,
  FloatingSparkle,
  HeroCakeIllustration,
} from "@/components/ui/FloatingDecorations";

interface HeroSectionProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  onCelebrate: () => void;
}

export function HeroSection({
  isPlaying,
  onToggleMusic,
  onCelebrate,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 px-4"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Expressive Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10"
          >
            {/* Badge */}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D29B1D] text-[#2B2125] text-xs sm:text-sm font-extrabold tracking-wider uppercase border-[2.5px] border-[#2B2125] shadow-[0_4px_0_#2B2125] mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#2B2125]" aria-hidden="true" />
              {BIRTHDAY_DATA.heroBadge}
            </motion.span>

            {/* Big Headline */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-[#2B2125] leading-[1.03] tracking-tight">
              {BIRTHDAY_DATA.heroHeadline}
            </h1>

            {/* Recipient Name Sticker */}
            <motion.div
              initial={{ opacity: 0, rotate: -4, scale: 0.92 }}
              animate={{ opacity: 1, rotate: -2, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="mt-4 inline-flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-[#97CFFB] border-[2.5px] border-[#2B2125] shadow-[0_5px_0_#2B2125]"
            >
              <span className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#1266C3]">
                {BIRTHDAY_DATA.recipientName}!
              </span>
              <span
                aria-hidden="true"
                className="w-3.5 h-3.5 rounded-full bg-[#C63919] border-2 border-[#2B2125]"
              />
            </motion.div>

            {/* Subtitle */}
            <p className="mt-6 max-w-xl text-base sm:text-lg md:text-xl font-semibold text-[#2B2125]/85 leading-relaxed">
              {BIRTHDAY_DATA.heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ y: 2 }}
                onClick={onCelebrate}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#C63919] text-[#F2F9F6] font-display font-bold text-base sm:text-lg border-[2.5px] border-[#2B2125] shadow-[0_5px_0_#2B2125] hover:bg-[#b23215] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3]"
              >
                <PartyPopper className="w-5 h-5" aria-hidden="true" />
                {BIRTHDAY_DATA.heroPrimaryCta}
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ y: 2 }}
                onClick={onToggleMusic}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-[#F2F9F6] text-[#2B2125] font-display font-bold text-base sm:text-lg border-[2.5px] border-[#2B2125] shadow-[0_5px_0_#2B2125] hover:bg-[#97CFFB]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 text-[#1266C3]" aria-hidden="true" />
                    Pause Music
                  </>
                ) : (
                  <>
                    <Music className="w-5 h-5 text-[#1266C3]" aria-hidden="true" />
                    {BIRTHDAY_DATA.heroMusicCta}
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Playful Illustration Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md bg-[#97CFFB] rounded-[2.5rem] border-[3px] border-[#2B2125] shadow-[0_10px_0_#2B2125] p-8 sm:p-10">
              {/* Floating Decorations around the stage */}
              <FloatingBalloon
                color="#C63919"
                className="absolute -top-10 -left-4 sm:-left-6 w-14 sm:w-16"
                delay={0}
              />
              <FloatingBalloon
                color="#D29B1D"
                className="absolute -top-8 -right-3 sm:-right-5 w-12 sm:w-14"
                delay={0.8}
                duration={4.5}
              />
              <FloatingSparkle
                color="#F2F9F6"
                size={34}
                className="absolute top-6 right-8"
                delay={0.3}
              />
              <FloatingHeart
                color="#C63919"
                size={28}
                className="absolute bottom-6 left-6"
                delay={0.6}
              />
              <FloatingSparkle
                color="#D29B1D"
                size={26}
                className="absolute bottom-8 right-7"
                delay={1}
              />

              {/* Main Cake Illustration */}
              <div className="relative z-10 mx-auto max-w-[260px] py-2">
                <HeroCakeIllustration />
              </div>

              {/* Cute Sticker Pill */}
              <div className="mt-4 mx-auto w-fit px-4 py-1.5 rounded-full bg-[#F2F9F6] border-2 border-[#2B2125] text-xs sm:text-sm font-extrabold text-[#2B2125]">
                Make today unforgettable!
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
