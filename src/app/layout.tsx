import type { Metadata } from "next";
import "./globals.css";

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
        <nav className="p-4 bg-gray-900 text-white flex gap-6 text-lg">
          <a href="/">Home</a>
          <a href="/compare">Compare</a>
        </nav>

        {children}
      </body>
    </html>
  );
}