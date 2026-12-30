import type { Metadata } from "next";
import AnimatedBackground from "@/components/AnimatedBackground";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nitin Singh | Full Stack Developer",
    template: "%s | Nitin Singh",
  },
  description:
    "Nitin Singh is a full stack developer building thoughtful, reliable web products with React, Next.js, and Node.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <AnimatedBackground />
        <CustomCursor />
        <Navbar />
        <main className="relative z-10 flex-1 pt-[73px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
