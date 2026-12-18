"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cake, Menu, X } from "lucide-react";
import { BIRTHDAY_DATA } from "@/data/birthday";
import { scrollToSection } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Welcome" },
  { id: "memories", label: "Memories" },
  { id: "letter", label: "Letter" },
  { id: "surprise", label: "Wish" },
  { id: "closing", label: "Closing" },
] as const;

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-3 sm:pt-4">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto max-w-5xl bg-[#F2F9F6]/95 backdrop-blur-sm border-[2.5px] border-[#2B2125] rounded-full px-4 sm:px-6 py-2.5 shadow-[0_4px_0_#2B2125] flex items-center justify-between"
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2.5 font-display font-bold text-lg sm:text-xl text-[#2B2125] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266C3] rounded-full pr-2 cursor-pointer"
        >
          <span className="w-9 h-9 rounded-full bg-[#D29B1D] border-2 border-[#2B2125] flex items-center justify-center">
            <Cake className="w-5 h-5 text-[#2B2125]" aria-hidden="true" />
          </span>
          <span>
            {BIRTHDAY_DATA.recipientName}
            <span className="text-[#C63919]">.</span>
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-extrabold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266C3] ${
                    isActive
                      ? "bg-[#97CFFB] text-[#2B2125] border-2 border-[#2B2125] shadow-[0_2px_0_#2B2125]"
                      : "text-[#2B2125]/80 hover:text-[#2B2125] hover:bg-[#97CFFB]/35 border-2 border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="md:hidden w-10 h-10 rounded-full bg-[#97CFFB] border-2 border-[#2B2125] flex items-center justify-center text-[#2B2125] shadow-[0_2px_0_#2B2125] cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-auto max-w-5xl mt-2 bg-[#F2F9F6] border-[2.5px] border-[#2B2125] rounded-3xl p-3 shadow-[0_6px_0_#2B2125]"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-2xl font-extrabold text-base transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#97CFFB] text-[#2B2125] border-2 border-[#2B2125]"
                          : "text-[#2B2125] hover:bg-[#97CFFB]/35 border-2 border-transparent"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
