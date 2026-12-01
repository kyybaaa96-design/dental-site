import type { Metadata } from "next";
import { Onest, Unbounded } from "next/font/google";
import "./globals.css";

const onest = Onest({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600"], variable: "--font-onest" });
const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], weight: ["500", "700"], variable: "--font-unbounded" });

export const metadata: Metadata = {
  title: "SmileStomKz — стоматология в Караганде",
  description:
    "Частная стоматология SmileStomKz в Караганде: имплантация, ортодонтия, ортопедия, хирургия и пародонтология. Рейтинг 4.9 в 2ГИС.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${onest.variable} ${unbounded.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
