import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "latin-ext"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Simply Mind Studio | Rezervare Studio Suceava",
  description:
    "Rezervă studioul de înregistrare din Dragomirna, Suceava. Înregistrare audio, producție muzicală, mixaj, masterizare, podcast și filmare. Prețuri transparente.",
  keywords: [
    "studio înregistrare",
    "rezervare studio",
    "înregistrare audio Suceava",
    "producție muzicală",
    "mixaj profesional",
    "podcast studio",
    "Simply Mind Studio",
    "Dragomirna",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="dark">
      <body className={`${beVietnamPro.variable} antialiased`}>
        <Providers>
          <div className="relative flex min-h-screen flex-col overflow-x-hidden">
            <Header />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
