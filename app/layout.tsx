import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishveshvar — Creative Frontend & Software Developer",
  description:
    "Interactive studies, selected work and freelance development by Vishveshvar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={archivo.className}>{children}</body>
    </html>
  );
}
