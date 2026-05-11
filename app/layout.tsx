import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gamer's Academy | Play. Train. Repeat.",
  description:
    "Level up your game at Gamer's Academy — PS5, PS4, PS3, Arcade, Pool, Foosball & Board Games. Professional training, expert coaches, tournaments. A-10, 2nd Floor, Shiv Vihar.",
  keywords: "gaming, PS5, PS4, arcade, pool, foosball, gaming academy, esports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="min-h-full flex flex-col bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
