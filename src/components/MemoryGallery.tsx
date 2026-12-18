"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Sparkles } from "lucide-react";
import { MEMORY_STORIES } from "@/data/memories";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FloatingHeart,
  FloatingSparkle,
} from "@/components/ui/FloatingDecorations";

const SWIPE_OFFSET_THRESHOLD = 50;
const SWIPE_VELOCITY_THRESHOLD = 350;

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -48 : 48,
    scale: 0.98,
  }),
};

const textVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? 16 : -16,
  }),
  center: {
    opacity: 1,
    y: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? -16 : 16,
  }),
};

export function MemoryGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalSlides = MEMORY_STORIES.length;
  const currentMemory = MEMORY_STORIES[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalSlides - 1;

  const formattedNumber = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalSlides).padStart(2, "0");

  const goToIndex = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= totalSlides || nextIndex === currentIndex) {
      return;
    }
    setDirection(nextIndex > currentIndex ? 1 : -1);
    setCurrentIndex(nextIndex);
  };

  const handlePrev = () => {
    if (!isFirst) {
      goToIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (!isLast) {
      goToIndex(currentIndex + 1);
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipedLeft =
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD;
    const swipedRight =
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD;

    if (swipedLeft && !isLast) {
      handleNext();
    } else if (swipedRight && !isFirst) {
      handlePrev();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="memories"
      className="relative py-16 sm:py-24 px-4 bg-[#F2F9F6] overflow-hidden"
    >
      {/* Subtle Background Doodles */}
      <FloatingSparkle
        color="#D29B1D"
        size={30}
        className="hidden lg:block absolute top-16 left-10"
        delay={0.2}
      />
      <FloatingHeart
        color="#C63919"
        size={28}
        className="hidden lg:block absolute bottom-20 right-10"
        delay={0.6}
      />

      <div className="mx-auto max-w-5xl relative z-10">
        <SectionHeading
          badge="Memory Lane"
          title="Little Moments, Big Memories"
          subtitle="Every picture tells a story, and every story holds a special memory."
          badgeColor="bg-[#D29B1D]"
        />

        {/* Horizontal Carousel Story */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Cerita kenangan ulang tahun"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3] rounded-[2.25rem]"
        >
          {/* Main Story Card with Drag / Swipe */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            whileDrag={{ cursor: "grabbing" }}
            className="relative bg-white rounded-[2.25rem] border-[3px] border-[#2B2125] shadow-[0_8px_0_#2B2125] p-5 sm:p-8 md:p-10 cursor-grab select-none touch-pan-y"
          >
            {/* Decorative Corner Tape & Doodle */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3.5 left-12 w-20 h-6 bg-[#97CFFB] border-2 border-[#2B2125] rounded-full -rotate-3"
            />
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute -top-4 right-10 w-9 h-9 rounded-full bg-[#D29B1D] border-2 border-[#2B2125] items-center justify-center rotate-6"
            >
              <Sparkles className="w-4 h-4 text-[#2B2125]" />
            </div>

            {currentMemory.video ? (
              /* Special Centered Landscape Layout for Memory 10 Video */
              <div className="w-full flex flex-col items-center justify-center text-center gap-4 md:h-[338px] lg:h-[375px]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`text-${currentMemory.id}`}
                    custom={direction}
                    variants={textVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    aria-live="polite"
                    className="flex flex-col items-center"
                  >
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2125] leading-tight">
                      {currentMemory.title}
                    </h3>
                  </motion.div>
                </AnimatePresence>

                <div className="w-full max-w-[480px] lg:max-w-[520px] mx-auto rounded-[1.5rem] overflow-hidden border-[2.5px] border-[#2B2125] bg-[#2B2125] shadow-[0_5px_0_#2B2125]">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={`video-${currentMemory.id}`}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.32, ease: "easeOut" }}
                      className="w-full aspect-video"
                    >
                      <video
                        src={currentMemory.video}
                        poster={currentMemory.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        aria-label={`${currentMemory.title} — Memory ${formattedNumber}`}
                        className="block w-full h-full object-cover pointer-events-none"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 md:gap-10">
                {/* Left Column: Compact 4:5 Photo */}
                <div className="shrink-0 w-[220px] sm:w-[240px] md:w-[270px] lg:w-[300px]">
                  <div className="relative w-full aspect-[4/5] rounded-[1.5rem] overflow-hidden border-[2.5px] border-[#2B2125] bg-[#97CFFB]/25 shadow-[0_5px_0_#2B2125]">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={currentMemory.id}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.32, ease: "easeOut" }}
                        className="absolute inset-0 w-full h-full"
                      >
                        {(() => {
                          const zoom = currentMemory.zoom;
                          let zoomStyle: CSSProperties | undefined;
                          if (zoom) {
                            const [oxStr = "50%", oyStr = "50%"] = (
                              currentMemory.zoomOrigin ?? "50% 50%"
                            ).split(" ");
                            const ox = parseFloat(oxStr) || 50;
                            const oy = parseFloat(oyStr) || 50;
                            zoomStyle = {
                              width: `${zoom * 100}%`,
                              height: `${zoom * 100}%`,
                              maxWidth: "none",
                              position: "absolute",
                              left: `${-(zoom - 1) * ox}%`,
                              top: `${-(zoom - 1) * oy}%`,
                            };
                          }
                          return (
                            <img
                              src={currentMemory.image}
                              alt={`${currentMemory.title} — Memory ${formattedNumber}`}
                              draggable={false}
                              style={zoomStyle}
                              className={
                                zoom
                                  ? "object-cover object-center pointer-events-none"
                                  : "w-full h-full object-cover object-center pointer-events-none"
                              }
                            />
                          );
                        })()}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Column: Story Description */}
                <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={currentMemory.id}
                      custom={direction}
                      variants={textVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      aria-live="polite"
                    >
                      {/* Memory Number Pill */}
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#97CFFB] border-2 border-[#2B2125] shadow-[0_3px_0_#2B2125] mb-4">
                        <Heart
                          className="w-3.5 h-3.5 text-[#C63919] fill-[#C63919]"
                          aria-hidden="true"
                        />
                        <span className="font-display font-bold text-xs sm:text-sm tracking-wider text-[#2B2125]">
                          MEMORY {formattedNumber}
                        </span>
                      </div>

                      {/* Memory Title */}
                      <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#2B2125] leading-tight">
                        {currentMemory.title}
                      </h3>

                      {/* Memory Description */}
                      <p className="mt-4 text-base sm:text-lg text-[#2B2125]/85 font-semibold leading-relaxed">
                        {currentMemory.description}
                      </p>

                      {/* Gentle Swipe Hint */}
                      <p className="mt-6 text-xs font-extrabold uppercase tracking-wider text-[#5899AF]">
                        Geser atau gunakan tombol untuk melanjutkan cerita
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
          </motion.div>

          {/* Carousel Controls Bar (Bottom) */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
            {/* Previous / Position Indicator / Next */}
            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                whileHover={isFirst ? undefined : { y: -2 }}
                whileTap={isFirst ? undefined : { y: 1 }}
                onClick={handlePrev}
                disabled={isFirst}
                aria-disabled={isFirst}
                aria-label="Kenangan sebelumnya"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-display font-bold text-sm sm:text-base border-2 border-[#2B2125] transition-colors ${
                  isFirst
                    ? "bg-white/60 text-[#2B2125]/35 border-[#2B2125]/35 cursor-not-allowed"
                    : "bg-white text-[#2B2125] shadow-[0_4px_0_#2B2125] hover:bg-[#97CFFB] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3]"
                }`}
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                <span>Previous</span>
              </motion.button>

              <span
                aria-label={`Posisi kenangan ${currentIndex + 1} dari ${totalSlides}`}
                className="px-4 py-2 rounded-full bg-[#D29B1D] border-2 border-[#2B2125] font-display font-bold text-sm sm:text-base text-[#2B2125] shadow-[0_3px_0_#2B2125]"
              >
                {formattedNumber} / {formattedTotal}
              </span>

              <motion.button
                type="button"
                whileHover={isLast ? undefined : { y: -2 }}
                whileTap={isLast ? undefined : { y: 1 }}
                onClick={handleNext}
                disabled={isLast}
                aria-disabled={isLast}
                aria-label="Kenangan berikutnya"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-display font-bold text-sm sm:text-base border-2 border-[#2B2125] transition-colors ${
                  isLast
                    ? "bg-white/60 text-[#2B2125]/35 border-[#2B2125]/35 cursor-not-allowed"
                    : "bg-[#C63919] text-[#F2F9F6] shadow-[0_4px_0_#2B2125] hover:bg-[#b23215] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1266C3]"
                }`}
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Clickable Pagination Dots */}
            <div
              className="flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Pilih nomor kenangan"
            >
              {MEMORY_STORIES.map((story, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={story.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Buka kenangan ${String(idx + 1).padStart(2, "0")}: ${story.title}`}
                    onClick={() => goToIndex(idx)}
                    className={`h-3 rounded-full border-2 border-[#2B2125] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266C3] ${
                      isActive
                        ? "w-8 bg-[#1266C3]"
                        : "w-3 bg-white hover:bg-[#97CFFB]"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
