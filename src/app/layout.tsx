import type { Metadata } from "next";
import "./globals.css";

import {
  ThemeProvider,
} from "@/components/ThemeContext";

import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "College Discovery Platform",
  description: "College comparison platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}