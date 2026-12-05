
import NewsletterPopup from "./components/NewsletterPopup";
import type { Metadata } from "next";
import { Instrument_Serif, Lora, Inter } from "next/font/google";
import "./globals.css";

const heading = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

const body = Lora({
  subsets: ["latin"],
  variable: "--font-body",
});

const menu = Inter({
  subsets: ["latin"],
  variable: "--font-menu",
});

export const metadata: Metadata = {
  title: "Maison de Lia",
  description: "Luxury Floral Atelier",
  icons: {
    icon: "/logo/cursor-logo-navy.png",
    shortcut: "/logo/cursor-logo-navy.png",
    apple: "/logo/cursor-logo-navy.png",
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
      className={`${heading.variable} ${body.variable} ${menu.variable}`}
    >
      <body>
        <NewsletterPopup />
        {children}
      </body>
    </html>
  );
}
