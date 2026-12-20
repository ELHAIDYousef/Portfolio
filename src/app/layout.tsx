import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "ELHAID Yousef — Hyperdoc & Portfolio";
const description =
  "Hyperdoc of ELHAID Yousef, final-year software engineering student: application for the Ostorlab Software Engineering Internship, with resume, cover letter, videos, projects, skills and certifications.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "ELHAID Yousef — Hyperdoc",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="antialiased selection:bg-primary/30 text-[17px] md:text-lg"
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
