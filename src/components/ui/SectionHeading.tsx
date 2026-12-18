"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface SectionHeadingProps {
  badge: string;
  title: string;
  subtitle?: string;
  badgeColor?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  badgeColor = "bg-[#97CFFB]",
  align = "center",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center"
      ? "items-center text-center mx-auto"
      : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col max-w-2xl ${alignClasses} mb-10 md:mb-14`}
    >
      <span
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wider uppercase text-[#2B2125] border-2 border-[#2B2125] shadow-[0_3px_0_#2B2125] mb-4 ${badgeColor}`}
      >
        <Sparkles className="w-3.5 h-3.5 text-[#C63919]" aria-hidden="true" />
        {badge}
      </span>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2125] leading-tight tracking-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-[#2B2125]/80 font-semibold leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
