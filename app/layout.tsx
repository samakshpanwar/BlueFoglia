import type { Metadata } from "next";
import { Caveat, Fredoka, Nunito } from "next/font/google";
import ClickBurst from "@/components/ClickBurst";
import { BlobCursor } from "@/components/ReactBits";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blue Foglia Publishing | Coming Soon",
  description: "A mystery high school romance teaser from Blue Foglia Publishing.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${caveat.variable} ${nunito.variable} h-full antialiased`}>
      <body className="min-h-full">
        <BlobCursor color="#FF4F8B" size={30} />
        <ClickBurst />
        {children}
      </body>
    </html>
  );
}
