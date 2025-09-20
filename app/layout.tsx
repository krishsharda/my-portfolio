import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Your Name - Developer Portfolio",
  description: "A modern portfolio built with Next.js and Tailwind CSS",
};

import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`
          ${inter.className} 
          bg-primary-bg bg-cover bg-center bg-no-repeat bg-fixed
        `}
        style={{
          backgroundImage: "url('/herobg.jpg')"
        }}
      >
        {children}
      </body>
    </html>
  );
}