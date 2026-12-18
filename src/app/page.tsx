"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { BIRTHDAY_DATA } from "@/data/birthday";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MemoryGallery } from "@/components/MemoryGallery";
import { BirthdayLetter } from "@/components/BirthdayLetter";
import { BirthdaySurprise } from "@/components/BirthdaySurprise";
import { OneLastThing } from "@/components/OneLastThing";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Footer } from "@/components/Footer";
import { scrollToSection } from "@/lib/utils";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    const audio = new Audio(BIRTHDAY_DATA.music.src);
    audio.loop = true;
    audio.preload = "metadata";
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    const handleError = () => {
      setIsPlaying(false);
      setAudioError("File musik gagal dimuat.");
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.pause();
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      audioRef.current = null;
    };
  }, []);

  const handleToggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setAudioError(null);
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError("Tidak dapat memutar audio.");
    }
  };

  const handleStartCelebration = async () => {
    const audio = audioRef.current;
    if (audio && !isPlaying) {
      try {
        setAudioError(null);
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setAudioError("Tidak dapat memutar audio.");
      }
    }
    scrollToSection("memories");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F2F9F6] text-[#2B2125]">
        <Navbar />

        <main className="flex-1">
          <HeroSection
            isPlaying={isPlaying}
            onToggleMusic={handleToggleMusic}
            onCelebrate={handleStartCelebration}
          />
          <MemoryGallery />
          <BirthdayLetter />
          <BirthdaySurprise />
          <OneLastThing />
        </main>

        <Footer />

        <MusicPlayer
          isPlaying={isPlaying}
          audioError={audioError}
          onToggle={handleToggleMusic}
        />
      </div>
    </MotionConfig>
  );
}
