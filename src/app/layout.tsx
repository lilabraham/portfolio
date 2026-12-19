import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";

import CommandPalette from "@/components/navigation/CommandPalette";
import { allProjects } from "@/lib/data/projects";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import Providers from "@/context/Providers";
import "./globals.css";

const display = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const description = "Explore Iqra Manaqibal Atqiya’s work in full-stack development and data analysis, from business applications to interactive maps.";
const SITE_URL = "https://liliqra.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Iqra Manaqibal Atqiya — Software Engineer",
    template: "%s — Iqra Manaqibal Atqiya",
  },
  description,
  openGraph: {
    title: "Iqra Manaqibal Atqiya — Software Engineer",
    description,
    url: SITE_URL,
    siteName: "Iqra Manaqibal Atqiya",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iqra Manaqibal Atqiya — Software Engineer",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={display.variable + " " + jakarta.variable}>
      <body id="top">
        <a href="#content" className="skip">Skip to content</a>
        <Providers>
          <Navbar />
          <main id="content">{children}</main>
          <Footer />
          <CommandPalette projects={allProjects.map(({ slug, title, techStack }) => ({
            label: title, href: "/projects#" + slug, keywords: techStack.join(" "),
          }))} />
        </Providers>
      </body>
    </html>
  );
}
