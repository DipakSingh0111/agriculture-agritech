import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { sectionsData } from "@/types/site";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgriVanta — Smart Agriculture & Precision Farming",
  description:
    "Empowering modern growers with autonomous drones, IoT soil telemetry, climate-resilient seeds, and sustainable agronomy solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const sectionData = sectionsData;

  return (
    <html lang="en" className={`h-full antialiased ${openSans.variable}`}>
      <body className="min-h-full flex flex-col bg-white text-[#12231B]">
        <Navbar data={sectionData.Header?.variants?.AgriVantaHeader1} />
        <main className="flex-1">{children}</main>
        <Footer
          data={sectionData.Footer?.variants?.AgriVantaFooter1}
          globalData={sectionData.Global?.variants?.AgriVantaGlobal1}
        />
      </body>
    </html>
  );
}
