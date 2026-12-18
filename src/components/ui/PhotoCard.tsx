"use client";

import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import type { MemoryPhoto } from "@/data/birthday";

interface PhotoCardProps {
  photo: MemoryPhoto;
  index: number;
  onSelect: (photo: MemoryPhoto) => void;
}

const PIN_COLORS: Record<MemoryPhoto["pinColor"], string> = {
  coral: "bg-[#C63919]",
  yellow: "bg-[#D29B1D]",
  blue: "bg-[#1266C3]",
  ocean: "bg-[#5899AF]",
};

export function PhotoCard({ photo, index, onSelect }: PhotoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28, rotate: photo.rotation * 1.4 }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        rotate: 0,
        scale: 1.02,
        transition: { duration: 0.22 },
      }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onSelect(photo)}
        className="w-full text-left bg-white rounded-3xl p-3.5 sm:p-4 pb-5 border-[2.5px] border-[#2B2125] shadow-[0_6px_0_#2B2125] hover:shadow-[0_10px_0_#2B2125] transition-shadow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3] cursor-pointer"
        aria-label={`Lihat foto: ${photo.caption}`}
      >
        {/* Playful Push Pin */}
        <div
          aria-hidden="true"
          className={`w-6 h-6 rounded-full border-2 border-[#2B2125] ${PIN_COLORS[photo.pinColor]} mx-auto -mt-6 mb-2.5 shadow-[0_2px_0_#2B2125]`}
        />

        {/* Image Frame */}
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#2B2125] bg-[#F2F9F6]">
          <img
            src={photo.src}
            alt={photo.alt}
            loading={index < 2 ? "eager" : "lazy"}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          {/* Hover Zoom Badge */}
          <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-[#F2F9F6] text-[#2B2125] p-2 rounded-full border-2 border-[#2B2125] shadow-[0_2px_0_#2B2125]">
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
          </div>

          {/* Date Sticker */}
          <span className="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#97CFFB] text-[#2B2125] border-2 border-[#2B2125]">
            {photo.dateLabel}
          </span>
        </div>

        {/* Polaroid Handwritten Caption */}
        <div className="mt-3.5 px-1">
          <p className="font-hand text-2xl sm:text-[26px] leading-snug text-[#2B2125] font-bold">
            {photo.caption}
          </p>
        </div>
      </button>
    </motion.article>
  );
}
