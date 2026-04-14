import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "HL Codeworks – Modern Web Development Consultancy",
  description:
    "HL Codeworks is a web development consultancy by Harish & Latha. We build modern, scalable websites and web apps for businesses.",
  keywords: "web development, Next.js, React, full stack, consultancy, HL Codeworks",
  openGraph: {
    title: "HL Codeworks",
    description: "Modern Web Development Consultancy",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
