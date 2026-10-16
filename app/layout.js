import { Fraunces, Space_Mono, Inter, Caveat } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata = {
  title: "Susma Syangdan | Full-Stack Developer — The Syangdan Express",
  description:
    "Portfolio of Susma Syangdan, Full-Stack Developer & CSIT student based in Kathmandu, Nepal. Specializing in Python, FastAPI, React, Next.js, and SQL.",
  keywords: [
    "Susma Syangdan",
    "Full-Stack Developer",
    "Backend Developer",
    "FastAPI",
    "Python",
    "React",
    "Next.js",
    "Nepal",
    "Kathmandu",
  ],
  authors: [{ name: "Susma Syangdan" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${spaceMono.variable} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans bg-[#FAF6EE] text-[#1C1917] selection:bg-[#8F1D1D] selection:text-[#FAF6EE]">
        {children}
      </body>
    </html>
  );
}
