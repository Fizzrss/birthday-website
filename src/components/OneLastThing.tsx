"use client";

import { motion } from "framer-motion";
import { ArrowUp, Heart, Sparkles } from "lucide-react";
import { BIRTHDAY_DATA } from "@/data/birthday";
import { scrollToSection } from "@/lib/utils";
import {
  FloatingBalloon,
  FloatingHeart,
  FloatingSparkle,
} from "@/components/ui/FloatingDecorations";

export function OneLastThing() {
  return (
    <section
      id="closing"
      className="relative py-16 sm:py-24 px-4 bg-[#97CFFB] border-t-[3px] border-[#2B2125] overflow-hidden"
    >
      {/* Playful Balloons, Stars & Hearts */}
      <FloatingBalloon
        color="#C63919"
        className="hidden sm:block absolute top-8 left-6 md:left-14 w-14"
        delay={0.1}
      />
      <FloatingBalloon
        color="#D29B1D"
        className="hidden sm:block absolute top-10 right-6 md:right-14 w-14"
        delay={0.7}
        duration={4.6}
      />
      <FloatingSparkle
        color="#F2F9F6"
        size={34}
        className="hidden md:block absolute bottom-14 left-16"
        delay={0.4}
      />
      <FloatingHeart
        color="#C63919"
        size={32}
        className="hidden md:block absolute bottom-16 right-16"
        delay={0.8}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto max-w-3xl bg-[#F2F9F6] rounded-[2.5rem] border-[3px] border-[#2B2125] shadow-[0_10px_0_#2B2125] p-8 sm:p-12 text-center"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D29B1D] text-[#2B2125] text-xs sm:text-sm font-extrabold uppercase tracking-wider border-2 border-[#2B2125] shadow-[0_3px_0_#2B2125] mb-5">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          One Last Thing
        </span>

        <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#2B2125] leading-tight">
          Happy Birthday Once Again!
        </h2>

        <p className="mt-4 max-w-xl mx-auto text-base sm:text-lg font-semibold text-[#2B2125]/85 leading-relaxed">
          {BIRTHDAY_DATA.footerMessage}
        </p>

        {/* Cute Heart & Star Row */}
        <div
          aria-hidden="true"
          className="mt-6 flex items-center justify-center gap-3"
        >
          <span className="w-9 h-9 rounded-full bg-[#97CFFB] border-2 border-[#2B2125] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#1266C3]" />
          </span>
          <span className="w-11 h-11 rounded-full bg-[#C63919] border-2 border-[#2B2125] flex items-center justify-center">
            <Heart className="w-5 h-5 text-[#F2F9F6] fill-[#F2F9F6]" />
          </span>
          <span className="w-9 h-9 rounded-full bg-[#D29B1D] border-2 border-[#2B2125] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#2B2125]" />
          </span>
        </div>

        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          whileTap={{ y: 2 }}
          onClick={() => scrollToSection("home")}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1266C3] text-[#F2F9F6] font-display font-bold text-sm sm:text-base border-2 border-[#2B2125] shadow-[0_4px_0_#2B2125] hover:bg-[#0f57a8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3]"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
          Replay From Top
        </motion.button>
      </motion.div>
    </section>
  );
}
