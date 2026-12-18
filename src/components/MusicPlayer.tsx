"use client";

import { motion } from "framer-motion";
import { Music, Pause, Play, VolumeX } from "lucide-react";
import { BIRTHDAY_DATA } from "@/data/birthday";

interface MusicPlayerProps {
  isPlaying: boolean;
  audioError: string | null;
  onToggle: () => void;
}

export function MusicPlayer({
  isPlaying,
  audioError,
  onToggle,
}: MusicPlayerProps) {
  return (
    <aside
      aria-label="Pemutar musik ulang tahun"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 max-w-[calc(100vw-2rem)]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="flex items-center gap-3 bg-[#F2F9F6] border-[2.5px] border-[#2B2125] rounded-full pl-3.5 pr-2.5 py-2 shadow-[0_5px_0_#2B2125]"
      >
        {/* Disc / Equalizer Icon */}
        <div
          aria-hidden="true"
          className={`w-10 h-10 rounded-full border-2 border-[#2B2125] flex items-center justify-center shrink-0 ${
            audioError
              ? "bg-[#C63919]/20"
              : isPlaying
              ? "bg-[#D29B1D]"
              : "bg-[#97CFFB]"
          }`}
        >
          {audioError ? (
            <VolumeX className="w-4 h-4 text-[#C63919]" />
          ) : isPlaying ? (
            <div className="flex items-end gap-[3px] h-4">
              {[0, 0.2, 0.1].map((delay, idx) => (
                <motion.span
                  key={idx}
                  className="w-[3px] rounded-full bg-[#2B2125]"
                  animate={{ height: ["6px", "16px", "8px", "14px", "6px"] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          ) : (
            <Music className="w-4 h-4 text-[#2B2125]" />
          )}
        </div>

        {/* Song Info & Status */}
        <div className="min-w-0 pr-1">
          <p className="font-display font-bold text-sm text-[#2B2125] truncate max-w-[140px] sm:max-w-[180px]">
            {BIRTHDAY_DATA.music.title}
          </p>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#5899AF] truncate">
            {audioError
              ? "Audio error"
              : isPlaying
              ? "Now Playing"
              : "Paused • Tap Play"}
          </p>
        </div>

        {/* Play / Pause Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggle}
          aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
          className={`w-10 h-10 rounded-full border-2 border-[#2B2125] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3] ${
            isPlaying
              ? "bg-[#C63919] text-[#F2F9F6]"
              : "bg-[#1266C3] text-[#F2F9F6]"
          }`}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
          )}
        </motion.button>
      </motion.div>
    </aside>
  );
}
