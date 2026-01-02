import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";

/* =========================
   Font Setup (Safe & Clean)
   ========================= */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

/* =========================
   App Metadata
   ========================= */
export const metadata: Metadata = {
  title: "AlphaPad",
  description: "AI & Web3 Launchpad – Portfolio Project",
};

/* =========================
   Root Layout
   ========================= */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="antialiased bg-[] text-text-primary">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
