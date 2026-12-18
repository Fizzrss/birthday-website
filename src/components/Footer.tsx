import { Heart } from "lucide-react";
import { BIRTHDAY_DATA } from "@/data/birthday";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F2F9F6] border-t-[3px] border-[#2B2125] pt-8 pb-24 sm:pb-10 px-4">
      <div className="mx-auto max-w-4xl flex flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-bold text-[#2B2125]">
          <span>Made with Love</span>
          <Heart
            className="w-5 h-5 text-[#C63919] fill-[#C63919]"
            aria-hidden="true"
          />
          <span>for {BIRTHDAY_DATA.recipientName}</span>
        </p>

        <p className="mt-2 text-xs sm:text-sm font-extrabold text-[#5899AF]">
          &copy; {currentYear} Birthday Celebration &bull; 3-Minute Birthday Experience
        </p>
      </div>
    </footer>
  );
}
