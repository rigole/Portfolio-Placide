import { Instrument_Sans, Sora } from "next/font/google";
import type { Language } from "@/content/languages";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

/** The <html> and <body> shared by the English and French root layouts. */
export function RootDocument({
  language,
  children,
}: {
  language: Language;
  children: React.ReactNode;
}) {
  return (
    <html lang={language}>
      <body
        className={`${sora.variable} ${instrumentSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
