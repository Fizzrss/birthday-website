"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, MailOpen, RotateCcw } from "lucide-react";
import { BIRTHDAY_DATA } from "@/data/birthday";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FloatingHeart,
  FloatingSparkle,
} from "@/components/ui/FloatingDecorations";

export function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      className="relative py-16 sm:py-24 px-4 bg-[#97CFFB] border-y-[3px] border-[#2B2125] overflow-hidden"
    >
      {/* Subtle Background Corner Decorations */}
      <FloatingSparkle
        color="#F2F9F6"
        size={34}
        className="hidden sm:block absolute top-10 left-8"
      />
      <FloatingHeart
        color="#C63919"
        size={30}
        className="hidden sm:block absolute bottom-12 right-10"
        delay={0.5}
      />

      <div className="mx-auto max-w-4xl relative z-10">
        <SectionHeading
          badge="Heartfelt Note"
          title={BIRTHDAY_DATA.letterTitle}
          subtitle="Ada pesan kecil yang ditulis khusus untukmu. Buka amplopnya untuk membaca."
          badgeColor="bg-[#F2F9F6]"
        />

        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ duration: 0.35 }}
                className="bg-[#F2F9F6] rounded-[2rem] border-[3px] border-[#2B2125] shadow-[0_8px_0_#2B2125] p-6 sm:p-10 flex flex-col items-center text-center"
              >
                {/* Illustrated Envelope */}
                <div className="relative w-full max-w-xs my-2">
                  <svg
                    viewBox="0 0 280 190"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Ilustrasi amplop surat ulang tahun tertutup"
                  >
                    {/* Envelope Body */}
                    <rect
                      x="12"
                      y="28"
                      width="256"
                      height="148"
                      rx="22"
                      fill="#FFFFFF"
                      stroke="#2B2125"
                      strokeWidth="3.5"
                    />
                    {/* Bottom Fold Lines */}
                    <path
                      d="M16 168L112 98M264 168L168 98"
                      stroke="#5899AF"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Top Flap */}
                    <path
                      d="M16 42C16 34 23 28 31 28H249C257 28 264 34 264 42L140 124L16 42Z"
                      fill="#D29B1D"
                      stroke="#2B2125"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                    />
                    {/* Heart Seal */}
                    <circle
                      cx="140"
                      cy="118"
                      r="22"
                      fill="#C63919"
                      stroke="#2B2125"
                      strokeWidth="3"
                    />
                    <path
                      d="M140 128C140 128 129 121.5 129 114.2C129 111 131.6 108.5 134.8 108.5C136.8 108.5 138.6 109.6 140 111.3C141.4 109.6 143.2 108.5 145.2 108.5C148.4 108.5 151 111 151 114.2C151 121.5 140 128 140 128Z"
                      fill="#F2F9F6"
                    />
                  </svg>
                </div>

                <p className="mt-3 text-base sm:text-lg font-bold text-[#2B2125]/85">
                  Amplop ini masih tersegel rapat!
                </p>

                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ y: 2 }}
                  onClick={() => setIsOpen(true)}
                  className="mt-6 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C63919] text-[#F2F9F6] font-display font-bold text-base sm:text-lg border-[2.5px] border-[#2B2125] shadow-[0_5px_0_#2B2125] hover:bg-[#b23215] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3]"
                >
                  <MailOpen className="w-5 h-5" aria-hidden="true" />
                  {BIRTHDAY_DATA.letterCta}
                </motion.button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative bg-[#F2F9F6] rounded-[2rem] border-[3px] border-[#2B2125] shadow-[0_8px_0_#2B2125] p-6 sm:p-10 md:p-12"
              >
                {/* Top Decorative Header */}
                <div className="flex items-center justify-between border-b-2 border-dashed border-[#5899AF]/50 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#C63919] border-2 border-[#2B2125] flex items-center justify-center">
                      <Heart
                        className="w-4 h-4 text-[#F2F9F6] fill-[#F2F9F6]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base text-[#1266C3] uppercase tracking-wide">
                      Special Birthday Letter
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-xs sm:text-sm font-extrabold text-[#2B2125] border-2 border-[#2B2125] hover:bg-[#D29B1D]/30 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Tutup Surat
                  </button>
                </div>

                {/* Letter Body */}
                <h3 className="font-hand text-3xl sm:text-4xl font-bold text-[#C63919] mb-4">
                  {BIRTHDAY_DATA.letterGreeting}
                </h3>

                <div className="space-y-4 text-base sm:text-lg text-[#2B2125] font-semibold leading-relaxed">
                  {BIRTHDAY_DATA.letterParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 pt-5 border-t-2 border-dashed border-[#5899AF]/50 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#5899AF]">
                      {BIRTHDAY_DATA.letterClosing}
                    </p>
                    <p className="font-hand text-3xl font-bold text-[#1266C3] mt-1">
                      {BIRTHDAY_DATA.senderName}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex items-center gap-1.5 text-[#D29B1D]"
                  >
                    <span className="px-3 py-1 rounded-full bg-[#D29B1D]/20 border-2 border-[#2B2125] text-xs font-extrabold text-[#2B2125]">
                      ★ Happy Birthday ★
                    </span>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
