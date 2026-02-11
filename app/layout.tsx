import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Potato Stock Market",
  description: "A simulation of a potato stock market with gifting mechanics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-potato-50 to-potato-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
