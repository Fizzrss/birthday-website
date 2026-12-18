"use client";

import { motion } from "framer-motion";

interface BalloonProps {
  color: string;
  className?: string;
  delay?: number;
  duration?: number;
}

export function FloatingBalloon({
  color,
  className = "",
  delay = 0,
  duration = 5,
}: BalloonProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <svg
        width="64"
        height="92"
        viewBox="0 0 64 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M32 62C32 62 36 74 28 82C23 87 30 91 30 91"
          stroke="#2B2125"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M27 60L32 54L37 60H27Z"
          fill={color}
          stroke="#2B2125"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <ellipse
          cx="32"
          cy="30"
          rx="24"
          ry="28"
          fill={color}
          stroke="#2B2125"
          strokeWidth="2.5"
        />
        <path
          d="M21 16C18 20 17 25 18 30"
          stroke="#F2F9F6"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

interface SparkleProps {
  color?: string;
  size?: number;
  className?: string;
  delay?: number;
}

export function FloatingSparkle({
  color = "#D29B1D",
  size = 32,
  className = "",
  delay = 0,
}: SparkleProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{ scale: [0.9, 1.15, 0.9], rotate: [0, 12, 0] }}
      transition={{
        duration: 3.8,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 2L21.8 14.2L34 18L21.8 21.8L18 34L14.2 21.8L2 18L14.2 14.2L18 2Z"
          fill={color}
          stroke="#2B2125"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export function FloatingHeart({
  color = "#C63919",
  size = 28,
  className = "",
  delay = 0,
}: SparkleProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{ y: [-5, 5, -5], scale: [1, 1.08, 1] }}
      transition={{
        duration: 3.4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 27.5C16 27.5 4.5 20.2 4.5 11.8C4.5 8.1 7.4 5.2 11 5.2C13.2 5.2 15.1 6.3 16 8C16.9 6.3 18.8 5.2 21 5.2C24.6 5.2 27.5 8.1 27.5 11.8C27.5 20.2 16 27.5 16 27.5Z"
          fill={color}
          stroke="#2B2125"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export function HeroCakeIllustration({ className = "" }: { className?: string }) {
  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 280 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_8px_0_#2B2125]"
        role="img"
        aria-label="Ilustrasi kue ulang tahun dengan lilin menyala"
      >
        {/* Plate */}
        <ellipse
          cx="140"
          cy="232"
          rx="114"
          ry="18"
          fill="#FFFFFF"
          stroke="#2B2125"
          strokeWidth="3.5"
        />
        {/* Bottom Cake Tier */}
        <rect
          x="46"
          y="156"
          width="188"
          height="72"
          rx="20"
          fill="#97CFFB"
          stroke="#2B2125"
          strokeWidth="3.5"
        />
        {/* Bottom Icing Drips */}
        <path
          d="M46 174C46 164 54 156 64 156H216C226 156 234 164 234 174V182C225 182 222 194 212 194C202 194 198 180 188 180C178 180 174 196 164 196C154 196 150 182 140 182C130 182 126 196 116 196C106 196 102 180 92 180C82 180 78 194 68 194C58 194 55 182 46 182V174Z"
          fill="#F2F9F6"
          stroke="#2B2125"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Sprinkles on bottom tier */}
        <circle cx="80" cy="208" r="4" fill="#C63919" />
        <circle cx="114" cy="214" r="4" fill="#D29B1D" />
        <circle cx="152" cy="208" r="4" fill="#FFFFFF" />
        <circle cx="192" cy="214" r="4" fill="#C63919" />
        <rect
          x="128"
          y="200"
          width="10"
          height="5"
          rx="2.5"
          transform="rotate(-18 128 200)"
          fill="#1266C3"
        />
        <rect
          x="170"
          y="204"
          width="10"
          height="5"
          rx="2.5"
          transform="rotate(20 170 204)"
          fill="#D29B1D"
        />

        {/* Top Cake Tier */}
        <rect
          x="74"
          y="96"
          width="132"
          height="62"
          rx="18"
          fill="#D29B1D"
          stroke="#2B2125"
          strokeWidth="3.5"
        />
        {/* Top Icing */}
        <path
          d="M74 112C74 103 82 96 91 96H189C198 96 206 103 206 112V120C198 120 194 131 184 131C174 131 170 119 160 119C150 119 146 133 136 133C126 133 122 119 112 119C102 119 98 131 88 131C80 131 78 120 74 120V112Z"
          fill="#FFFFFF"
          stroke="#2B2125"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Cute Smile on Top Tier */}
        <circle cx="122" cy="142" r="3.5" fill="#2B2125" />
        <circle cx="158" cy="142" r="3.5" fill="#2B2125" />
        <path
          d="M132 145C135 150 145 150 148 145"
          stroke="#2B2125"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Candles */}
        <rect
          x="100"
          y="58"
          width="12"
          height="38"
          rx="5"
          fill="#C63919"
          stroke="#2B2125"
          strokeWidth="3"
        />
        <rect
          x="134"
          y="48"
          width="12"
          height="48"
          rx="5"
          fill="#1266C3"
          stroke="#2B2125"
          strokeWidth="3"
        />
        <rect
          x="168"
          y="58"
          width="12"
          height="38"
          rx="5"
          fill="#5899AF"
          stroke="#2B2125"
          strokeWidth="3"
        />

        {/* Candle Flames */}
        <motion.path
          d="M106 32C106 32 114 42 114 48C114 52.4 110.4 56 106 56C101.6 56 98 52.4 98 48C98 42 106 32 106 32Z"
          fill="#D29B1D"
          stroke="#2B2125"
          strokeWidth="2.5"
          animate={{ scaleY: [1, 1.15, 0.95, 1], rotate: [-2, 3, -2] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "106px 54px" }}
        />
        <motion.path
          d="M140 20C140 20 149 31 149 38C149 43 145 47 140 47C135 47 131 43 131 38C131 31 140 20 140 20Z"
          fill="#D29B1D"
          stroke="#2B2125"
          strokeWidth="2.5"
          animate={{ scaleY: [1, 1.18, 0.92, 1], rotate: [2, -3, 2] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.2,
          }}
          style={{ transformOrigin: "140px 45px" }}
        />
        <motion.path
          d="M174 32C174 32 182 42 182 48C182 52.4 178.4 56 174 56C169.6 56 166 52.4 166 48C166 42 174 32 174 32Z"
          fill="#D29B1D"
          stroke="#2B2125"
          strokeWidth="2.5"
          animate={{ scaleY: [1, 1.14, 0.96, 1], rotate: [-3, 2, -3] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
          style={{ transformOrigin: "174px 54px" }}
        />
      </svg>
    </div>
  );
}
