import type { Metadata } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "@/context/ModalContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://arbellenergy.com"
  ),
  title: "Arbell Energy — Harnessing the Full Power of the Sun",
  description:
    "Arbell Energy has developed a printed quantum dot solar film delivering up to 90% conversion efficiency — 3× beyond silicon's physical limit. Seed round open.",
  keywords: [
    "quantum dot solar",
    "solar technology",
    "clean energy",
    "deep tech",
    "solar investment",
  ],
  openGraph: {
    title: "Arbell Energy — The Silicon Ceiling Is 30%. We Broke It.",
    description:
      "Printed quantum dot solar film. Up to 90% efficiency. Manufacturable at 85°C. $8M Seed Round open.",
    url: "https://arbellenergy.com",
    siteName: "Arbell Energy",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ModalProvider>
          <Navbar />
          {children}
          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}
