import type { Metadata } from "next";
import { Caveat, Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import { BIRTHDAY_DATA } from "@/data/birthday";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: `Happy Birthday, ${BIRTHDAY_DATA.recipientName}!`,
  description: `Special interactive birthday celebration website for ${BIRTHDAY_DATA.recipientName}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${nunito.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F2F9F6] text-[#2B2125] selection:bg-[#97CFFB] selection:text-[#2B2125]">
        {children}
      </body>
    </html>
  );
}
